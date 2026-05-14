# Business Listings App

An Airbnb-style business listing application built with React (frontend) and Python FastAPI (backend).

## Features (V1)

- ✅ View all business listings as cards on the homepage
- ✅ Individual listing detail pages
- ✅ Local SQLite database
- ✅ Airbnb-style UI design
- ✅ Responsive design

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Python FastAPI
- **Database**: SQLite

## Setup Instructions

### Backend Setup

1. `cd backend`
2. `python3 -m venv venv` and activate it.
3. `pip install -r requirements.txt`
4. `python seed_data.py`
5. `uvicorn app.main:app --reload`

The API will be available at `http://localhost:8000`.

### Frontend Setup

1. `cd frontend`
2. `npm install`
3. `npm run dev`

The frontend will be available at `http://localhost:5173`.

## API Endpoints

- `GET /api/listings` - Get all listings
- `GET /api/listings/{id}` - Get a single listing by ID
- `POST /api/listings` - Create a new listing

## Screenshot

Screenshot pending — add `docs/screenshot.png` showing the homepage card grid after running `python seed_data.py`.
