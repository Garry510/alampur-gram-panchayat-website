const LOCAL_KEYS = {
  notices: "alampur_notices",
  works: "alampur_works",
  inquiries: "alampur_inquiries",
  slides: "alampur_slides",
  suvichar: "alampur_suvichar",
  crops: "alampur_crops"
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

const DEFAULT_CROPS = [
  {
    id: "c1",
    crop_name: "Tur / Arhar (तूर)",
    badge_text: "Govt MSP 2026–27",
    price: "₹8,450",
    unit: "/ Quintal",
    note: "Check live Nandura / Buldhana mandi price on Agmarknet below.",
    icon_class: "bi-flower2",
    photo_url: "",
    sort_order: 1
  },
  {
    id: "c2",
    crop_name: "Udid / Black Gram (उडीद)",
    badge_text: "Govt MSP 2026–27",
    price: "₹8,200",
    unit: "/ Quintal",
    note: "Check live Nandura / Buldhana mandi price on Agmarknet below.",
    icon_class: "bi-basket2-fill",
    photo_url: "",
    sort_order: 2
  },
  {
    id: "c3",
    crop_name: "Kapas / Cotton (कापूस)",
    badge_text: "Govt MSP 2026–27",
    price: "₹8,267",
    unit: "/ Quintal",
    note: "Medium Staple Govt MSP • Check daily mandi rates on Agmarknet.",
    icon_class: "bi-award-fill",
    photo_url: "",
    sort_order: 3
  }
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
const cropForm = document.querySelector("#crop-form");

const noticesList = document.querySelector("#admin-notices-list");
const worksList = document.querySelector("#admin-works-list");
const inquiriesList = document.querySelector("#admin-inquiries-list");
const slidesList = document.querySelector("#admin-slides-list");
const suvicharList = document.querySelector("#admin-suvichar-list");
const cropsList = document.querySelector("#admin-crops-list");

const supabaseClient = window.getSupabaseClient ? window.getSupabaseClient() : null;
const isLiveSupabase = Boolean(supabaseClient);

let cachedSlides = [];
let cachedSuvichar = [];
let cachedCrops = [];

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

// Center-crop and compress uploaded crop photo into a crisp 1:1 square icon
function compressSquareIconFile(file, size = 240, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#e8f5e9";
        ctx.fillRect(0, 0, size, size);

        const scale = Math.max(size / img.width, size / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const offsetX = (size - drawW) / 2;
        const offsetY = (size - drawH) / 2;
        ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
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
  if (!readLocal(LOCAL_KEYS.crops)) writeLocal(LOCAL_KEYS.crops, DEFAULT_CROPS);
}

async function seedSupabaseDefaults(table, defaults) {
  if (!isLiveSupabase) return;
  await supabaseClient.from(table).delete().neq("id", "00000000-0000-0000-0000-000000000000");
  const rows = defaults.map(({ id, ...rest }) => rest);
  await supabaseClient.from(table).insert(rows);
}

async function loadSlides() {
  let items = [];
  if (isLiveSupabase) {
    const { data, error } = await supabaseClient
      .from("slider_photos")
      .select("*")
      .order("sort_order", { ascending: true });
    if (!error && data) items = data;
  } else {
    items = readLocal(LOCAL_KEYS.slides) || [];
  }
  cachedSlides = items;

  if (!items.length) {
    slidesList.innerHTML = `<p class="admin-empty">No slides saved in Supabase yet. Click "Reset Defaults" to load the 8 Alampur photos, or add a slide above.</p>`;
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
    if (!error && data) items = data;
  } else {
    items = readLocal(LOCAL_KEYS.suvichar) || [];
  }
  cachedSuvichar = items;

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

async function loadCrops() {
  let items = [];
  if (isLiveSupabase) {
    const { data, error } = await supabaseClient
      .from("crop_rates")
      .select("*")
      .order("sort_order", { ascending: true });
    if (!error && data) items = data;
  } else {
    items = readLocal(LOCAL_KEYS.crops) || [];
  }
  cachedCrops = items;

  if (!items.length) {
    cropsList.innerHTML = `<p class="admin-empty">No crop rates saved yet. Click "Reset Defaults" to load Tur, Udid, and Kapas.</p>`;
    return;
  }

  cropsList.innerHTML = items
    .map(
      (item) => `
      <div class="admin-item">
        <div class="admin-item-lead">
          ${
            item.photo_url
              ? `<img class="admin-crop-thumb" src="${escapeHtml(item.photo_url)}" alt="" />`
              : `<div class="admin-icon-thumb"><i class="bi ${escapeHtml(item.icon_class || "bi-flower2")}" aria-hidden="true"></i></div>`
          }
          <div>
            <strong>${escapeHtml(item.crop_name)} — ${escapeHtml(item.price)} ${escapeHtml(item.unit)}</strong>
            <span class="tag">${escapeHtml(item.badge_text)}</span>
            <p>${escapeHtml(item.note)}</p>
          </div>
        </div>
        <div class="admin-item-actions">
          <button type="button" class="admin-edit-btn" data-edit-type="crop" data-id="${escapeHtml(item.id)}">
            <i class="bi bi-pencil" aria-hidden="true"></i> Edit
          </button>
          <button type="button" class="admin-delete-btn" data-type="crop" data-id="${escapeHtml(item.id)}">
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
    if (!error && data) items = data;
  } else {
    items = readLocal(LOCAL_KEYS.works) || [];
  }

  if (!items.length) {
    worksList.innerHTML = `<p class="admin-empty">No extra works added yet (default XV Finance Commission highlights still show on the homepage).</p>`;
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
        <button type="button" class="admin-delete-btn" data-type="work" data-id="${escapeHtml(item.id)}">
          <i class="bi bi-trash" aria-hidden="true"></i> Delete
        </button>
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
    loadCrops(),
    loadNotices(),
    loadWorks(),
    loadInquiries()
  ]);
}

function showDashboard() {
  ensureLocalDefaults();
  if (loginSection) loginSection.hidden = true;
  if (dashboardSection) dashboardSection.hidden = false;
  refreshAll();
}

async function initAdmin() {
  const dateInput = document.querySelector("#notice-date");
  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().split("T")[0];
  }

  if (!isLiveSupabase) {
    modeBanner.innerHTML = `
      <strong>Demo Mode (Local Browser Storage):</strong> You can edit Slider Photos, Suvichar, Crop Rates, Notices, and Works right here to preview on this browser.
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
  });
}

// Crop Rate Form Submit (Add or Edit)
const cropCancelBtn = document.querySelector("#crop-cancel-btn");
const cropIconPreview = document.querySelector("#crop-icon-preview");
const cropClearPhotoBtn = document.querySelector("#crop-clear-photo");
const cropPhotoInput = document.querySelector("#crop-photo");
const cropFileInput = document.querySelector("#crop-file");
const cropIconSelect = document.querySelector("#crop-icon");

function updateCropPreview() {
  if (!cropIconPreview) return;
  const url = cropPhotoInput ? cropPhotoInput.value.trim() : "";
  const icon = cropIconSelect ? cropIconSelect.value : "bi-flower2";

  if (url) {
    cropIconPreview.innerHTML = `<img src="${escapeHtml(url)}" alt="Crop icon preview" />`;
    if (cropClearPhotoBtn) cropClearPhotoBtn.hidden = false;
  } else {
    cropIconPreview.innerHTML = `<i class="bi ${escapeHtml(icon)}" aria-hidden="true"></i>`;
    if (cropClearPhotoBtn) cropClearPhotoBtn.hidden = true;
  }
}

if (cropPhotoInput) cropPhotoInput.addEventListener("input", updateCropPreview);
if (cropIconSelect) cropIconSelect.addEventListener("change", updateCropPreview);

if (cropFileInput) {
  cropFileInput.addEventListener("change", async () => {
    if (cropFileInput.files && cropFileInput.files[0]) {
      const squareDataUrl = await compressSquareIconFile(cropFileInput.files[0], 240, 0.85);
      if (cropPhotoInput) cropPhotoInput.value = squareDataUrl;
      updateCropPreview();
    }
  });
}

if (cropClearPhotoBtn) {
  cropClearPhotoBtn.addEventListener("click", () => {
    if (cropPhotoInput) cropPhotoInput.value = "";
    if (cropFileInput) cropFileInput.value = "";
    updateCropPreview();
  });
}

function resetCropForm() {
  cropForm.reset();
  document.querySelector("#crop-edit-id").value = "";
  document.querySelector("#crop-badge").value = "Govt MSP 2026–27";
  document.querySelector("#crop-unit").value = "/ Quintal";
  document.querySelector("#crop-submit-btn").textContent = "Save Crop Rate";
  if (cropCancelBtn) cropCancelBtn.hidden = true;
  updateCropPreview();
}

if (cropCancelBtn) cropCancelBtn.addEventListener("click", resetCropForm);

if (cropForm) {
  cropForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const editId = document.querySelector("#crop-edit-id").value;
    let photoUrl = cropPhotoInput ? cropPhotoInput.value.trim() : "";
    if (!photoUrl && cropFileInput && cropFileInput.files && cropFileInput.files[0]) {
      photoUrl = await compressSquareIconFile(cropFileInput.files[0], 240, 0.85);
    }

    const payload = {
      crop_name: document.querySelector("#crop-name").value.trim(),
      badge_text: document.querySelector("#crop-badge").value.trim(),
      price: document.querySelector("#crop-price").value.trim(),
      unit: document.querySelector("#crop-unit").value.trim(),
      icon_class: document.querySelector("#crop-icon").value,
      photo_url: photoUrl,
      note: document.querySelector("#crop-note").value.trim()
    };

    if (isLiveSupabase) {
      if (editId) {
        await supabaseClient.from("crop_rates").update(payload).eq("id", editId);
      } else {
        await supabaseClient
          .from("crop_rates")
          .insert([{ ...payload, sort_order: cachedCrops.length + 1 }]);
      }
    } else {
      const items = readLocal(LOCAL_KEYS.crops) || [];
      if (editId) {
        writeLocal(
          LOCAL_KEYS.crops,
          items.map((x) => (String(x.id) === String(editId) ? { ...x, ...payload } : x))
        );
      } else {
        items.push({ id: String(Date.now()), sort_order: items.length + 1, ...payload });
        writeLocal(LOCAL_KEYS.crops, items);
      }
    }

    resetCropForm();
    loadCrops();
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
  });
}

if (workForm) {
  workForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = {
      title: document.querySelector("#work-title").value.trim(),
      financial_year: document.querySelector("#work-year").value.trim(),
      scheme: document.querySelector("#work-scheme").value.trim(),
      estimated_cost: document.querySelector("#work-cost").value.trim()
    };

    if (isLiveSupabase) {
      await supabaseClient.from("works").insert([payload]);
    } else {
      const items = readLocal(LOCAL_KEYS.works) || [];
      items.unshift({ id: String(Date.now()), ...payload });
      writeLocal(LOCAL_KEYS.works, items);
    }
    workForm.reset();
    document.querySelector("#work-year").value = "2026-27";
    document.querySelector("#work-scheme").value = "XV Finance Commission";
    loadWorks();
  });
}

