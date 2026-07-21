// Thin wrapper around Supabase Auth. If no Supabase credentials are set
// in config.js, every method here is a harmless no-op and the app runs
// in local-only, no-login mode.
const AuthStore = (() => {
  let client = null;
  let enabled = false;

  function init(supabaseClient) {
    client = supabaseClient;
    enabled = !!client;
  }

  async function getSession() {
    if (!enabled) return null;
    const { data, error } = await client.auth.getSession();
    if (error) { console.error(error); return null; }
    return data.session;
  }

  function onChange(cb) {
    if (!enabled) return;
    client.auth.onAuthStateChange((_event, session) => cb(session));
  }

  async function signInWithGoogle() {
    if (!enabled) throw new Error('Cloud sign-in is not configured yet.');
    const { error } = await client.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.href }
    });
    if (error) throw error;
  }

  async function signUpEmail(email, password) {
    if (!enabled) throw new Error('Cloud sign-in is not configured yet.');
    const { error } = await client.auth.signUp({ email, password });
    if (error) throw error;
  }

  async function signInEmail(email, password) {
    if (!enabled) throw new Error('Cloud sign-in is not configured yet.');
    const { error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
  }

  async function resetPassword(email) {
    if (!enabled) throw new Error('Cloud sign-in is not configured yet.');
    const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: window.location.href });
    if (error) throw error;
  }

  async function signOut() {
    if (!enabled) return;
    await client.auth.signOut();
  }

  return { init, getSession, onChange, signInWithGoogle, signUpEmail, signInEmail, resetPassword, signOut, get enabled() { return enabled; } };
})();
