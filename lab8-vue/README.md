# Thai School Finder

Thai School Finder is a university coursework project built as part of a web programming class. It provides a searchable directory of Thai schools, with location filters, school details, and an interactive map.

The frontend is built with Vue 3 and Vite, and communicates with a FastAPI backend.

## Requirements

- Node.js (see the `engines` field in `package.json`)
- Python 3 for the backend

## Run the application

Install the frontend dependencies and start the development server:

```sh
npm install
npm run dev
```

The frontend expects the API at `http://localhost:8000`. Start the backend separately; see [`../backend/README.md`](../backend/README.md) for setup instructions.

## Build and lint

```sh
npm run build
npm run lint
```
