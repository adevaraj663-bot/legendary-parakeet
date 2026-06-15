# Daily Mind-Dump

A simple journaling chat app with a React/Vite frontend and a Flask backend.

## Run locally

### Backend
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
PORT=5005 python app.py

### Frontend
cd frontend
npm install
npm run dev

## Deployment notes
- Frontend: deploy on Vercel
- Backend: deploy on Render or Railway
- Set the backend URL in the frontend app to your deployed backend URL
