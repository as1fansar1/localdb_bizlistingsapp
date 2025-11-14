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

## Project Structure

```
nov14_bizlistingsapp/
├── backend/
│   ├── app/
│   │   ├── main.py          # FastAPI application
│   │   ├── models.py        # SQLAlchemy models
│   │   ├── schemas.py       # Pydantic schemas
│   │   ├── database.py      # Database setup
│   │   └── routers/
│   │       └── listings.py  # Listing endpoints
│   ├── requirements.txt     # Python dependencies
│   ├── seed_data.py         # Seed script for sample data
│   └── database.db          # SQLite database (created on first run)
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── App.jsx          # Main app component
│   │   └── main.jsx         # Entry point
│   └── package.json         # Node dependencies
└── README.md
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (if not already created):
```bash
python3 -m venv venv
```

3. Activate the virtual environment:
```bash
# On macOS/Linux:
source venv/bin/activate

# On Windows:
venv\Scripts\activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Seed the database with sample data:
```bash
python seed_data.py
```

6. Start the backend server:
```bash
# Make sure you're in the backend directory and venv is activated, then:
uvicorn app.main:app --reload

# Or use the provided script (macOS/Linux):
./start.sh

# Or on Windows:
start.bat
```

**Important**: Always make sure you're in the `backend` directory and the virtual environment is activated before running any backend commands.

The API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev

# Or use the provided script (macOS/Linux):
./start.sh
```

The frontend will be available at `http://localhost:5173`

**Note**: Make sure the backend server is running before starting the frontend, as the frontend needs to connect to the API.

## API Endpoints

- `GET /api/listings` - Get all listings
- `GET /api/listings/{id}` - Get a single listing by ID
- `POST /api/listings` - Create a new listing

## Database Schema

### Listings Table

- `id` (Primary Key)
- `name` (String)
- `description` (Text)
- `address` (String)
- `phone` (String)
- `email` (String)
- `category` (String)
- `price` (Float)
- `image_url` (String, optional)

## Design Colors (Airbnb Style)

- **Rausch (Red)**: `#FF5A5F` - Primary actions
- **Babu (Teal)**: `#00A699` - Secondary elements
- **Arches (Orange)**: `#FC642D` - Accent
- **Hof (Dark Gray)**: `#484848` - Primary text
- **Foggy (Gray)**: `#767676` - Secondary text

## Future Enhancements (V2+)

- User authentication
- User roles (admin, regular users)
- Search and filter functionality
- Image upload functionality
- Reviews and ratings
- Booking system

