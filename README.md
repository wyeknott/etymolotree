# EtymoloTree

A web application for exploring the etymological history of words through an interactive node-based graph.

## Quick Start

### Backend (FastAPI)

```bash
cd backend
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The API runs at http://localhost:8000

### Frontend (React + React Flow)

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/word/{word}` | Fetch raw etymology data |
| `GET` | `/api/graph/{word}` | Fetch graph data for visualization |

## Project Structure

```
etymolotree/
├── backend/
│   ├── app/
│   │   ├── api/routes.py       # API endpoints
│   │   ├── scraper/           # Wiktionary scraper
│   │   └── models/            # Data models
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── components/        # React components
    │   ├── hooks/             # Custom hooks
    │   └── types/             # TypeScript types
    └── package.json
```

## Tech Stack

- **Frontend**: React, React Flow, TypeScript, Vite
- **Backend**: Python, FastAPI, BeautifulSoup
