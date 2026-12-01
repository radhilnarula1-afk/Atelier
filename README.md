# Atelier

Personal wardrobe manager, clothing classifier, and weather-aware outfit planner.  
**Live site:** https://atelier-five-snowy.vercel.app/

---

## Screenshots

### 1. Home & Spatial Margin Canvas
Shows the main dashboard header (`Home`, `Calendar`, `Wardrobe`, `Recommend`, theme toggle, sign out) and the hero section (`hero.gif`) framed by `AtelierSpatialCanvas`.  
The left and right margins display interactive garment/accessory cards that link directly to Wardrobe and Recommend views.

![Home & Spatial Margin Canvas](docs/screenshots/01-home-hero.png)

### 2. Daily Weather & Style Engine
Fetches live temperature and sky conditions for any city via Open-Meteo (`geocoding-api.open-meteo.com` + `api.open-meteo.com`) and pairs them with a selected vibe.  
Includes three studio tabs (**Curated Look**, **Neural Engine**, **How It Works**), quick city/vibe presets, and a **WEAR TODAY** button that logs the outfit to your calendar.

![Daily Weather & Style Engine](docs/screenshots/02-neural-engine.png)

### 3. Wardrobe Archive & Garment Tagging
Upload a clothing photo via **Scan Garment** (`POST /inventory/upload`); `clothing_classifier.onnx` predicts `type`, `color`, `fit`, `print_category`, and `theme`.  
Images are uploaded to Cloudinary (`atelier_wardrobe/`) and metadata is saved per user in Firebase Firestore; clicking any item opens its details and fetches catalog pairings from `products.db`.

![Wardrobe Archive](docs/screenshots/03-wardrobe.png)

### 4. Style Calendar & Outfit Journal
Displays a monthly outfit calendar where each date can hold uploaded outfit photos or pieces picked from your wardrobe, along with location, mood, and notes.  
Clicking any date or **Log Outfit** opens the entry modal (`LogOutfitModal`), and `AtelierJournalSpatialCanvas` fills the side margins with quick-log cards.

![Style Calendar & Journal](docs/screenshots/04-calendar.png)

### 5. AI Outfit Builder (`Recommend`)
Filters your wardrobe by **All Items**, **Tops**, **Bottoms**, and **Outerwear** so you can pick one or more base pieces (`selected_item_ids`).  
Clicking **Create AI Outfit** calls `POST /recommend_daily` with your chosen city, vibe, and selected pieces to return a coordinated outfit with live weather context.

![AI Outfit Builder](docs/screenshots/05-recommend.png)

---

## Stack & Architecture

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Firebase Web Auth (Email/Password + Google Sign-In)
- **Backend:** FastAPI (Python 3.11+), Uvicorn, PyJWT, bcrypt
- **Vision Classifier:** `onnxruntime` (`backend/models/clothing_classifier.onnx`) with Groq Vision fallback
- **LLM & Catalog:** Groq API (`openai/gpt-oss-120b` / `openai/gpt-oss-20b` / `qwen/qwen3.8-27b`) + local SQLite catalog (`backend/dataset/products.db`)
- **Database & Media:** Firebase Firestore + Cloudinary (`CLOUDINARY_URL`)
- **Weather:** Open-Meteo Geocoding & Forecast APIs

---

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/radhilnarula1-afk/Atelier.git
cd Atelier
```

### 2. Backend setup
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
Add your Firebase Admin service account JSON as `firebase_key.json` (in the repo root or `backend/`), or set `FIREBASE_SERVICE_ACCOUNT_JSON` in `backend/.env`.

### 3. Frontend setup
```bash
cd ../frontend
npm install
```
Optional `frontend/.env.local` to point to a custom backend URL (defaults to `http://localhost:8000`):
```env
VITE_API_URL=http://localhost:8000
```

### 4. Run locally
**Backend (`http://localhost:8000`, docs at `/docs`):**
```bash
cd backend
..\.venv\Scripts\python.exe main.py
```

**Frontend (`http://localhost:8080`):**
```bash
cd frontend
npm run dev
```

---

## Project Structure

```text
Atelier/
├── backend/
│   ├── dataset/
│   │   └── products.db              # SQLite product catalog for item pairings
│   ├── models/
│   │   └── clothing_classifier.onnx # ONNX garment attribute classifier
│   ├── scripts/                     # Dataset & training scripts
│   ├── main.py                      # FastAPI app (auth, inventory, calendar, weather, recommendations)
│   ├── constants.py                 # Label classes
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── public/                      # Static assets (logo.png, hero.gif, curated-outfit.jpg, recommendation-flow.gif)
│   ├── src/
│   │   ├── components/              # AtelierLogo, AtelierSpatialCanvas, AtelierJournalSpatialCanvas, UI
│   │   ├── lib/                     # api.ts, firebase.ts
│   │   └── pages/                   # Index.tsx
│   └── package.json
├── docs/
│   └── screenshots/                 # README screenshots
└── README.md
```
