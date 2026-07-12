# 🍽️ Foods by CJ — Catering Website

> Bespoke catering for weddings, corporate events, and private celebrations.

## Project Structure

```
PJ/
├── frontend/          # Vite + React 18 + TypeScript + Tailwind CSS
├── backend/           # Node.js + Express + Mongoose + MongoDB
└── README.md
```

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- npm

### Backend
```bash
cd backend
npm install
cp .env.example .env        # Fill in your MONGODB_URI, RESEND_API_KEY, FORMSPREE_FORM_ID
npm run seed                 # Seed sample menu items, categories, testimonials
npm run dev                  # Start dev server on :4000
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev                  # Start Vite dev server on :5173
```

## Tech Stack

| Layer     | Technology                                         |
|-----------|-----------------------------------------------------|
| Frontend  | Vite, React 18, TypeScript, Tailwind CSS v3          |
| Data      | TanStack React Query                                 |
| Animation | Framer Motion                                         |
| Forms     | React Hook Form + Zod validation                      |
| Backend   | Node.js, Express, TypeScript                          |
| Database  | MongoDB via Mongoose                                  |
| Email     | Resend (booking notification + customer confirmation) |
| Backup    | Formspree (redundant booking submission channel)      |

## API Endpoints

| Method | Route                     | Description                     |
|--------|---------------------------|----------------------------------|
| GET    | /api/menu                 | List menu items (filter by `category`, `search`) |
| GET    | /api/menu/:slug           | Single menu item                |
| GET    | /api/categories           | All menu categories             |
| GET    | /api/testimonials         | Testimonials (filter by `featured`) |
| POST   | /api/bookings              | Submit a booking inquiry        |
| GET    | /api/bookings/:bookingRef | Look up a booking by reference  |
| GET    | /health                    | Server health check             |

## Brand Colors

| Name     | Hex       |
|----------|-----------|
| Charcoal | `#1F1710` |
| Cream    | `#FAF3E7` |
| Ember    | `#B8441F` |
| Gold     | `#C9972B` |
| Olive    | `#6B7A4F` |
