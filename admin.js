const LOCAL_KEYS = {
  notices: "alampur_notices",
  works: "alampur_works",
  inquiries: "alampur_inquiries",
  slides: "alampur_slides",
  suvichar: "alampur_suvichar"
};

const DEFAULT_SLIDES = [
  { id: "s1", tag: "Panchayat Gallery", title: "Gram Panchayat Alampur — Front Elevation", image_url: "images/gp-front.png", sort_order: 1 },
  { id: "s2", tag: "Panchayat Gallery", title: "Gram Panchayat Alampur — Left Elevation", image_url: "images/gp-left.png", sort_order: 2 },
  { id: "s3", tag: "Panchayat Gallery", title: "Gram Panchayat Alampur — Right Elevation", image_url: "images/gp-right.png", sort_order: 3 },
  { id: "s4", tag: "Work Progress • 30 Jul 2026", title: "Road & Infrastructure Work (XV Finance Commission)", image_url: "images/work-1.png", sort_order: 4 },
  { id: "s5", tag: "Work Progress • 30 Jul 2026", title: "Ground Verification — Alampur Development Work", image_url: "images/work-2.png", sort_order: 5 },
  { id: "s6", tag: "Work Progress • 24 Jul 2026", title: "Village Electrical & School Infrastructure Work", image_url: "images/work-3.png", sort_order: 6 },
  { id: "s7", tag: "Work Progress • 24 Jul 2026", title: "Water Supply & Civic Amenity Work", image_url: "images/work-4.png", sort_order: 7 },
  { id: "s8", tag: "Work Progress • 27 Mar 2026", title: "Completed Public Asset Work — Alampur", image_url: "images/work-5.png", sort_order: 8 }
];

const DEFAULT_SUVICHAR = [
  { id: "sv1", text: "“स्वच्छ गाव, सुंदर गाव — निरोगी आणि समृद्ध अलमपुरचे ध्येय!”", sort_order: 1 },
  { id: "sv2", text: "“एकजूट हीच गावाची खरी ताकद; ग्रामसभेत सहभागी व्हा, गावाचा विकास साधा.”", sort_order: 2 },
  { id: "sv3", text: "“पाणी अडवा, पाणी जिरवा — उज्ज्वल भविष्यासाठी पाण्याचा प्रत्येक थेंब वाचवा.”", sort_order: 3 },
  { id: "sv4", text: "“शिक्षित मुले, सक्षम गाव — प्रत्येक बालकाचा शिक्षणाचा हक्क जपूया.”", sort_order: 4 },
  { id: "sv5", text: "“झाडे लावा, झाडे जगवा — हरित अलमपुर हीच आपली ओळख.”", sort_order: 5 },
  { id: "sv6", text: "“ग्रामस्वराज्य हाच समृद्ध देशाचा पाया — पारदर्शक कारभार, सर्वांचा विकास.”", sort_order: 6 }
];

const DEFAULT_WORKS = [
  { id: "w1", title: "Construction of Roads", financial_year: "2025–26", scheme: "XV Finance Commission", estimated_cost: "Est. ₹90,000 | Exp. ₹80,969 & Est. ₹1,00,000 | Exp. ₹1,00,000" },
  { id: "w2", title: "Drainage Construction", financial_year: "2025–26", scheme: "XV Finance Commission", estimated_cost: "Est. ₹4,00,000 | Exp. ₹3,94,724" },
  { id: "w3", title: "Electric Connection", financial_year: "2025–26", scheme: "XV Finance Commission", estimated_cost: "Est. ₹3,03,855 | Exp. ₹3,01,313" },
  { id: "w4", title: "Store Room in GP Bhawan", financial_year: "2024–25", scheme: "XV Finance Commission", estimated_cost: "Est. ₹3,64,626 | Exp. ₹3,60,444" },
  { id: "w5", title: "Piped Water Supply & Solar Lights", financial_year: "2024–25", scheme: "XV Finance Commission", estimated_cost: "Est. ₹2,75,000 & ₹77,385" }
];

