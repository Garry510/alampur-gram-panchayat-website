<div align="center">

# 🏛️ Alampur Gram Panchayat Portal (अलमपुर ग्रामपंचायत)

**Official Civic & Citizen Information Portal for Gram Panchayat Alampur**  
*Panchayat Samiti Nandura • Zilla Parishad Buldhana • Maharashtra – 443404*

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Bilingual](https://img.shields.io/badge/Language-English%20%7C%20%E0%A4%AE%E0%A4%B0%E0%A4%BE%E0%A4%A0%E0%A5%80-FF9933?style=for-the-badge)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

---

## ✨ Overview

A fast, mobile-responsive, zero-build web portal built with **HTML, CSS, and Vanilla JavaScript** for **Alampur Gram Panchayat**. It helps villagers access Panchayat body details, Census statistics, development works, citizen service checklists, live agricultural market rates & Marathi agri news, and submit inquiries online — complete with a **Supabase-powered Admin Dashboard**.

---

## 🚀 Key Features

| Feature | Description |
| :--- | :--- |
| 🌐 **Bilingual UI (EN / मराठी)** | One-click language toggle translating headings, navigation, stats, services, and controls between English and Marathi. |
| 📜 **Marathi Suvichar Marquee** | Smooth right-to-left village slogan ticker (*ग्राम सुविचार*) that pauses on hover or click. |
| 🖼️ **Interactive Photo Slider & Lightbox** | Auto-playing village & works photo showcase with keyboard support, fullscreen lightbox zoom, and pause/play controls. |
| 📢 **Live Public Notices** | Real-time Gram Sabha and Panchayat announcements dynamically displayed when published from Admin. |
| 👥 **Panchayat Body & Village Stats** | Elected representatives, Gram Sevak details, and Census 2011 demographics (population, households, literacy). |
| 🛠️ **Development Works Tracker** | Transparent listing of works under **XV Finance Commission** and **eGramSwaraj** with costs and status. |
| 🌾 **Farmer Corner (*शेतकरी कोपरा*)** | MSP crop cards (**Tur, Udid, Kapas**), animated flowing crop strip, live Marathi agri news feed, Agmarknet/e-NAM links, and curated Marathi farming tips with YouTube DIY guides. |
| 📋 **Citizen Services & Inquiry Form** | Document checklists (Birth/Death/Marriage/Residence/7-12/Property Tax) plus an online citizen inquiry form. |
| 📍 **Embedded Office Map** | Interactive Google Maps view of Alampur Gram Panchayat Office with direct directions link and WhatsApp share button. |
| 🔐 **Admin Dashboard (`admin.html`)** | Authenticated portal to publish Notices, add/edit Works, customize Slider Photos, update Suvichar slogans, and manage Citizen Inquiries. |

---

## 📁 Project Structure

```text
gram-panchayat-website/
├── index.html          # Main public portal
├── admin.html          # Protected Admin Dashboard UI
├── styles.css          # Responsive styling, animations, tricolor theme & dark accents
├── script.js           # Public portal logic, i18n (EN/MR), slider, news & Supabase sync
├── admin.js            # Admin authentication, CRUD for notices/works/photos/suvichar
├── supabase-config.js  # Supabase & optional API keys configuration
├── supabase-setup.sql  # Postgres tables, GRANTs & Row Level Security (RLS) policies
└── images/             # Village logo, Panchayat office photos, officials & works images
```

---

## ⚡ Quick Start (Run Locally)

Because this is a pure static frontend, no `npm install` or build step is required!

1. **Clone the repository:**
   ```bash
   git clone https://github.com/<your-username>/alampur-gram-panchayat-website.git
   cd alampur-gram-panchayat-website
   ```
2. **Preview locally:**
   - Open `index.html` directly in your browser, **or**
   - Use VS Code **Live Server**, **or** run any simple static server:
     ```bash
     npx serve .
     ```

---

## 🗄️ Backend & API Setup (Optional for Live Sync)

Out of the box, the Admin panel also works in **Demo Mode** using browser `localStorage`. To enable **live multi-user sync** and **secure Admin login**:

### 1. Supabase Setup
1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in your Supabase Dashboard, paste the contents of [`supabase-setup.sql`](supabase-setup.sql), and run it.
   - Creates tables: `notices`, `works`, `inquiries`, `slider_photos`, and `suvichar_items`.
   - Configures public read/inquiry policies and authenticated Admin write policies (RLS).
3. Create an Admin user under **Authentication → Users → Add User**.
4. Open `supabase-config.js` and add your **Project URL** and **Publishable/Anon Key**:
   ```js
   window.ALAMPUR_CONFIG = {
     SUPABASE_URL: "https://your-project-id.supabase.co",
     SUPABASE_ANON_KEY: "your-supabase-anon-or-publishable-key",
     WEB3FORMS_ACCESS_KEY: "", // Optional: email alerts for inquiries
     DATA_GOV_API_KEY: ""      // Optional: live Agmarknet mandi rates
   };
   ```

### 2. Optional Integrations
- **Live Mandi Prices:** Add a free API key from [data.gov.in](https://data.gov.in) in `DATA_GOV_API_KEY` inside `supabase-config.js`.
- **Email Inquiry Alerts:** Add an access key from [web3forms.com](https://web3forms.com) in `WEB3FORMS_ACCESS_KEY`.

---

## ☁️ Deployment (Vercel)

This project is **Vercel-ready** with zero configuration:

1. Push your code to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → Import your repository.
3. Keep **Framework Preset** as `Other` and click **Deploy**.
4. Every future `git push` automatically updates the live site!

---

## 📊 Data Sources

- **Meri Panchayat** & **eGramSwaraj** (Panchayat officials & development works)
- **Census of India 2011** (Village population, households & literacy stats)
- **Agmarknet / e-NAM** (Agricultural commodity rates & MSP references)

---

<div align="center">

Made with ❤️ by **Gaurav** for **Alampur Gram Panchayat**

</div>
