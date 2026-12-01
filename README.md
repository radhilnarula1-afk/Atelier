# Atelier

AI-powered personal wardrobe manager and weather-aware outfit planner.  
**Live App:** https://atelier-five-snowy.vercel.app/

---

## Features

- **Automated Garment Tagging** — Upload photos of your clothes to detect category, color, fit, pattern, and style automatically.
- **Weather-Aware Daily Styling** — Pairs real-time local weather with your selected aesthetic to suggest a complete daily outfit.
- **Outfit Builder** — Filter your closet by category, lock in one or more base pieces, and generate coordinated looks around them.
- **Style Calendar & Journal** — Log daily outfits with location, mood, and styling notes on a monthly calendar.
- **Shoppable Pairings** — Discover complementary pieces and similar styles matched to any garment in your wardrobe.

---

## Screenshots

### 1. Home & Editorial Workspace
The home dashboard brings together your digital closet overview, daily weather styling, and quick navigation across your wardrobe, calendar, and outfit builder.

![Home & Editorial Workspace](docs/screenshots/01-home-hero.png)

### 2. Daily Weather & Style Engine
Live temperature and weather conditions for any city are paired with your chosen vibe to curate an outfit from your wardrobe. Switch between **Curated Look**, **Neural Engine**, and **How It Works**, or log the outfit directly to your calendar with **WEAR TODAY**.

![Daily Weather & Style Engine](docs/screenshots/02-neural-engine.png)

### 3. Wardrobe Archive
Your digitized closet displays every uploaded garment with its detected attributes and cloud-hosted imagery. Selecting any item opens its profile along with curated pairings and similar alternatives.

![Wardrobe Archive](docs/screenshots/03-wardrobe.png)

### 4. Style Calendar & Outfit Journal
A monthly outfit log lets you track what you wore on any date with photos, city weather, mood tags, and personal styling notes.

![Style Calendar & Outfit Journal](docs/screenshots/04-calendar.png)

### 5. AI Outfit Builder
Filter your wardrobe by category, select one or more anchor pieces, customize your city and vibe, and generate a cohesive outfit built around your selections.

![AI Outfit Builder](docs/screenshots/05-recommend.png)

---

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, shadcn/ui
- **Backend:** FastAPI (Python 3.11+)
- **AI & Vision:** ONNX Runtime, Groq API
- **Auth & Database:** Firebase Authentication, Cloud Firestore, SQLite
- **Media & Weather:** Cloudinary, Open-Meteo API

---

## Local Development

### Prerequisites
- Python 3.11+
- Node.js 18+
- Firebase service account credentials, Groq API key, and Cloudinary URL

### 1. Clone the repository
```bash
git clone https://github.com/radhilnarula1-afk/Atelier.git
cd Atelier
```

### 2. Backend
```bash
python -m venv .venv
.venv\Scripts\activate      # Windows
# source .venv/bin/activate # macOS / Linux

cd backend
pip install -r requirements.txt
```

Create `backend/.env`:
```env
GROQ_API_KEY=your_groq_api_key
JWT_SECRET=your_jwt_secret
CLOUDINARY_URL=cloudinary://api_key:api_secret@cloud_name
```
Place your Firebase Admin service account JSON at `firebase_key.json` (in the project root or `backend/`), or set `FIREBASE_SERVICE_ACCOUNT_JSON` in `backend/.env`.

Start the API server (`http://localhost:8000`):
```bash
..\.venv\Scripts\python.exe main.py
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
The app will be available at `http://localhost:8080`. Optionally create `frontend/.env.local` with `VITE_API_URL=http://localhost:8000` to override the API endpoint.

---

## Project Structure

```text
Atelier/
├── backend/
│   ├── dataset/         # Product catalog database
│   ├── models/          # Trained clothing classification model
│   ├── scripts/         # Data & training utilities
│   ├── main.py          # FastAPI application
│   ├── constants.py
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── public/          # Static media assets
│   ├── src/
│   │   ├── components/  # UI and layout components
│   │   ├── lib/         # API and Firebase clients
│   │   └── pages/       # Application views
│   └── package.json
├── docs/
│   └── screenshots/     # README screenshots
└── README.md
```