const modeBanner = document.querySelector("#mode-banner");
const loginSection = document.querySelector("#login-section");
const dashboardSection = document.querySelector("#dashboard-section");
const logoutBtn = document.querySelector("#admin-logout-btn");
const loginForm = document.querySelector("#login-form");
const loginFeedback = document.querySelector("#login-feedback");

const noticeForm = document.querySelector("#notice-form");
const workForm = document.querySelector("#work-form");
const slideForm = document.querySelector("#slide-form");
const suvicharForm = document.querySelector("#suvichar-form");

const noticesList = document.querySelector("#admin-notices-list");
const worksList = document.querySelector("#admin-works-list");
const inquiriesList = document.querySelector("#admin-inquiries-list");
const slidesList = document.querySelector("#admin-slides-list");
const suvicharList = document.querySelector("#admin-suvichar-list");

const mobileNav = document.querySelector("#admin-mobile-nav");
const refreshBtn = document.querySelector("#admin-refresh-btn");
const pwaInstallBtn = document.querySelector("#pwa-install-btn");
const pwaInstallBanner = document.querySelector("#pwa-install-banner");
const pwaBannerInstallBtn = document.querySelector("#pwa-banner-install-btn");
const pwaBannerDismissBtn = document.querySelector("#pwa-banner-dismiss");
const pwaInstallHint = document.querySelector("#pwa-install-hint");
const adminToastEl = document.querySelector("#admin-toast");

let deferredInstallPrompt = null;
let toastTimer = null;

function showAdminToast(message) {
  if (!adminToastEl) return;
  adminToastEl.textContent = message;
  adminToastEl.hidden = false;
  adminToastEl.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    adminToastEl.classList.remove("is-visible");
    setTimeout(() => {
      adminToastEl.hidden = true;
    }, 220);
  }, 2600);
}

function updateCountBadge(selector, value) {
  const el = document.querySelector(selector);
  if (el) el.textContent = String(value);
}

const supabaseClient = window.getSupabaseClient ? window.getSupabaseClient() : null;
const isLiveSupabase = Boolean(supabaseClient);

let cachedSlides = [];
let cachedSuvichar = [];
let cachedWorks = [];

