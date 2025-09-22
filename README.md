# Syntax Analyzer

An NLP-powered web app that analyzes sentences to produce POS tags, dependency edges, and an interactive constituency tree.

## Stack
- Backend: Python, Flask, spaCy, benepar
- Frontend: React (Vite), react-d3-tree
- Database: Postgres (optional for MVP)
- Deployment: Docker + docker-compose

## Quick Start (Docker)

```bash
cd infra
docker compose up --build
```

- API: http://localhost:5001
- Web: http://localhost:5173

## Local Development

Backend
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python -m spacy download en_core_web_sm
python -c "import benepar; benepar.download('benepar_en3')"
export FLASK_APP=app/main.py
flask run --host 0.0.0.0 --port 5001
```

Frontend
```bash
cd frontend
npm install
npm run dev
```

Set `VITE_API_BASE=http://localhost:5001` for the frontend if serving separately.

## API

POST `/api/analyze`
```json
{ "sentence": "The quick brown fox jumps over the lazy dog." }
```

Response excerpt
```json
{
  "tokens": [ { "i": 0, "text": "The", "pos": "DET" } ],
  "dependencies": [ { "source": 4, "target": 2, "label": "nsubj" } ],
  "constituency": { "name": "S", "children": [] },
  "spansToTokens": { "0:3": [0] }
}
```

## Notes
- benepar model `benepar_en3` is downloaded at build/startup. For production, bake it into the image as in the Dockerfile.
- Grammar correction is a stub at `/api/grammar` and can be wired to a T5-based GEC model or external API later.
- Optional Postgres is included; persistence is not required for the MVP.
