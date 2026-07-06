# Soumya Portfolio

A modern, glassmorphism‑styled personal portfolio built with **Next.js**, **Tailwind CSS**, and **Framer Motion**. It showcases projects, tech‑stack proficiency (with interactive hover rings), a full‑screen hero, and a contact form that stores submissions in a Neon PostgreSQL database.

## Features
- Full‑screen hero with 3D mouse parallax
- Dynamic project cards with live links
- Interactive tech‑stack section with hover‑percentage rings
- Contact form persisting data to Neon DB (via Express backend)
- Dark mode / glassmorphism design
- Deployed on Vercel (frontend) & Render/Render‑like service (backend)

## Getting Started
```bash
# Clone the repo
git clone https://github.com/Soumya883/soumya-portfolio.git
cd soumya-portfolio

# Install dependencies
npm install   # frontend (inside ./frontend)
cd backend && npm install   # backend

# Set up .env (Neon DB connection string) – see docs
cp .env.example .env

# Run locally
# Backend
node server.js
# Frontend
npm run dev   # from ./frontend
```
