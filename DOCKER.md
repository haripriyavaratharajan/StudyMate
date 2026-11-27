# Study Mate — Docker Deployment & Operations Guide

This guide details how to build, run, test, and manage the full Study Mate application stack using Docker and Docker Compose.

---

## 1. Architecture Overview

The containerized stack consists of three coordinated services:

| Container Service | Role | Internal Port | Host Port |
| :--- | :--- | :--- | :--- |
| **`studymate-frontend`** | React + Vite built bundle served via Nginx with API reverse proxy | `80` | `http://localhost:5173` |
| **`studymate-backend`** | Node.js + Express 5 API & Agent service | `5000` | `http://localhost:5000` |
| **`studymate-mongodb`** | MongoDB 7.0 database engine with persistent volume | `27017` | `27017` |
| **Host Ollama Engine** | Local Ollama daemon running on host laptop with `llama3.1` & `nomic-embed-text` | `11434` | Bridge via `host.docker.internal:11434` |

---

## 2. Prerequisites

1. **Docker Desktop** installed and running on your machine.
2. **Ollama** installed on your host with the models:
   ```bash
   ollama list
   # Verify you see llama3.1 and nomic-embed-text
   ```

---

## 3. Operations Commands

### A. Build the Containers
Build both frontend and backend Docker images:
```bash
docker compose build
```

### B. Start the Full Application Stack
Run the containers in detached (background) mode:
```bash
docker compose up -d
```

### C. Verify Running Containers
Check the status of all three services:
```bash
docker compose ps
```

You should see:
- `studymate-mongodb` (Up - healthy)
- `studymate-backend` (Up - running on port 5000)
- `studymate-frontend` (Up - running on port 5173)

### D. View Live Logs
View unified real-time logs from all containers:
```bash
docker compose logs -f
```

To view logs for a specific service:
```bash
docker compose logs -f server
docker compose logs -f client
docker compose logs -f mongodb
```

### E. Stop the Stack
To gracefully stop all containers while preserving database volume data:
```bash
docker compose down
```

To stop and remove database volumes (fresh reset):
```bash
docker compose down -v
```

---

## 4. Accessing Study Mate Locally

Once running, access the services in your browser:
- **Web Application (Student Portal & Landing)**: [`http://localhost:5173`](http://localhost:5173)
- **AI Study Tutor Studio**: [`http://localhost:5173/tutor`](http://localhost:5173/tutor)
- **Student Dashboard**: [`http://localhost:5173/dashboard`](http://localhost:5173/dashboard)
- **Backend Health Check & Diagnostics**: [`http://localhost:5000/api/health`](http://localhost:5000/api/health)
