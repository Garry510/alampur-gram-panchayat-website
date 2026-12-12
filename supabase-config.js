// Optional Backend Configuration for Alampur Gram Panchayat Portal
// 1) For Admin Dashboard + Live Notices/Works + Saved Citizen Inquiries:
//    Create a free project at https://supabase.com, run supabase-setup.sql,
//    and paste your Project URL and Anon Public Key below.
// 2) Optionally, for email-only inquiry notifications without Supabase:
//    Get a free access key at https://web3forms.com and paste it below.
// 3) Optionally, for live Agmarknet Mandi rates (Tur, Udid, Kapas) in Farmer Corner:
//    Get a free API key at https://data.gov.in and paste it below.

window.ALAMPUR_CONFIG = {
  SUPABASE_URL: "https://poewzvrwyugjngsyjhjg.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_X4Ns56QZw_4pluB_2DKHwA_Lkvl6-yY",
  WEB3FORMS_ACCESS_KEY: "",
  DATA_GOV_API_KEY: ""
};

window.isSupabaseConfigured = function () {
  const cfg = window.ALAMPUR_CONFIG || {};
  return Boolean(
    cfg.SUPABASE_URL &&
      cfg.SUPABASE_URL.startsWith("https://") &&
      cfg.SUPABASE_ANON_KEY &&
      cfg.SUPABASE_ANON_KEY.length > 20
  );
};

window.getSupabaseClient = function () {
  if (!window.isSupabaseConfigured() || !window.supabase) {
    return null;
  }
  if (!window._alampurSupabaseClient) {
    window._alampurSupabaseClient = window.supabase.createClient(
      window.ALAMPUR_CONFIG.SUPABASE_URL,
      window.ALAMPUR_CONFIG.SUPABASE_ANON_KEY
    );
  }
  return window._alampurSupabaseClient;
};
