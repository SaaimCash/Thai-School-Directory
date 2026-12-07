# Thai School Finder

A university web programming project for exploring a directory of schools in Thailand. The app combines a Vue frontend with a FastAPI backend and supports school search, location filters, school details, and an interactive map.

## Project structure

- `lab8-vue/` — Vue 3 frontend built with Vite
- `backend/` — FastAPI read-only API

## Requirements

- Node.js 22.18+ or 24.12+
- Python 3.10+

## Data requirement

The backend expects a SQLite database named `school_directory.db` in the repository root. The database and source data are not included in this repository; provide the course dataset locally before starting the API. Database files are excluded by `.gitignore`.

## Run locally

Start the API in one terminal:

```sh
cd backend
python -m venv .venv
```

Activate the virtual environment (`.venv\Scripts\Activate.ps1` in PowerShell, or `source .venv/bin/activate` on macOS/Linux), then install and run:

```sh
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload
```

Start the frontend in another terminal:

```sh
cd lab8-vue
npm ci
npm run dev
```

The frontend expects the API at `http://localhost:8000`. See the [frontend README](./lab8-vue/README.md) and [backend README](./backend/README.md) for additional details.

## Build and lint the frontend

From `lab8-vue/`:

```sh
npm run build
npm run lint
```
