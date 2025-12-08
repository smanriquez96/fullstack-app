# Fullstack App Template

## Directory Structure

```
fullstack-app/
├── frontend/
│   ├── react-app/          # Next.js 16 + React 19 + TypeScript
│   │   ├── app/            # Next.js App Router
│   │   ├── public/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── next.config.ts
│   └── vue-app/            # Vue 3 + TypeScript + Vite
│       ├── src/
│       ├── public/
│       ├── package.json
│       ├── tsconfig.json
│       └── vite.config.ts
├── backend/
│   ├── fastapi-app/        # FastAPI + Python 3.12
│   │   ├── app.py
│   │   ├── routers/
│   │   ├── tests/
│   │   ├── pyproject.toml
│   │   ├── Dockerfile
│   │   └── uv.lock
│   └── express-app/        # Express + Node.js + TypeScript
│       ├── src/
│       │   ├── index.ts
│       │   ├── routes/
│       │   ├── controllers/
│       │   ├── middleware/
│       │   └── lib/
│       ├── package.json
│       ├── tsconfig.json
│       └── Dockerfile
├── docker-compose.yml      # Multi-service Docker setup
└── README.md
```

## Tech Stack Combinations

### Option 1: Next.js + FastAPI
- Frontend: Next.js 16 + React 19 + TypeScript
- Backend: Python FastAPI + Pydantic
- Perfect for: Data-heavy apps, ML integration, SEO-friendly apps

### Option 2: Next.js + Express
- Frontend: Next.js 16 + React 19 + TypeScript
- Backend: Node.js + Express + TypeScript
- Perfect for: Real-time apps, full TypeScript stack, SSR/SSG

### Option 3: Vue 3 + FastAPI
- Frontend: Vue 3 + TypeScript + Vite
- Backend: Python FastAPI + Pydantic
- Perfect for: Progressive web apps, ML integration, rapid prototyping

### Option 4: Vue 3 + Express
- Frontend: Vue 3 + TypeScript + Vite
- Backend: Node.js + Express + TypeScript
- Perfect for: Full JavaScript stack, rapid development, SPA apps

## Quick Start

### 1. Clone and Setup
```bash
git clone <your-repo>
cd fullstack-app
```

### 2. Choose Your Stack

#### Frontend (Next.js/React)
```bash
cd frontend/react-app
npm install
npm run dev  # Runs on http://localhost:3000
```

#### Frontend (Vue)
```bash
cd frontend/vue-app
npm install
npm run dev  # Runs on http://localhost:5173
```

#### Backend (FastAPI)
```bash
cd backend/fastapi-app

# With uv (recommended - much faster):
uv sync  # Install dependencies from pyproject.toml
uv run uvicorn app:app --reload  # Runs on http://localhost:8000

# Or traditional method with pip (requires Python 3.12):
python3.12 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install fastapi uvicorn[standard] pydantic python-dotenv
uvicorn app:app --reload
```

#### Backend (Express)
```bash
cd backend/express-app
npm install
npm run dev  # Runs on http://localhost:3001
```

## Common Features Included

### Frontend (Next.js)
- ✅ Next.js 16 with App Router
- ✅ React 19 + TypeScript
- ✅ Tailwind CSS 4
- ✅ Environment variables support (NEXT_PUBLIC_*)
- ✅ Server-side rendering (SSR) ready
- ✅ Static site generation (SSG) ready
- ✅ API routes support

### Frontend (Vue)
- ✅ Vue 3 + TypeScript
- ✅ Vite for fast development
- ✅ Vue Router for navigation
- ✅ Pinia for state management
- ✅ Environment variables support (VITE_*)
- ✅ Hot module replacement (HMR)

### Backend (Both FastAPI & Express)
- ✅ CORS middleware
- ✅ Environment variables
- ✅ API versioning
- ✅ Error handling
- ✅ Request validation
- ✅ Authentication ready (JWT)
- ✅ Database integration ready
- ✅ Health check endpoint

## API Endpoints (Standard across both backends)

- `GET /` - Health check
- `GET /api/v1/items` - Get all items
- `GET /api/v1/items/{id}` - Get item by ID
- `POST /api/v1/items` - Create item
- `PUT /api/v1/items/{id}` - Update item
- `DELETE /api/v1/items/{id}` - Delete item

## Environment Variables

### Frontend - Next.js (react-app/.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000  # or http://localhost:3001 for Express
```

### Frontend - Vue (vue-app/.env)
```env
VITE_API_URL=http://localhost:8000  # or http://localhost:3001 for Express
```

### Backend - FastAPI (fastapi-app/.env)
```env
DATABASE_URL=postgresql://user:password@localhost:5432/appdb
SECRET_KEY=your-secret-key-here
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

### Backend - Express (express-app/.env)
```env
PORT=3001
DATABASE_URL=postgresql://user:password@localhost:5432/appdb
SECRET_KEY=your-secret-key-here
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
NODE_ENV=development
```

## Docker Support

This project includes a complete Docker Compose setup with all services configured.

### Services Included

- **react-frontend** (Next.js) - Port 3000
- **vue-frontend** (Vue 3) - Port 5173
- **fastapi-backend** - Port 8000
- **express-backend** - Port 3001
- **postgres** - Port 5432
- **redis** - Port 6379 (optional, for caching)

### Quick Start with Docker

```bash
# Start all services
docker-compose up

# Start in detached mode
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Stop and remove volumes (clean slate)
docker-compose down -v
```

### Docker Features

- ✅ Hot reload for development
- ✅ Health checks for all services
- ✅ Automatic service restart on failure
- ✅ Isolated network for service communication
- ✅ Persistent volumes for databases
- ✅ Environment variables configured
- ✅ Service dependencies with health check conditions

### Access Services

Once running, access the services at:
- Next.js Frontend: http://localhost:3000
- Vue Frontend: http://localhost:5173
- FastAPI Backend: http://localhost:8000
- Express Backend: http://localhost:3001
- PostgreSQL: localhost:5432
- Redis: localhost:6379

## Next Steps

1. Choose your frontend (React or Vue)
2. Choose your backend (FastAPI or Express)
3. Set up environment variables
4. Configure database (PostgreSQL, MongoDB, etc.)
5. Implement authentication
6. Add your business logic

## Port Reference

| Service | Port | Description |
|---------|------|-------------|
| Next.js Frontend | 3000 | React/Next.js application |
| Vue Frontend | 5173 | Vue 3 application |
| FastAPI Backend | 8000 | Python API server |
| Express Backend | 3001 | Node.js API server |
| PostgreSQL | 5432 | Database |
| Redis | 6379 | Cache/Session store |

## Development Tips

- Use the same port conventions for easy switching between stacks
- Keep API contracts consistent across backends (FastAPI & Express)
- Share TypeScript types between frontend and backend when using Express
- Use Docker Compose for local development and production deployment
- Implement proper error boundaries in React/Next.js
- Add logging and monitoring (Pino for Express, built-in for FastAPI)
- Use environment variables for configuration (never commit secrets)
- Leverage Next.js App Router for optimal performance
- Use Vite's HMR for fast Vue development
- Set up database migrations for both backends

## Project Status

✅ All services configured and ready
✅ Docker Compose setup complete
✅ Health checks implemented
✅ CORS configured for all frontends
✅ Database connections ready
✅ Development environment optimized