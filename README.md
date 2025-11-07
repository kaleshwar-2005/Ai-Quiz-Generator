# AI Wiki Quiz Generator

Transform Wikipedia articles into AI-powered educational quizzes using Google Gemini 2.0 Flash.

## Features

- Generate 7-10 multiple-choice questions from any Wikipedia article
- Interactive quiz interface with real-time scoring
- Quiz history management (view, delete)
- Detailed answer explanations
- Key concepts and related topics extraction
- Responsive design for all devices

## Tech Stack

**Backend**: Python 3.13, FastAPI, SQLAlchemy, SQLite, BeautifulSoup4, LangChain, Google Gemini AI  
**Frontend**: React 18, Vite, Tailwind CSS, Lucide Icons

## Quick Start

### Prerequisites

- Python 3.10+
- Node.js 18+
- Google Gemini API Key (Get one at https://makersuite.google.com/app/apikey)

### Installation

**1. Backend Setup**

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Create `.env` file in `backend` folder:
```
GEMINI_API_KEY=your_api_key_here
```

**2. Frontend Setup**

```bash
cd frontend
npm install
```

### Running the Application

**Terminal 1 - Backend:**
```bash
cd backend
venv\Scripts\activate
python main.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Open http://localhost:5173 in your browser.

## API Endpoints

- `GET /` - Health check
- `POST /generate_quiz` - Generate quiz from Wikipedia URL
- `GET /history` - Get all quiz history
- `GET /quiz/{id}` - Get specific quiz details
- `DELETE /quiz/{id}` - Delete a quiz

## Sample Wikipedia URLs

- https://en.wikipedia.org/wiki/Artificial_intelligence
- https://en.wikipedia.org/wiki/Machine_learning
- https://en.wikipedia.org/wiki/Quantum_computing

## Documentation

- **IMPLEMENTATION.md** - Detailed tech stack, architecture, and module explanations
- **HOW_TO_RUN.md** - Step-by-step running guide with troubleshooting