function readLocal(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

function writeLocal(key, items) {
  localStorage.setItem(key, JSON.stringify(items));
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text || "";
  return div.innerHTML;
}

// Compress uploaded image files into lightweight JPEG data URLs
function compressImageFile(file, maxWidth = 960, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Seed defaults in Demo Mode so admin can edit existing entries right away
function ensureLocalDefaults() {
  if (isLiveSupabase) return;
  if (!readLocal(LOCAL_KEYS.slides)) writeLocal(LOCAL_KEYS.slides, DEFAULT_SLIDES);
  if (!readLocal(LOCAL_KEYS.suvichar)) writeLocal(LOCAL_KEYS.suvichar, DEFAULT_SUVICHAR);
  if (!readLocal(LOCAL_KEYS.works)) writeLocal(LOCAL_KEYS.works, DEFAULT_WORKS);
}

async function seedSupabaseDefaults(table, defaults) {
  if (!isLiveSupabase) return { error: null };
  const delRes = await supabaseClient
    .from(table)
    .delete()
    .neq("id", "00000000-0000-0000-0000-000000000000");
  if (delRes.error) return delRes;
  const rows = defaults.map(({ id, ...rest }) => rest);
  return await supabaseClient.from(table).insert(rows);
}

function renderSupabaseError(container, tableName, error) {
  const hint = String(error.message || "").toLowerCase().includes("does not exist") ||
    String(error.message || "").toLowerCase().includes("schema cache")
    ? `Table <code>${escapeHtml(tableName)}</code> not found in Supabase. Please run the latest <code>supabase-setup.sql</code> in Supabase SQL Editor.`
    : escapeHtml(error.message);
  container.innerHTML = `<p class="admin-empty" style="color:#b91c1c;">Error loading <code>${escapeHtml(tableName)}</code>: ${hint}</p>`;
}

async function loadSlides() {
  let items = [];
  if (isLiveSupabase) {
    const { data, error } = await supabaseClient
      .from("slider_photos")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error) {
      renderSupabaseError(slidesList, "slider_photos", error);
      return;
    }
    items = data || [];
    if (!items.length && !localStorage.getItem("alampur_seeded_slides")) {
      const seedRes = await seedSupabaseDefaults("slider_photos", DEFAULT_SLIDES);
      if (!seedRes.error) {
        localStorage.setItem("alampur_seeded_slides", "1");
        const reread = await supabaseClient.from("slider_photos").select("*").order("sort_order", { ascending: true });
        items = reread.data || [];
      }
    }
  } else {
    items = readLocal(LOCAL_KEYS.slides) || [];
  }
  cachedSlides = items;
  updateCountBadge("#count-slides", items.length);

  if (!items.length) {
    slidesList.innerHTML = `<p class="admin-empty">No slides saved yet. Click "Reset Defaults" to load the 8 Alampur photos, or add a slide above.</p>`;
    return;
  }

  slidesList.innerHTML = items
    .map(
      (item) => `
      <div class="admin-item">
        <div class="admin-item-lead">
          <img class="admin-thumb" src="${escapeHtml(item.image_url)}" alt="" />
          <div>
            <strong>${escapeHtml(item.title)}</strong>
            <span class="tag">${escapeHtml(item.tag)}</span>
            <p>${escapeHtml(String(item.image_url || "").slice(0, 70))}${String(item.image_url || "").length > 70 ? "..." : ""}</p>
          </div>
        </div>
        <div class="admin-item-actions">
          <button type="button" class="admin-edit-btn" data-edit-type="slide" data-id="${escapeHtml(item.id)}">
            <i class="bi bi-pencil" aria-hidden="true"></i> Edit
          </button>
          <button type="button" class="admin-delete-btn" data-type="slide" data-id="${escapeHtml(item.id)}">
            <i class="bi bi-trash" aria-hidden="true"></i> Delete
          </button>
        </div>
      </div>`
    )
    .join("");
}

async function loadSuvichar() {
  let items = [];
  if (isLiveSupabase) {
    const { data, error } = await supabaseClient
      .from("suvichar_items")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error) {
      renderSupabaseError(suvicharList, "suvichar_items", error);
      return;
    }
    items = data || [];
    if (!items.length && !localStorage.getItem("alampur_seeded_suvichar")) {
      const seedRes = await seedSupabaseDefaults("suvichar_items", DEFAULT_SUVICHAR);
      if (!seedRes.error) {
        localStorage.setItem("alampur_seeded_suvichar", "1");
        const reread = await supabaseClient.from("suvichar_items").select("*").order("sort_order", { ascending: true });
        items = reread.data || [];
      }
    }
  } else {
    items = readLocal(LOCAL_KEYS.suvichar) || [];
  }
  cachedSuvichar = items;
  updateCountBadge("#count-suvichar", items.length);

  if (!items.length) {
    suvicharList.innerHTML = `<p class="admin-empty">No Suvichar items saved yet. Click "Reset Defaults" to load the 6 Marathi slogans.</p>`;
    return;
  }

  suvicharList.innerHTML = items
    .map(
      (item, idx) => `
      <div class="admin-item">
        <div>
          <span class="tag">Suvichar #${idx + 1}</span>
          <p>${escapeHtml(item.text)}</p>
        </div>
        <div class="admin-item-actions">
          <button type="button" class="admin-edit-btn" data-edit-type="suvichar" data-id="${escapeHtml(item.id)}">
            <i class="bi bi-pencil" aria-hidden="true"></i> Edit
          </button>
          <button type="button" class="admin-delete-btn" data-type="suvichar" data-id="${escapeHtml(item.id)}">
            <i class="bi bi-trash" aria-hidden="true"></i> Delete
          </button>
        </div>
      </div>`
    )
    .join("");
}

