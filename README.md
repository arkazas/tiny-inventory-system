# Tiny Inventory System

An application for managing stores and products with a React frontend and Express backend.

## Project Structure

```
home-task/
├── backend/          # Express.js API server
│   ├── src/          # Source code
│   ├── scripts/      # Database seeding scripts
│   └── package.json  # Backend dependencies
├── frontend/         # React application
│   ├── src/          # Source code
│   └── package.json  # Frontend dependencies
└── data/             # SQLite database (Docker); created & seeded automatically if missing
```

## Run instructions

**Recommended — run via `start.sh`:**

```bash
sh start.sh
```

This script checks Docker is running, builds and starts backend and frontend with Docker Compose, waits for both services to be ready, then prints access URLs. After it finishes:

- **Frontend:** http://localhost:5173  
- **Backend API:** http://localhost:3001/api  
- **API docs (Swagger UI):** http://localhost:3001/api-docs  

Use `docker compose down` (or `docker-compose down`) to stop, and `docker compose logs -f` to view logs.

---

**Alternative — Option 1: Docker Compose**

Run the stack manually with Docker Compose:

1. Ensure Docker and Docker Compose are installed.

2. Build and start all services:
```bash
docker-compose up --build
```

This will:
- Build backend and frontend with Node 20
- Run `npm install` inside each container at startup; dependencies are written to `./backend/node_modules` and `./frontend/node_modules` (bind-mounted), so your IDE can use them for IntelliSense, go-to-definition, etc.
- Seed the database automatically if `./data/database.sqlite3` does not exist (e.g. first run or after deleting the DB)
- Create a shared network for communication

3. Access the application:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001/api
- **API docs (Swagger UI):** http://localhost:3001/api-docs

4. To stop all services:
```bash
docker-compose down
```

5. To view logs:
```bash
docker-compose logs -f
```

### Option 2: Local Development

#### Prerequisites

- Node.js >= 20
- npm

#### Installation

1. Install all dependencies (root, backend, and frontend):
```bash
npm run install:all
```

Or install manually:
```bash
npm install
cd backend && npm install
cd ../frontend && npm install
```

2. Seed the database:
```bash
npm run seed
```

#### Running the Application

##### Run both backend and frontend together:
```bash
npm run dev
```

##### Run separately:

Backend (runs on http://localhost:3001):
```bash
npm run dev:backend
```

Frontend (runs on http://localhost:5173):
```bash
npm run dev:frontend
```

## Features

### Functionality - **API docs (Swagger UI):** http://localhost:3001/api-docs  

- **Stores CRUD**: Create, read, update, and delete stores
- **Products CRUD**: Create, read, update, and delete products (nested under stores)
- **Store Analytics**: Get analytics including total products, inventory value, and low-stock items
- **Product Filtering**: Filter products by category, price range, with pagination and sorting
- **Validation**: Zod schemas for request validation

## Technology Stack

### Backend
- Express.js
- Sequelize ORM
- SQLite
- TypeScript
- Zod (validation)

### Frontend
- React
- React Router
- TypeScript
- Vite
- Axios
- React Hook Form
- Zod (validation)

---

## Decisions & trade-offs

- **SQLite + `./data` Chosen for simplicity and portability, no multi-instance scaling; fine for local/dev and small deployments. But for the production ready env will be better to use Postgres or smtng similar
- **Soft deletes:** Stores and products use `deletedAt` instead of hard deletes and it's keeps history and referential safety; counts and analytics ignore soft-deleted rows.
- **Breadcrumbs** Simple breadcrumbs on the UI for better navigation experiance
- **node.js + express:** Stable solution for small and midsize project, if project have potential for growing or performance stuff - better to take a look for something with fastify

---

## Testing approach

- **Manual:** UI flows (stores CRUD, products CRUD, filters, analytics, breadcrumbs) and API via browser or `curl`/Postman.
- **Backend:** No automated tests yet. Logical next step: unit tests for services (e.g. `storeService`, `productService`) and integration tests for key routes (e.g. `GET /api/stores`, `GET /api/stores/:id/products`).
- **Frontend:** No automated tests yet. Would add React Testing Library (and possibly MSW) for critical pages (e.g. store list, product list with filters) and form validation.

---

## If I had more time

- Add **backend + frontend test suites** (Jest/Vitest, Supertest, RTL) and basic CI (e.g. GitHub Actions) to run them.
- Introduce **e2e tests** (e.g. Playwright) for main user journeys: create store → add products → view analytics, filter products, etc.
- **Harden production readiness:** env-based config, rate limiting, structured logging, health check endpoint, and optional migration from SQLite to Postgres for multi-instance deployments.
- **Authentication & Authorization (RBAC)** to protects business data and enable real-world workflows, allow permission-based operations based on the roles (admin, manager, etc)
- Provide more internal types (provide stability) and common types for the communication contracts between FE and BE 
