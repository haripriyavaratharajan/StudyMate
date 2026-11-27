# Study Mate 🎓
### Premium AI-Powered Personal Study Agent for College Students

Study Mate is an intelligent, autonomous academic companion designed for university students across **all academic disciplines** (Computer Science, Electronics, Electrical, Mechanical, Civil, AI & Data Science, Business & Management, Sciences & Humanities).

Powered by private, local AI models (**Ollama `llama3.1`** and **`nomic-embed-text`**) and **MongoDB**, Study Mate runs directly on your personal computer with zero cloud subscription fees and 100% on-device privacy.

---

## 🌟 Core Features

- **Adaptive AI Study Tutor**: Socratic dialog with selectable difficulty (*Simple*, *Standard*, *In-Depth*) and grounding in your uploaded course materials.
- **Smart Notes & Document Intelligence (RAG)**: Multi-format parsing for **PDF, DOCX, PPTX, and TXT** with semantic vector chunking and exact page citations.
- **Personalized Teaching Mode**: Unit-by-unit progressive curriculum that explains concepts with analogies, pauses for comprehension checks, and evaluates your answers before advancing.
- **University Exam Blueprint & Quiz Engine**: Practice 1-mark, 2-mark, 5-mark, 8-mark, and 16-mark university format exams with auto-evaluation and weak-topic diagnosis.
- **Active Recall & Spaced Repetition**: Interactive 3D flip card decks with confidence-based revision scheduling.
- **Realistic Study Planner**: AI-calculated daily study quotas based on your exam deadlines, subject priorities, and available hours.
- **Learning Intelligence & Analytics**: Interactive Recharts visualizations tracking study hours, syllabus mastery, and diagnosed weak topics.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite 8, Tailwind CSS v4, Lucide React, Recharts, React Router v7
- **Backend**: Node.js, Express 5, Mongoose 9, Multer, JWT, BcryptJS, PDF-Parse, Mammoth
- **Database**: MongoDB (Local or Containerized)
- **Local AI Engine**: Ollama (`llama3.1` 8B parameter model & `nomic-embed-text`)
- **DevOps**: Multi-container Docker & Docker Compose with Nginx reverse proxy

---

## 🚀 Quick Start (Local Development)

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v20+)
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally on port 27017
- [Ollama](https://ollama.com/) installed with the models:
  ```bash
  ollama run llama3.1
  ollama pull nomic-embed-text
  ```

### 2. Backend Setup
```bash
cd server
npm install
npm start
```
*Backend runs on http://localhost:5000*

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```
*Frontend runs on http://localhost:5173*

---

## 🐳 Docker Container Deployment

Run the complete multi-container stack (React + Nginx, Express API, MongoDB, and Host Ollama Bridge):

```bash
# Build and start all services in background
docker compose up -d --build

# Inspect live container logs
docker compose logs -f

# Stop containers
docker compose down
```

For detailed container operations, refer to [DOCKER.md](DOCKER.md).

---

## 📄 License
This project is licensed under the MIT License.