async function loadNotices() {
  let items = [];
  if (isLiveSupabase) {
    const { data, error } = await supabaseClient
      .from("notices")
      .select("*")
      .order("notice_date", { ascending: false });
    if (!error && data) items = data;
  } else {
    items = readLocal(LOCAL_KEYS.notices) || [];
  }
  updateCountBadge("#count-notices", items.length);

  if (!items.length) {
    noticesList.innerHTML = `<p class="admin-empty">No custom notices published yet.</p>`;
    return;
  }

  noticesList.innerHTML = items
    .map(
      (item) => `
      <div class="admin-item">
        <div>
          <strong>${escapeHtml(item.title)}</strong>
          <span class="tag">${escapeHtml(item.category)} • ${escapeHtml(item.notice_date)}</span>
          <p>${escapeHtml(item.details)}</p>
        </div>
        <button type="button" class="admin-delete-btn" data-type="notice" data-id="${escapeHtml(item.id)}">
          <i class="bi bi-trash" aria-hidden="true"></i> Delete
        </button>
      </div>`
    )
    .join("");
}

async function loadWorks() {
  let items = [];
  if (isLiveSupabase) {
    const { data, error } = await supabaseClient
      .from("works")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      renderSupabaseError(worksList, "works", error);
      return;
    }
    items = data || [];
    if (!items.length && !localStorage.getItem("alampur_seeded_works")) {
      const seedRes = await seedSupabaseDefaults("works", DEFAULT_WORKS);
      if (!seedRes.error) {
        localStorage.setItem("alampur_seeded_works", "1");
        const reread = await supabaseClient.from("works").select("*").order("created_at", { ascending: false });
        items = reread.data || [];
      }
    }
  } else {
    items = readLocal(LOCAL_KEYS.works) || [];
  }
  cachedWorks = items;
  updateCountBadge("#count-works", items.length);

  if (!items.length) {
    worksList.innerHTML = `<p class="admin-empty">No works saved yet. Click "Reset Defaults" to load the default XV Finance Commission works.</p>`;
    return;
  }

  worksList.innerHTML = items
    .map(
      (item) => `
      <div class="admin-item">
        <div>
          <strong>${escapeHtml(item.title)} (${escapeHtml(item.financial_year)})</strong>
          <span class="tag">${escapeHtml(item.scheme)}</span>
          <p>${escapeHtml(item.estimated_cost)}</p>
        </div>
        <div class="admin-item-actions">
          <button type="button" class="admin-edit-btn" data-edit-type="work" data-id="${escapeHtml(item.id)}">
            <i class="bi bi-pencil" aria-hidden="true"></i> Edit
          </button>
          <button type="button" class="admin-delete-btn" data-type="work" data-id="${escapeHtml(item.id)}">
            <i class="bi bi-trash" aria-hidden="true"></i> Delete
          </button>
        </div>
      </div>`
    )
    .join("");
}

async function loadInquiries() {
  let items = [];
  if (isLiveSupabase) {
    const { data, error } = await supabaseClient
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) items = data;
  } else {
    items = readLocal(LOCAL_KEYS.inquiries) || [];
  }

  const pendingCount = items.filter((item) => (item.status || "Pending") !== "Resolved").length;
  updateCountBadge("#count-inquiries", pendingCount);
  const mobileBadge = document.querySelector("#mobile-pending-badge");
  if (mobileBadge) {
    mobileBadge.textContent = String(pendingCount);
    mobileBadge.hidden = pendingCount === 0;
  }

  if (!items.length) {
    inquiriesList.innerHTML = `<p class="admin-empty">No citizen inquiries received yet.</p>`;
    return;
  }

  inquiriesList.innerHTML = items
    .map(
      (item) => `
      <div class="admin-item">
        <div>
          <strong>${escapeHtml(item.name)} — ${escapeHtml(item.ward)}</strong>
          <span class="tag">${escapeHtml(item.status || "Pending")}</span>
          <p>${escapeHtml(item.message)}</p>
        </div>
        <div class="admin-item-actions">
          ${
            item.status !== "Resolved"
              ? `<button type="button" class="admin-resolve-btn" data-id="${escapeHtml(item.id)}">Mark Resolved</button>`
              : ""
          }
          <button type="button" class="admin-delete-btn" data-type="inquiry" data-id="${escapeHtml(item.id)}">
            <i class="bi bi-trash" aria-hidden="true"></i> Delete
          </button>
        </div>
      </div>`
    )
    .join("");
}

