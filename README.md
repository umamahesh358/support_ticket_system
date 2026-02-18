# AI-Powered Support Ticket System

A high-performance, full-stack support ticket management system featuring AI-powered auto-classification and real-time dashboard analytics.

---

## 🚀 Quick Start

### 1. Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

### 2. Environment Setup
Create a `.env` file in the root directory and add your OpenAI API key:
```env
OPENAI_API_KEY=sk-your-real-key-here
```

### 3. Launch
Run the following command in your terminal:
```powershell
docker-compose up --build
```
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8000/api/

---

## 🛠️ Tech Stack

- **Backend:** Django 4.2 + Django REST Framework (DRF)
- **Frontend:** React 18 + Vite
- **Database:** PostgreSQL 15
- **Containerization:** Docker + Docker Compose
- **AI Engine:** OpenAI API (GPT-3.5-Turbo / GPT-4o-mini)

---

## 📐 Design Decisions

### 1. Database & Performance (O(1) Stats)
The `/api/tickets/stats/` endpoint is designed for maximum efficiency. Instead of iterating through records in Python, it utilizes Django's QuerySet API with **`annotate()`** and **`Count()`**. 
- **Advantage:** Aggregation happens solely at the database level.
- **Complexity:** O(1) from the application perspective, ensuring consistent performance regardless of ticket volume, as requested in the assessment.

### 2. Snappy Frontend UX
The React frontend is built for responsiveness and transparency:
- **AI Auto-fill:** While the LLM classifies the ticket on the fly (triggered by `onBlur` of the description), the UI provides a clear **loading state** and feedback.
- **Strict Overrides:** AI suggestions are treated as defaults; users retain full control to override category or priority manually before submission.
- **Optimistic Behavior:** The dashboard updates counts immediately upon creation to maintain an interactive feel.

### 3. Robust Containerization
The project is orchestrated via `docker-compose.yml` with separate services for the database, backend, and frontend.
- **`depends_on`:** The backend service is configured to wait for the database container, ensuring no startup race conditions.
- **Persistency:** Uses Docker volumes to ensure PostgreSQL data persists even when containers are stopped.

### 4. LLM Strategy
We chose **OpenAI** for the classification engine specifically due to its high reliability in outputting **valid JSON strictly following the schema**. 
- **System Prompting:** The utility is configured with strict system instructions to ensure classification choices map exactly to the allowed `billing`, `technical`, `account`, and `general` categories.

---

## 📋 Features

- **AI Auto-tagging:** Automatically suggests category and priority based on natural language descriptions.
- **Dynamic Dashboard:** Real-time statistics across all ticket categories.
- **Luxury Brutalist UI:** A high-contrast monochromatic design system using 'Clash Display' and 'Satoshi' typography.
- **Filtered Search:** Client-side filtering by category, priority, and status for instant management.

---

## 📄 License
MIT