// Reset Defaults Buttons
const resetSlidesBtn = document.querySelector("#reset-slides-btn");
if (resetSlidesBtn) {
  resetSlidesBtn.addEventListener("click", async () => {
    if (isLiveSupabase) await seedSupabaseDefaults("slider_photos", DEFAULT_SLIDES);
    else writeLocal(LOCAL_KEYS.slides, DEFAULT_SLIDES);
    resetSlideForm();
    loadSlides();
  });
}

const resetSuvicharBtn = document.querySelector("#reset-suvichar-btn");
if (resetSuvicharBtn) {
  resetSuvicharBtn.addEventListener("click", async () => {
    if (isLiveSupabase) await seedSupabaseDefaults("suvichar_items", DEFAULT_SUVICHAR);
    else writeLocal(LOCAL_KEYS.suvichar, DEFAULT_SUVICHAR);
    resetSuvicharForm();
    loadSuvichar();
  });
}

const resetCropsBtn = document.querySelector("#reset-crops-btn");
if (resetCropsBtn) {
  resetCropsBtn.addEventListener("click", async () => {
    if (isLiveSupabase) await seedSupabaseDefaults("crop_rates", DEFAULT_CROPS);
    else writeLocal(LOCAL_KEYS.crops, DEFAULT_CROPS);
    resetCropForm();
    loadCrops();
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
    } else if (type === "crop") {
      const found = cachedCrops.find((x) => String(x.id) === String(id));
      if (!found) return;
      document.querySelector("#crop-edit-id").value = found.id;
      document.querySelector("#crop-name").value = found.crop_name || "";
      document.querySelector("#crop-badge").value = found.badge_text || "";
      document.querySelector("#crop-price").value = found.price || "";
      document.querySelector("#crop-unit").value = found.unit || "/ Quintal";
      document.querySelector("#crop-icon").value = found.icon_class || "bi-flower2";
      document.querySelector("#crop-photo").value = found.photo_url || "";
      document.querySelector("#crop-note").value = found.note || "";
      document.querySelector("#crop-submit-btn").textContent = "Update Crop Rate";
      if (cropCancelBtn) cropCancelBtn.hidden = false;
      updateCropPreview();
      cropForm.scrollIntoView({ behavior: "smooth", block: "center" });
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
      suvichar: "suvichar_items",
      crop: "crop_rates"
    };
    const localMap = {
      notice: LOCAL_KEYS.notices,
      work: LOCAL_KEYS.works,
      inquiry: LOCAL_KEYS.inquiries,
      slide: LOCAL_KEYS.slides,
      suvichar: LOCAL_KEYS.suvichar,
      crop: LOCAL_KEYS.crops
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
  }
});

initAdmin();