async function refreshAll() {
  await Promise.all([
    loadSlides(),
    loadSuvichar(),
    loadNotices(),
    loadWorks(),
    loadInquiries()
  ]);
}

function showDashboard() {
  ensureLocalDefaults();
  if (loginSection) loginSection.hidden = true;
  if (dashboardSection) dashboardSection.hidden = false;
  if (mobileNav) mobileNav.hidden = false;
  if (refreshBtn) refreshBtn.hidden = false;
  refreshAll();
}

async function initAdmin() {
  const dateInput = document.querySelector("#notice-date");
  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().split("T")[0];
  }

  if (!isLiveSupabase) {
    modeBanner.innerHTML = `
      <strong>Demo Mode (Local Browser Storage):</strong> You can edit Slider Photos, Suvichar, Notices, and Works right here to preview on this browser.
      To sync edits live for all villagers, add your <code>SUPABASE_URL</code> &amp; <code>SUPABASE_ANON_KEY</code> in <code>supabase-config.js</code> and run <code>supabase-setup.sql</code>.
    `;
    showDashboard();
    return;
  }

  modeBanner.innerHTML = `<strong>Connected to Supabase:</strong> Changes published here appear live on the Alampur Gram Panchayat portal.`;
  const { data } = await supabaseClient.auth.getSession();
  if (data && data.session) {
    logoutBtn.hidden = false;
    showDashboard();
  } else {
    loginSection.hidden = false;
    dashboardSection.hidden = true;
    if (mobileNav) mobileNav.hidden = true;
    if (refreshBtn) refreshBtn.hidden = true;
  }
}

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!supabaseClient) return;
    const email = document.querySelector("#admin-email").value.trim();
    const password = document.querySelector("#admin-password").value;

    const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) {
      loginFeedback.textContent = error.message;
      loginFeedback.hidden = false;
      return;
    }

    loginFeedback.hidden = true;
    logoutBtn.hidden = false;
    showDashboard();
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    if (supabaseClient) await supabaseClient.auth.signOut();
    logoutBtn.hidden = true;
    loginSection.hidden = false;
    dashboardSection.hidden = true;
    if (mobileNav) mobileNav.hidden = true;
    if (refreshBtn) refreshBtn.hidden = true;
  });
}

// Slide Form Submit (Add or Edit)
const slideCancelBtn = document.querySelector("#slide-cancel-btn");
function resetSlideForm() {
  slideForm.reset();
  document.querySelector("#slide-edit-id").value = "";
  document.querySelector("#slide-submit-btn").textContent = "Save Slide";
  if (slideCancelBtn) slideCancelBtn.hidden = true;
}

if (slideCancelBtn) slideCancelBtn.addEventListener("click", resetSlideForm);

if (slideForm) {
  slideForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const editId = document.querySelector("#slide-edit-id").value;
    const tag = document.querySelector("#slide-tag").value.trim();
    const title = document.querySelector("#slide-title").value.trim();
    let imageUrl = document.querySelector("#slide-image").value.trim();
    const fileInput = document.querySelector("#slide-file");

    if (fileInput && fileInput.files && fileInput.files[0]) {
      imageUrl = await compressImageFile(fileInput.files[0], 1000, 0.78);
    }
    if (!imageUrl) {
      alert("Please enter an image path/URL or upload a photo.");
      return;
    }

    const payload = { tag, title, image_url: imageUrl };

    if (isLiveSupabase) {
      if (editId) {
        await supabaseClient.from("slider_photos").update(payload).eq("id", editId);
      } else {
        await supabaseClient
          .from("slider_photos")
          .insert([{ ...payload, sort_order: cachedSlides.length + 1 }]);
      }
    } else {
      const items = readLocal(LOCAL_KEYS.slides) || [];
      if (editId) {
        writeLocal(
          LOCAL_KEYS.slides,
          items.map((x) => (String(x.id) === String(editId) ? { ...x, ...payload } : x))
        );
      } else {
        items.push({ id: String(Date.now()), sort_order: items.length + 1, ...payload });
        writeLocal(LOCAL_KEYS.slides, items);
      }
    }

    resetSlideForm();
    loadSlides();
    showAdminToast(editId ? "Slide updated" : "Slide saved");
  });
}

