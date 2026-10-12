#!/usr/bin/env bash
# ==============================================================================
# Interview IQ — Full Platform Launch Script (FastAPI Backend + Vite Frontend)
# ==============================================================================

set -e

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_ROOT"

echo "=========================================================="
echo " Starting Interview IQ Platform (AI/ML Full-Stack)"
echo "=========================================================="

# 1. Start Python FastAPI Backend (Port 8001)
if [ -d "$PROJECT_ROOT/backend/venv" ]; then
    echo ">> Launching FastAPI Uvicorn Server on http://127.0.0.1:8001 ..."
    PYTHONPATH="$PROJECT_ROOT" "$PROJECT_ROOT/backend/venv/bin/uvicorn" backend.app.main:app --host 127.0.0.1 --port 8001 &
    BACKEND_PID=$!
else
    echo ">> Error: backend virtual environment not found. Run ./backend/venv/bin/pip install -r backend/requirements.txt"
    exit 1
fi

# 2. Start Vite Frontend (Port 5173)
echo ">> Launching Vite React Frontend on http://localhost:5173 ..."
npm run dev &
FRONTEND_PID=$!

echo ""
echo "Interview IQ is now running:"
echo "  Frontend Application: http://localhost:5173/"
echo "  FastAPI REST API:     http://127.0.0.1:8001/"
echo "  Interactive API Docs: http://127.0.0.1:8001/docs"
echo "  API Health Check:     http://127.0.0.1:8001/health"
echo ""
echo "Press CTRL+C to terminate both servers."

trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null || true; exit" INT TERM
wait
