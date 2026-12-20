# Thet Naing Oo — Personal Portfolio Website

Live at **[thetnaingoo2004.github.io/portfolio](https://thetnaingoo2004.github.io/portfolio/)** · Automatically deployed via GitHub Actions on push to `main`.

A responsive, editorial developer portfolio built with **React 18**, **Vite 6**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

---

## Featured Projects Showcased

| # | Project | Stack | Links |
| :-: | :--- | :--- | :--- |
| 01 | **KBYOU** *(1st Place · KBU Hackathon 2026)* | React 19, TypeScript, Tailwind v4, Supabase, PostgreSQL, Vitest | [Repo](https://github.com/ThetNaingOo2004/KBYou) · [Live](https://kbyou-lovat.vercel.app) |
| 02 | **ParcelTrack** | React 19, TypeScript, FastAPI, PostgreSQL 17, Redis 7, Docker, Pytest | [Repo](https://github.com/ThetNaingOo2004/parceltrack) |
| 03 | **SupportPulse RAG** | Python, FastAPI, ChromaDB, BM25+, Telegram Bot, SQLite, Pytest | [Repo](https://github.com/ThetNaingOo2004/RAG-testing-) |
| 04 | **Student Connect (KBU)** | React, Vite, Django, DRF, JWT, EN/TH/ZH i18n | [Repo](https://github.com/ThetNaingOo2004/student-connect) |
| 05 | **EventHub API** | Python, Django 5, DRF, django-filter, Postman | [Repo](https://github.com/ThetNaingOo2004/event_hub) |
| 06–09 | **Live & Production Work** | Afaaf Store, Myanmar Da'wah Center, Vanta Tech, Expense Tracker | Live links on site |

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
```

## Project Structure

```text
portfolio/
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD
├── index.html
├── public/
│   ├── favicon.svg
│   └── assets/
│       ├── profile.jpg
│       └── Thet_Naing_Oo_CV.pdf
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/portfolioData.js
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── ProjectVisual.jsx
        ├── Education.jsx
        ├── ResearchInterests.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        ├── CVModal.jsx
        └── ui/
```
