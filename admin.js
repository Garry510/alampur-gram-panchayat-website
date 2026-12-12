const LOCAL_NOTICES_KEY = "alampur_notices";
const LOCAL_WORKS_KEY = "alampur_works";
const LOCAL_INQUIRIES_KEY = "alampur_inquiries";

const modeBanner = document.querySelector("#mode-banner");
const loginSection = document.querySelector("#login-section");
const dashboardSection = document.querySelector("#dashboard-section");
const logoutBtn = document.querySelector("#admin-logout-btn");
const loginForm = document.querySelector("#login-form");
const loginFeedback = document.querySelector("#login-feedback");

const noticeForm = document.querySelector("#notice-form");
const workForm = document.querySelector("#work-form");
const noticesList = document.querySelector("#admin-notices-list");
const worksList = document.querySelector("#admin-works-list");
const inquiriesList = document.querySelector("#admin-inquiries-list");

const supabaseClient = window.getSupabaseClient ? window.getSupabaseClient() : null;
const isLiveSupabase = Boolean(supabaseClient);

function readLocal(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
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

async function loadNotices() {
  let items = [];
  if (isLiveSupabase) {
    const { data, error } = await supabaseClient
      .from("notices")
      .select("*")
      .order("notice_date", { ascending: false });
    if (!error && data) items = data;
  } else {
    items = readLocal(LOCAL_NOTICES_KEY);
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
    items = readLocal(LOCAL_WORKS_KEY);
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
    items = readLocal(LOCAL_INQUIRIES_KEY);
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
  await Promise.all([loadNotices(), loadWorks(), loadInquiries()]);
}

function showDashboard() {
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
      <strong>Demo Mode (Local Browser Storage):</strong> To sync notices, works, and inquiries online across all villagers' devices,
      add your free <code>SUPABASE_URL</code> and <code>SUPABASE_ANON_KEY</code> in <code>supabase-config.js</code> and run <code>supabase-setup.sql</code> in Supabase.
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
    if (supabaseClient) {
      await supabaseClient.auth.signOut();
    }
    logoutBtn.hidden = true;
    loginSection.hidden = false;
    dashboardSection.hidden = true;
  });
}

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
      const items = readLocal(LOCAL_NOTICES_KEY);
      items.unshift({ id: String(Date.now()), ...payload });
      writeLocal(LOCAL_NOTICES_KEY, items);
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
      const items = readLocal(LOCAL_WORKS_KEY);
      items.unshift({ id: String(Date.now()), ...payload });
      writeLocal(LOCAL_WORKS_KEY, items);
    }
    workForm.reset();
    document.querySelector("#work-year").value = "2026-27";
    document.querySelector("#work-scheme").value = "XV Finance Commission";
    loadWorks();
  });
}

document.addEventListener("click", async (event) => {
  const deleteBtn = event.target.closest(".admin-delete-btn");
  if (deleteBtn) {
    const type = deleteBtn.getAttribute("data-type");
    const id = deleteBtn.getAttribute("data-id");
    const tableMap = { notice: "notices", work: "works", inquiry: "inquiries" };
    const localMap = {
      notice: LOCAL_NOTICES_KEY,
      work: LOCAL_WORKS_KEY,
      inquiry: LOCAL_INQUIRIES_KEY
    };

    if (isLiveSupabase) {
      await supabaseClient.from(tableMap[type]).delete().eq("id", id);
    } else {
      const filtered = readLocal(localMap[type]).filter((item) => String(item.id) !== String(id));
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
      const updated = readLocal(LOCAL_INQUIRIES_KEY).map((item) =>
        String(item.id) === String(id) ? { ...item, status: "Resolved" } : item
      );
      writeLocal(LOCAL_INQUIRIES_KEY, updated);
    }
    loadInquiries();
  }
});

initAdmin();
