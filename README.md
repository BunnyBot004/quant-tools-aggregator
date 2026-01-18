# Quantify

Unified application aggregator platform for quantitative analytics software.

## Project Structure

```
quantify/
├── quantify-backend/      # Spring Boot API Gateway
└── quantify-frontend/     # React frontend shell
```

## Architecture

Quantify serves as a unified authentication and navigation shell for multiple analytics applications:

- **Frontend**: React + TypeScript + Material-UI (deployed on Cloudflare Pages)
- **Backend**: Spring Boot API Gateway (deployed on Render)
- **Authentication**: Supabase (shared across all apps)
- **Apps**: Quanto, and more to come

## Local Development

### Backend (Spring Boot Gateway)

```bash
cd quantify-backend
./mvnw spring-boot:run
```

Runs on: `http://localhost:8080`

### Frontend (React)

```bash
cd quantify-frontend
npm install
npm run dev
```

Runs on: `http://localhost:5173`

## Deployment

### Backend: Render

The backend is deployed automatically from the `main` branch via `render.yaml`.

### Frontend: Cloudflare Pages

The frontend is deployed automatically from the `main` branch.
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `quantify-frontend`

## Environment Variables

### Backend (Render)

Set in Render dashboard:
- `SPRING_PROFILES_ACTIVE=prod`
- `QUANTO_BACKEND_URL=https://quanto-backend.onrender.com`

### Frontend (Cloudflare Pages)

Set in Cloudflare Pages:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## Tech Stack

- **Backend**: Spring Boot 3.4.1, Java 21
- **Frontend**: React 19, TypeScript, Vite, Material-UI v7
- **Auth**: Supabase
- **Deployment**: Cloudflare Pages, Render
