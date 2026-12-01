# Atelier — Wardrobe Intelligence

AI-powered personal wardrobe manager, garment classifier, and weather-aware outfit stylist.  
Upload photos of your clothes, automatically tag their category, color, fit, and aesthetic with computer vision, and let the neural styling engine curate daily outfits tailored to your local weather and mood.

---

## Screenshots

### 1. Home & Spatial Editorial Canvas
The digital closet workspace pairs an interactive styling preview with floating garment and accessory specimens in the margins (`AtelierSpatialCanvas`) and quick access to your wardrobe archive.

![Home & Spatial Editorial Canvas](docs/screenshots/01-home-hero.png)

### 2. Neural Styling Engine (Vibe & Weather)
Real-time atmospheric telemetry (`Open-Meteo`) meets your wardrobe archive. Switch between **Curated Look**, **Neural Engine** (live matrix visualization), and **How It Works**, or simulate cities and vibes in one click.

![Neural Styling Engine](docs/screenshots/02-neural-engine.png)

### 3. Wardrobe Archive & AI Garment Tagging
Upload any garment photo (`Scan Garment`) to classify its **type, color, fit, print, and theme**, persist the image on **Cloudinary CDN**, and click any piece to get AI-curated shopping pairings and similar alternatives.

![Wardrobe Archive](docs/screenshots/03-wardrobe.png)

### 4. Style Calendar & Journal
Track daily outfits on an interactive monthly calendar with weather context, mood tags, and stylist notes, framed by the ambient `AtelierJournalSpatialCanvas`.

![Style Calendar & Journal](docs/screenshots/04-calendar.png)

### 5. AI Outfit Builder (`Recommend`)
Filter your closet by category (`Tops`, `Bottoms`, `Outerwear`), select one or more base pieces, tune city and vibe options, and generate a coordinated ensemble.

![AI Outfit Builder](docs/screenshots/05-recommend.png)

---

## Core Capabilities & Architecture

### Pipeline & Features
- **Garment Vision Classifier** — Local ONNX model (`models/clothing_classifier.onnx`) predicts `type`, `color`, `fit`, `print_category`, and `theme` with automatic Groq Vision fallback.
- **Pairings & Similar Items** — Matches wardrobe pieces against a local SQLite product catalog (`backend/dataset/products.db`) and ranks top pairings using Groq LLMs (`openai/gpt-oss-120b` / `openai/gpt-oss-20b` / `qwen/qwen3.8-27b`) with deterministic fallback.
- **Weather-Aware Daily Styling** — Fetches live local temperature and sky conditions to recommend weather-appropriate outfits and log them directly to your calendar (`WEAR TODAY`).
- **Cloud Persistence** — Stores user accounts, wardrobe items, and calendar logs in **Firebase Firestore** (with **Firebase Auth** / Google Sign-In) and hosts uploaded garment photos on **Cloudinary**.

### Architecture
- **Backend:** FastAPI (Python 3.11+)
- **Frontend:** React + Vite + TypeScript + Tailwind CSS + shadcn/ui
- **Vision & AI Layer:** ONNX Runtime + Groq API
- **Database & Auth:** Firebase Admin / Firestore + SQLite (`products.db`)
- **Media CDN:** Cloudinary

---

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/radhilnarula1-afk/Atelier.git
cd Atelier
```

### 2. Set up the backend
```bash
python -m venv .venv
.venv\Scripts\activate      # Windows
# source .venv/bin/activate # macOS / Linux

cd backend
pip install -r requirements.txt
```

Create a `.env` file inside `backend/` with your credentials:
```env
GROQ_API_KEY=your_groq_api_key
JWT_SECRET=your_jwt_secret
CLOUDINARY_URL=cloudinary://api_key:api_secret@cloud_name
```
Place your Firebase Admin service account JSON at `firebase_key.json` (in the project root or `backend/`), or configure `FIREBASE_SERVICE_ACCOUNT_JSON` in `backend/.env`.

### 3. Set up the frontend
```bash
cd ../frontend
npm install
```
*(Optional)* Create `frontend/.env.local` if you want to override the backend URL or Firebase web config:
```env
VITE_API_URL=http://localhost:8000
```

### 4. Run both servers

**Terminal 1 — Backend:**
```bash
cd backend
..\.venv\Scripts\python.exe main.py
```
Backend runs at `http://localhost:8000` (API docs at `http://localhost:8000/docs`).

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```
Frontend runs at `http://localhost:8080`.

### 5. Test it
1. Open `http://localhost:8080` and sign in (or create an account).
2. Go to **Wardrobe → Scan Garment** and upload a clothing photo to verify ONNX classification and Cloudinary upload.
3. Open **Home → Neural Styling Engine** or **Recommend** to generate a weather-aware outfit from your closet.

---

## Project Structure

```text
Atelier/
├── backend/
│   ├── dataset/
│   │   └── products.db              # SQLite catalog for pairings & similar items
│   ├── models/                      # Local ONNX clothing classification model
│   ├── scripts/                     # Training & scraping utilities
│   ├── main.py                      # FastAPI server (auth, inventory, calendar, AI routes)
│   ├── constants.py                 # Label classes & shared constants
│   ├── requirements.txt             # Python dependencies
│   └── Dockerfile
├── frontend/
│   ├── public/                      # Static assets (logo, hero.gif, curated-outfit.jpg, recommendation-flow.gif)
│   ├── src/
│   │   ├── components/              # AtelierLogo, AtelierSpatialCanvas, AtelierJournalSpatialCanvas, UI
│   │   ├── lib/                     # API client (api.ts) & Firebase client (firebase.ts)
│   │   └── pages/                   # Main application views (Index.tsx)
│   └── package.json
├── docs/
│   └── screenshots/                 # README screenshots
└── README.md
```
