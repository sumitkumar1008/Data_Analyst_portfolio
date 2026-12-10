# Data Analyst Portfolio (MERN)

Full-stack Data Analyst portfolio for **user looking for data analyst role**, built with **MongoDB Atlas, Express, React (Vite + Tailwind CSS), and Node.js**, featuring three interactive hardcoded case-study dashboards, dynamic profile/resume/card management via a protected Admin portal, and Cloudinary media storage.

---

## Features

- **Public Portfolio**
  - **Home (`/`):** Hero with circular profile photo, Resume modal viewer (`/api/resume` inline PDF/image streaming), impact stats strip, featured project cards, grouped skills, and contact CTA.
  - **Projects (`/projects`):** Filterable portfolio grid displaying project cards managed from MongoDB.
  - **Interactive Case Studies:**
    - `/projects/ecommerce-analytics-customer-segmentation` — E-Commerce Analytics & Customer Segmentation (ELT pipeline, 4 Power BI mini-charts, RFM + K-Means scatter plot & retention table, impact cards).
    - `/projects/supply-chain-risk-decision-dashboard` — Supply Chain Risk & Performance Decision Dashboard (4-factor scoring pipeline, Natural Earth Europe risk map, risk matrix, prescriptive action table).
    - `/projects/airtel-operations-plan-performance` — Airtel Operations & Plan Performance Dashboard (5-stage pipeline, ageing/stage/trend charts, Natural Earth India state map, diagnostics table).
  - **About & Contact (`/about`):** Bio, education & certifications (with certificate links), and rate-limited contact form with honeypot protection.
- **Admin Portal (`/admin`)**
  - JWT authentication stored in an `httpOnly`, `sameSite=strict` cookie.
  - **Dashboard (`/admin`):** Edit project card cover images, titles, descriptions, categories, tools, order, and featured status (case-study internals remain hardcoded).
  - **Home & Profile (`/admin/profile`):** Tabbed editor (`Hero`, `About`, `Skills`, `Experience`, `Contact`, `SEO`) with live preview and Cloudinary uploads for profile image & resume.
  - **Messages (`/admin/messages`):** View, mark as read, and delete contact submissions.

---

## Tech Stack

- **Frontend:** React 18, React Router, Axios, React Helmet Async, Tailwind CSS, Vite
- **Backend:** Node.js (20+), Express 4, Mongoose, JWT, bcryptjs, Multer, Cloudinary, Helmet, `express-rate-limit`, `express-mongo-sanitize`
- **Testing:** Vitest, Supertest

---

## Project Structure

```text
portfolio3/
├─ package.json          # Root build, start, seed, and test scripts
├─ server/
│  ├─ index.js           # Express app, Helmet CSP, static SPA serving in production
│  ├─ models.js          # Mongoose schemas (User, Site, Project, Message)
│  ├─ auth.js            # Login & requireAuth JWT cookie middleware
│  ├─ routes.js          # Public, /api/resume, and protected /api/admin routes
│  ├─ upload.js          # Multer memory upload -> Cloudinary
│  ├─ seed.js            # Seeds admin user, initial Site doc, and 3 project cards
│  ├─ api.test.js        # Automated API & security tests
│  └─ .env.example       # Environment variable template
└─ client/
   ├─ index.html
   ├─ tailwind.config.js
   ├─ vite.config.js     # Proxies /api to http://localhost:5000 in dev
   └─ src/
      ├─ App.jsx
      ├─ api.js
      ├─ hooks.js
      ├─ data/           # Case-study datasets and Natural Earth SVG map paths
      ├─ components/     # Nav, Footer, ProjectCard, Chips, BarThumb, case/, admin/
      └─ pages/          # Home, Projects, About, projects/*, admin/*
```

---

## Local Setup

1. **Install dependencies**
   ```bash
   npm --prefix server install
   npm --prefix client install
   ```

2. **Configure environment variables**
   Copy `server/.env.example` to `server/.env` and fill in your credentials:
   ```env
   MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/portfolio
   JWT_SECRET=your-long-random-secret
   ADMIN_EMAIL=you@example.com
   ADMIN_PASSWORD=your-strong-password
   CLOUDINARY_URL=cloudinary://<api_key>:<api_secret>@<cloud_name>
   NODE_ENV=development
   PORT=5000
   ```

3. **Seed the database**
   ```bash
   npm run seed
   ```

4. **Run in development**
   Start the API and Vite dev server in separate terminals:
   ```bash
   npm --prefix server run dev
   npm --prefix client run dev
   ```
   - Frontend: `http://localhost:5173`
   - Admin login: `http://localhost:5173/admin/login`

5. **Run tests**
   ```bash
   npm test
   ```

---

## Deploying on Render (Single Web Service)

This app serves both the Express API and the built React app (`client/dist`) from one Node service.

1. Push the repository to GitHub (`.gitignore` excludes `.env`, `node_modules/`, `client/dist/`, and local planning `.md` files while keeping `README.md`).
2. Create a new **Web Service** on Render connected to your repository:
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
3. Add these **Environment Variables** in Render:
   - `NODE_ENV=production`
   - `MONGO_URI`
   - `JWT_SECRET`
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD`
   - `CLOUDINARY_URL`
4. In **MongoDB Atlas → Network Access**, allow Render's outbound IPs (or `0.0.0.0/0`).
5. Deploy, then run `npm run seed` once against your production database if it hasn't been seeded yet.