// Suvichar Form Submit (Add or Edit)
const suvicharCancelBtn = document.querySelector("#suvichar-cancel-btn");
function resetSuvicharForm() {
  suvicharForm.reset();
  document.querySelector("#suvichar-edit-id").value = "";
  document.querySelector("#suvichar-submit-btn").textContent = "Save Suvichar";
  if (suvicharCancelBtn) suvicharCancelBtn.hidden = true;
}

if (suvicharCancelBtn) suvicharCancelBtn.addEventListener("click", resetSuvicharForm);

if (suvicharForm) {
  suvicharForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const editId = document.querySelector("#suvichar-edit-id").value;
    const text = document.querySelector("#suvichar-input").value.trim();
    if (!text) return;

    if (isLiveSupabase) {
      if (editId) {
        await supabaseClient.from("suvichar_items").update({ text }).eq("id", editId);
      } else {
        await supabaseClient
          .from("suvichar_items")
          .insert([{ text, sort_order: cachedSuvichar.length + 1 }]);
      }
    } else {
      const items = readLocal(LOCAL_KEYS.suvichar) || [];
      if (editId) {
        writeLocal(
          LOCAL_KEYS.suvichar,
          items.map((x) => (String(x.id) === String(editId) ? { ...x, text } : x))
        );
      } else {
        items.push({ id: String(Date.now()), sort_order: items.length + 1, text });
        writeLocal(LOCAL_KEYS.suvichar, items);
      }
    }

    resetSuvicharForm();
    loadSuvichar();
    showAdminToast(editId ? "Suvichar updated" : "Suvichar saved");
  });
}

// Notice & Work Forms
if (noticeForm) {
  noticeForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = {
      title: document.querySelector("#notice-title").value.trim(),
      category: document.querySelector("#notice-category").value,
      notice_date: document.querySelector("#notice-date").value,
      details: document.querySelector("#notice-details").value.trim()
    };

    if (isLiveSupabase) {
      await supabaseClient.from("notices").insert([payload]);
    } else {
      const items = readLocal(LOCAL_KEYS.notices) || [];
      items.unshift({ id: String(Date.now()), ...payload });
      writeLocal(LOCAL_KEYS.notices, items);
    }
    noticeForm.reset();
    document.querySelector("#notice-date").value = new Date().toISOString().split("T")[0];
    loadNotices();
    showAdminToast("Notice published");
  });
}

const workCancelBtn = document.querySelector("#work-cancel-btn");
function resetWorkForm() {
  workForm.reset();
  document.querySelector("#work-edit-id").value = "";
  document.querySelector("#work-year").value = "2026-27";
  document.querySelector("#work-scheme").value = "XV Finance Commission";
  document.querySelector("#work-submit-btn").textContent = "Save Work";
  if (workCancelBtn) workCancelBtn.hidden = true;
}

if (workCancelBtn) workCancelBtn.addEventListener("click", resetWorkForm);

if (workForm) {
  workForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const editId = document.querySelector("#work-edit-id").value;
    const payload = {
      title: document.querySelector("#work-title").value.trim(),
      financial_year: document.querySelector("#work-year").value.trim(),
      scheme: document.querySelector("#work-scheme").value.trim(),
      estimated_cost: document.querySelector("#work-cost").value.trim()
    };

    if (isLiveSupabase) {
      if (editId) {
        await supabaseClient.from("works").update(payload).eq("id", editId);
      } else {
        await supabaseClient.from("works").insert([payload]);
      }
    } else {
      const items = readLocal(LOCAL_KEYS.works) || [];
      if (editId) {
        writeLocal(
          LOCAL_KEYS.works,
          items.map((x) => (String(x.id) === String(editId) ? { ...x, ...payload } : x))
        );
      } else {
        items.unshift({ id: String(Date.now()), ...payload });
        writeLocal(LOCAL_KEYS.works, items);
      }
    }
    resetWorkForm();
    loadWorks();
    showAdminToast(editId ? "Work updated" : "Work saved");
  });
}

