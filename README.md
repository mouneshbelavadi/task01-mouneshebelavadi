# Luxury Travel AI Consultant

A full-stack Autonomous Luxury Travel Consultant AI System built with Next.js 14, FastAPI, and Groq API.

## Prerequisites

- Node.js 18+
- Python 3.10+
- [Groq API Key](https://console.groq.com) (Free tier, no credit card required)

## Setup Instructions

### 1. Backend Setup (FastAPI)

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Set up environment variables:
   Copy `.env.example` to `.env` and add your Groq API key:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   ALLOWED_ORIGINS=http://localhost:3000
   ```
5. Run the server:
   ```bash
   uvicorn main:app --reload
   ```

### 2. Frontend Setup (Next.js)

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Copy `.env.local.example` to `.env.local` (default is `NEXT_PUBLIC_API_URL=http://localhost:8000`).
4. Run the development server:
   ```bash
   npm run dev
   ```

## Using Docker Compose

If you prefer using Docker, create `Dockerfile`s in both `frontend` and `backend` directories, then run:

```bash
docker-compose up --build
```

## Deployment

- **Frontend**: Easily deployable on [Vercel](https://vercel.com).
- **Backend**: Deploy on platforms like [Railway](https://railway.app) or [Render](https://render.com). Ensure `GROQ_API_KEY` is set in the environment variables.
