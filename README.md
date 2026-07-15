# Scanlight — AI Resume Scanner

A fullstack resume scanner: upload a resume (PDF/DOCX/TXT), optionally paste a job
description, and get a match score, matched/missing keywords, and ATS formatting
feedback — all scored locally with a keyword/heuristics engine (no OpenAI key needed).

**Stack:** React + Vite + Tailwind (frontend) · Node.js + Express + MongoDB (backend)

## Project structure

```
resume-scanner/
├── backend/            Express API, resume parsing, scoring engine
│   ├── config/db.js
│   ├── data/skillsDictionary.js
│   ├── middleware/upload.js
│   ├── models/Scan.js
│   ├── routes/scan.js
│   ├── utils/textExtractor.js
│   ├── utils/scorer.js
│   └── server.js
└── frontend/           React UI
    └── src/
        ├── components/
        ├── App.jsx
        └── api.js
```

## 1. Backend setup

```bash
cd backend
cp .env.example .env      # edit MONGODB_URI if needed
npm install
npm run dev               # starts on http://localhost:5000
```

MongoDB is optional for the scan feature itself — if it isn't running, scans still
work, they just won't be saved to history. To run MongoDB locally quickly:

```bash
docker run -d -p 27017:27017 --name resume-mongo mongo:7
```

## 2. Frontend setup

```bash
cd frontend
npm install
npm run dev                # starts on http://localhost:5173
```

The Vite dev server proxies `/api/*` requests to `http://localhost:5000`, so just
open http://localhost:5173.

## How scoring works (`backend/utils/scorer.js`)

- **Skills match** — extracts meaningful keywords from the job description (using a
  built-in tech/soft-skill dictionary in `data/skillsDictionary.js` plus frequency
  analysis of the JD text) and checks how many appear in the resume.
- **Experience signal** — looks for years-of-experience mentions, quantified
  achievements (%, $, x), and strong action verbs.
- **Education** — checks for degree/field-of-study keywords.
- **ATS formatting** — flags missing contact info, missing section headers, no
  bullet points, and resume length outside the 150–1200 word sweet spot.

These are weighted into an overall score out of 100. If no job description is
given, the tool instead reports general resume health.

## Extending it

- Swap the keyword engine for an LLM call (e.g. Anthropic or OpenAI API) inside
  `analyzeResume()` for richer, context-aware feedback — the response shape the
  frontend expects is already documented in `ResultsPanel.jsx`.
- Add authentication + per-user scan history (the `Scan` model and `/api/history`
  route are already in place as a starting point).
- Support batch scanning of multiple resumes against one job description.

## Notes

- Uploaded files are parsed in-memory and deleted from disk immediately after
  text extraction — nothing is stored except the scan result metadata.
- Max upload size is 5MB; supported formats are PDF, DOC, DOCX, TXT.
"# resume-scanner" 