// Reset Defaults Buttons
const resetWorksBtn = document.querySelector("#reset-works-btn");
if (resetWorksBtn) {
  resetWorksBtn.addEventListener("click", async () => {
    if (isLiveSupabase) await seedSupabaseDefaults("works", DEFAULT_WORKS);
    else writeLocal(LOCAL_KEYS.works, DEFAULT_WORKS);
    resetWorkForm();
    loadWorks();
    showAdminToast(editId ? "Work updated" : "Work saved");
  });
}

const resetSlidesBtn = document.querySelector("#reset-slides-btn");
if (resetSlidesBtn) {
  resetSlidesBtn.addEventListener("click", async () => {
    if (isLiveSupabase) await seedSupabaseDefaults("slider_photos", DEFAULT_SLIDES);
    else writeLocal(LOCAL_KEYS.slides, DEFAULT_SLIDES);
    resetSlideForm();
    loadSlides();
    showAdminToast(editId ? "Slide updated" : "Slide saved");
  });
}

const resetSuvicharBtn = document.querySelector("#reset-suvichar-btn");
if (resetSuvicharBtn) {
  resetSuvicharBtn.addEventListener("click", async () => {
    if (isLiveSupabase) await seedSupabaseDefaults("suvichar_items", DEFAULT_SUVICHAR);
    else writeLocal(LOCAL_KEYS.suvichar, DEFAULT_SUVICHAR);
    resetSuvicharForm();
    loadSuvichar();
    showAdminToast(editId ? "Suvichar updated" : "Suvichar saved");
  });
}

