window.PortfolioDB = (() => {
  let client = null;
  function isConfigured() {
    const c = window.PORTFOLIO_CONFIG || {};
    return /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(c.supabaseUrl || "")
      && typeof c.supabasePublishableKey === 'string'
      && c.supabasePublishableKey.length > 24
      && !c.supabasePublishableKey.includes('YOUR_');
  }
  let sdkLoading = null;
  function loadSdk() {
    if (!isConfigured() || window.supabase) return Promise.resolve();
    if (sdkLoading) return sdkLoading;
    sdkLoading = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/@supabase/supabase-js@2';
      script.onload = () => window.supabase?.createClient ? resolve() : reject(new Error('Invalid Supabase client response'));
      script.onerror = () => reject(new Error('Supabase library unavailable. Check your connection.'));
      document.head.append(script);
    });
    return sdkLoading;
  }
  function get() {
    if (!isConfigured()) return null;
    if (client) return client;
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      throw new Error('Supabase client library did not load. Check your internet connection.');
    }
    const c = window.PORTFOLIO_CONFIG;
    client = window.supabase.createClient(c.supabaseUrl, c.supabasePublishableKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
    });
    return client;
  }
  function safeUrl(value) {
    if (!value) return '';
    try { const u = new URL(value); return u.protocol === 'https:' ? u.href : ''; }
    catch (_) { return ''; }
  }
  return { get, loadSdk, isConfigured, safeUrl };
})();
