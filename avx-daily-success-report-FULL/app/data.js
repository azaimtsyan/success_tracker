// Storage layer: uses Supabase (scoped to the signed-in user via RLS)
// when a client + session are available, otherwise falls back to this
// browser's localStorage. Cloud writes are also mirrored to localStorage
// so the app still works offline / before the first sync.
const DataStore = (() => {
  const LOCAL_KEY = 'dailyTaskSheetEntries';
  let client = null;
  let userId = null;
  let mode = 'local';

  function loadLocal() {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || '{}');
  }
  function saveLocal(obj) {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(obj));
  }

  // Call with (supabaseClient, userId) once signed in, or (null, null) for local mode.
  function setSession(supabaseClient, uid) {
    client = supabaseClient || null;
    userId = uid || null;
    mode = (client && userId) ? 'cloud' : 'local';
  }

  async function getAll() {
    if (mode === 'cloud') {
      const { data, error } = await client.from('daily_entries').select('*').eq('user_id', userId);
      if (error) {
        console.error(error);
        return loadLocal();
      }
      const obj = {};
      data.forEach(r => {
        obj[r.date] = { status: r.status, reasons: r.reasons || [], notes: r.notes || '' };
      });
      saveLocal(obj); // keep a local mirror as offline backup
      return obj;
    }
    return loadLocal();
  }

  async function upsert(date, entry) {
    const local = loadLocal();
    local[date] = entry;
    saveLocal(local);
    if (mode === 'cloud') {
      const { error } = await client.from('daily_entries').upsert({
        user_id: userId,
        date,
        status: entry.status,
        reasons: entry.reasons || [],
        notes: entry.notes || '',
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id,date' });
      if (error) { console.error(error); throw error; }
    }
  }

  async function remove(date) {
    const local = loadLocal();
    delete local[date];
    saveLocal(local);
    if (mode === 'cloud') {
      const { error } = await client.from('daily_entries').delete().eq('date', date).eq('user_id', userId);
      if (error) { console.error(error); throw error; }
    }
  }

  return { setSession, getAll, upsert, remove, get mode() { return mode; } };
})();