// Delegated Edit / Delete / Resolve actions
document.addEventListener("click", async (event) => {
  const editBtn = event.target.closest(".admin-edit-btn");
  if (editBtn) {
    const type = editBtn.getAttribute("data-edit-type");
    const id = editBtn.getAttribute("data-id");

    if (type === "slide") {
      const found = cachedSlides.find((x) => String(x.id) === String(id));
      if (!found) return;
      document.querySelector("#slide-edit-id").value = found.id;
      document.querySelector("#slide-tag").value = found.tag || "";
      document.querySelector("#slide-title").value = found.title || "";
      document.querySelector("#slide-image").value = found.image_url || "";
      document.querySelector("#slide-submit-btn").textContent = "Update Slide";
      if (slideCancelBtn) slideCancelBtn.hidden = false;
      slideForm.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (type === "suvichar") {
      const found = cachedSuvichar.find((x) => String(x.id) === String(id));
      if (!found) return;
      document.querySelector("#suvichar-edit-id").value = found.id;
      document.querySelector("#suvichar-input").value = found.text || "";
      document.querySelector("#suvichar-submit-btn").textContent = "Update Suvichar";
      if (suvicharCancelBtn) suvicharCancelBtn.hidden = false;
      suvicharForm.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (type === "work") {
      const found = cachedWorks.find((x) => String(x.id) === String(id));
      if (!found) return;
      document.querySelector("#work-edit-id").value = found.id;
      document.querySelector("#work-title").value = found.title || "";
      document.querySelector("#work-year").value = found.financial_year || "";
      document.querySelector("#work-scheme").value = found.scheme || "";
      document.querySelector("#work-cost").value = found.estimated_cost || "";
      document.querySelector("#work-submit-btn").textContent = "Update Work";
      if (workCancelBtn) workCancelBtn.hidden = false;
      workForm.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    return;
  }

  const deleteBtn = event.target.closest(".admin-delete-btn");
  if (deleteBtn) {
    const type = deleteBtn.getAttribute("data-type");
    const id = deleteBtn.getAttribute("data-id");
    const tableMap = {
      notice: "notices",
      work: "works",
      inquiry: "inquiries",
      slide: "slider_photos",
      suvichar: "suvichar_items"
    };
    const localMap = {
      notice: LOCAL_KEYS.notices,
      work: LOCAL_KEYS.works,
      inquiry: LOCAL_KEYS.inquiries,
      slide: LOCAL_KEYS.slides,
      suvichar: LOCAL_KEYS.suvichar
    };

    if (isLiveSupabase) {
      await supabaseClient.from(tableMap[type]).delete().eq("id", id);
    } else {
      const filtered = (readLocal(localMap[type]) || []).filter(
        (item) => String(item.id) !== String(id)
      );
      writeLocal(localMap[type], filtered);
    }
    refreshAll();
    showAdminToast("Deleted");
    return;
  }

  const resolveBtn = event.target.closest(".admin-resolve-btn");
  if (resolveBtn) {
    const id = resolveBtn.getAttribute("data-id");
    if (isLiveSupabase) {
      await supabaseClient.from("inquiries").update({ status: "Resolved" }).eq("id", id);
    } else {
      const updated = (readLocal(LOCAL_KEYS.inquiries) || []).map((item) =>
        String(item.id) === String(id) ? { ...item, status: "Resolved" } : item
      );
      writeLocal(LOCAL_KEYS.inquiries, updated);
    }
    loadInquiries();
    showAdminToast("Inquiry marked resolved");
  }
});

// Mobile PWA & App Shell Controls
function isStandaloneApp() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true
  );
}

function initAdminPwa() {
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    navigator.serviceWorker.register("sw-admin.js").catch(() => {});
  }

  const dismissed = localStorage.getItem("alampur_pwa_dismissed") === "1";
  if (pwaInstallBanner && !isStandaloneApp() && !dismissed) {
    pwaInstallBanner.hidden = false;
    if (pwaInstallHint && !deferredInstallPrompt) {
      pwaInstallHint.textContent =
        "On Android Chrome, tap the menu (⋮) and choose \"Add to Home screen\" or \"Install app\" for full-screen mobile control.";
    }
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    if (pwaInstallBtn) pwaInstallBtn.hidden = false;
    if (pwaBannerInstallBtn) pwaBannerInstallBtn.hidden = false;
    if (pwaInstallBanner && !isStandaloneApp() && localStorage.getItem("alampur_pwa_dismissed") !== "1") {
      pwaInstallBanner.hidden = false;
      if (pwaInstallHint) {
        pwaInstallHint.textContent = "Tap Install Now to add Alampur GP Admin right onto your Android home screen.";
      }
    }
  });

  async function triggerInstall() {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (pwaInstallBtn) pwaInstallBtn.hidden = true;
    if (pwaBannerInstallBtn) pwaBannerInstallBtn.hidden = true;
    if (choice && choice.outcome === "accepted") {
      if (pwaInstallBanner) pwaInstallBanner.hidden = true;
      showAdminToast("Installing Alampur GP Admin...");
    }
  }

  if (pwaInstallBtn) pwaInstallBtn.addEventListener("click", triggerInstall);
  if (pwaBannerInstallBtn) pwaBannerInstallBtn.addEventListener("click", triggerInstall);

  if (pwaBannerDismissBtn) {
    pwaBannerDismissBtn.addEventListener("click", () => {
      localStorage.setItem("alampur_pwa_dismissed", "1");
      if (pwaInstallBanner) pwaInstallBanner.hidden = true;
    });
  }

  window.addEventListener("appinstalled", () => {
    if (pwaInstallBanner) pwaInstallBanner.hidden = true;
    if (pwaInstallBtn) pwaInstallBtn.hidden = true;
    showAdminToast("Admin app installed!");
  });
}

if (refreshBtn) {
  refreshBtn.addEventListener("click", async () => {
    refreshBtn.classList.add("is-spinning");
    await refreshAll();
    refreshBtn.classList.remove("is-spinning");
    showAdminToast("Synced latest data");
  });
}

if (mobileNav) {
  mobileNav.addEventListener("click", (event) => {
    const tab = event.target.closest(".admin-mobile-tab");
    if (!tab) return;
    mobileNav.querySelectorAll(".admin-mobile-tab").forEach((el) => el.classList.remove("is-active"));
    tab.classList.add("is-active");
  });
}

initAdminPwa();
initAdmin();
