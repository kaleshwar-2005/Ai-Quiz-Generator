# AI Wiki Quiz Generator - Implementation Guide

## 📋 Table of Contents
1. [Tech Stack](#tech-stack)
2. [Architecture Overview](#architecture-overview)
3. [Dependencies Explained](#dependencies-explained)
4. [Module Breakdown](#module-breakdown)
5. [Implementation Flow](#implementation-flow)
6. [Database Schema](#database-schema)
7. [API Endpoints](#api-endpoints)

---

## 🛠️ Tech Stack

### Backend
- **Python 3.13.1** - Programming language
- **FastAPI 0.121.0** - Modern web framework for building APIs
- **Uvicorn 0.38.0** - ASGI server for running FastAPI
- **SQLAlchemy 2.0.44** - ORM for database operations
- **SQLite** - Lightweight database for data persistence
- **BeautifulSoup4 4.14.2** - HTML parsing and web scraping
- **LangChain Core 0.3.79** - Framework for LLM applications
- **LangChain Google GenAI 2.0.10** - Google Gemini integration
- **Google Generative AI 0.8.5** - Google's AI SDK
- **Pydantic 2.12.4** - Data validation using Python type annotations
- **Python-dotenv 1.2.1** - Environment variable management

### Frontend
- **React 18** - UI library for building user interfaces
- **Vite 5.x** - Next-generation frontend build tool
- **Tailwind CSS 3.x** - Utility-first CSS framework
- **Lucide React** - Icon library
- **PostCSS & Autoprefixer** - CSS processing tools

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend (React)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Generate Tab │  │ History Tab  │  │ Quiz Display │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                          │                                   │
│                    ┌─────▼─────┐                            │
│                    │  API Layer │                            │
│                    └─────┬─────┘                            │
└──────────────────────────┼──────────────────────────────────┘
                           │ HTTP/REST
┌──────────────────────────▼──────────────────────────────────┐
│                    Backend (FastAPI)                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Scraper    │  │ LLM Generator│  │   Database   │      │
│  │ (Wikipedia)  │  │   (Gemini)   │  │  (SQLite)    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

---

## 📦 Dependencies Explained

### Backend Dependencies

#### **FastAPI (0.121.0)**
- **Purpose**: Web framework for building RESTful APIs
- **Why**: High performance, automatic API documentation, type validation
- **Used for**: Creating API endpoints, request/response handling

#### **Uvicorn (0.38.0)**
- **Purpose**: ASGI server to run FastAPI applications
- **Why**: Lightning-fast, supports async operations
- **Used for**: Running the backend server

#### **SQLAlchemy (2.0.44)**
- **Purpose**: SQL toolkit and ORM (Object-Relational Mapping)
- **Why**: Database-agnostic, Pythonic way to interact with databases
- **Used for**: Database models, queries, and session management

#### **BeautifulSoup4 (4.14.2)**
- **Purpose**: HTML/XML parsing library
- **Why**: Easy to use, powerful for web scraping
- **Used for**: Scraping and cleaning Wikipedia article content

#### **Requests (2.32.5)**
- **Purpose**: HTTP library for making requests
- **Why**: Simple, elegant API for HTTP operations
- **Used for**: Fetching Wikipedia pages

#### **Pydantic (2.12.4)**
- **Purpose**: Data validation using Python type annotations
- **Why**: Automatic validation, serialization, and documentation
- **Used for**: Request/response models, data validation

#### **LangChain Core (0.3.79)**
- **Purpose**: Framework for developing LLM applications
- **Why**: Provides abstractions for prompts, chains, and parsers
- **Used for**: Building the quiz generation pipeline

#### **LangChain Google GenAI (2.0.10)**
- **Purpose**: LangChain integration for Google's Gemini AI
- **Why**: Seamless integration with Gemini models
- **Used for**: Connecting to Gemini 2.0 Flash model

#### **Google Generative AI (0.8.5)**
- **Purpose**: Google's official AI SDK
- **Why**: Direct access to Gemini models
- **Used for**: AI model communication

#### **Python-dotenv (1.2.1)**
- **Purpose**: Load environment variables from .env files
- **Why**: Secure API key management
- **Used for**: Loading GEMINI_API_KEY

### Frontend Dependencies

#### **React (18.x)**
- **Purpose**: JavaScript library for building UIs
- **Why**: Component-based, efficient rendering, large ecosystem
- **Used for**: Building the entire user interface

#### **Vite (5.x)**
- **Purpose**: Frontend build tool
- **Why**: Extremely fast, hot module replacement, optimized builds
- **Used for**: Development server and production builds

#### **Tailwind CSS (3.x)**
- **Purpose**: Utility-first CSS framework
- **Why**: Rapid UI development, consistent design, responsive
- **Used for**: Styling all components

#### **Lucide React**
- **Purpose**: Icon library
- **Why**: Beautiful, consistent icons
- **Used for**: UI icons (Brain, Sparkles, History, etc.)

---

## 🔧 Module Breakdown

### Backend Modules

#### **1. main.py**
**Purpose**: FastAPI application entry point
**Key Functions**:
- `startup_event()`: Initialize database on app startup
- `root()`: Health check endpoint
- `generate_quiz_endpoint()`: Generate quiz from Wikipedia URL
- `get_history()`: Retrieve all quiz history
- `get_quiz_detail()`: Get specific quiz by ID
- `delete_quiz()`: Delete quiz by ID

**Flow**:
1. Receives HTTP requests
2. Validates input data
3. Calls appropriate service functions
4. Returns JSON responses

#### **2. database.py**
**Purpose**: Database configuration and models
**Key Components**:
- `DATABASE_URL`: SQLite connection string
- `engine`: SQLAlchemy engine
- `SessionLocal`: Database session factory
- `Quiz`: Database model for storing quizzes
- `get_db()`: Dependency injection for database sessions
- `init_db()`: Create database tables

**Schema**:
```python
Quiz:
  - id: Integer (Primary Key)
  - url: String (Wikipedia URL)
  - title: String (Article title)
  - date_generated: DateTime
  - scraped_content: Text (Article content)
  - full_quiz_data: Text (JSON quiz data)
```

#### **3. models.py**
**Purpose**: Pydantic models for data validation
**Models**:
- `QuizQuestion`: Single quiz question with options and answer
- `QuizOutput`: Complete quiz structure
- `QuizGenerateRequest`: Request model for quiz generation
- `QuizHistoryItem`: Quiz metadata for history list
- `QuizDetailResponse`: Full quiz response with metadata

#### **4. scraper.py**
**Purpose**: Wikipedia article scraping
**Key Functions**:
- `validate_wikipedia_url()`: Check if URL is valid Wikipedia link
- `scrape_wikipedia()`: Fetch and clean article content

**Process**:
1. Validate URL format
2. Fetch HTML from Wikipedia
3. Parse with BeautifulSoup
4. Extract article title
5. Clean content (remove references, tables, etc.)
6. Limit content to ~3000 words
7. Return cleaned text and title

#### **5. llm_quiz_generator.py**
**Purpose**: AI-powered quiz generation
**Key Functions**:
- `generate_quiz()`: Generate quiz using Gemini AI

**Process**:
1. Load API key from environment
2. Initialize Gemini 2.0 Flash model
3. Create prompt template with instructions
4. Set up JSON output parser
5. Build LangChain pipeline
6. Generate structured quiz
7. Validate and return QuizOutput

**AI Configuration**:
- Model: `gemini-2.0-flash-exp`
- Temperature: 0.7 (balanced creativity)
- Output: Structured JSON with Pydantic validation

### Frontend Modules

#### **1. App.jsx**
**Purpose**: Main application component
**Features**:
- Tab navigation (Generate/History)
- Header with branding
- Footer
- State management for active tab

#### **2. GenerateQuizTab.jsx**
**Purpose**: Quiz generation interface
**Features**:
- URL input field
- Example Wikipedia URLs
- Generate button
- Loading animation
- Error display
- Quiz result rendering

#### **3. HistoryTab.jsx**
**Purpose**: Quiz history management
**Features**:
- Table of all quizzes
- View details button
- Delete button
- Modal for quiz viewing
- Empty state handling

#### **4. QuizDisplay.jsx**
**Purpose**: Interactive quiz interface
**Features**:
- Question display
- Answer selection
- Score calculation
- Visual feedback (correct/incorrect)
- Explanations
- Key concepts
- Related topics
- Try again functionality

#### **5. Modal.jsx**
**Purpose**: Reusable modal component
**Features**:
- Backdrop blur
- Close button
- Escape key support
- Click-outside-to-close
- Scrollable content

#### **6. api.js**
**Purpose**: API communication service
**Functions**:
- `generateQuiz()`: POST to /generate_quiz
- `getQuizHistory()`: GET from /history
- `getQuizDetail()`: GET from /quiz/{id}
- `deleteQuiz()`: DELETE /quiz/{id}

---

## 🔄 Implementation Flow

### Quiz Generation Flow

```
1. User enters Wikipedia URL
   ↓
2. Frontend validates input
   ↓
3. POST request to /generate_quiz
   ↓
4. Backend validates Wikipedia URL
   ↓
5. Scraper fetches and cleans article
   ↓
6. LLM generates quiz (7-10 questions)
   ↓
7. Quiz saved to database
   ↓
8. Response sent to frontend
   ↓
9. Quiz displayed to user
   ↓
10. User takes quiz interactively
```

### Data Flow

```
Wikipedia → Scraper → Clean Text → LLM → Structured Quiz → Database → Frontend
```

---

## 💾 Database Schema

### Quiz Table
```sql
CREATE TABLE quizzes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    url VARCHAR NOT NULL,
    title VARCHAR NOT NULL,
    date_generated DATETIME DEFAULT CURRENT_TIMESTAMP,
    scraped_content TEXT,
    full_quiz_data TEXT NOT NULL
);
```

**Fields**:
- `id`: Auto-incrementing primary key
- `url`: Original Wikipedia URL
- `title`: Article title
- `date_generated`: Timestamp of quiz creation
- `scraped_content`: Raw article text
- `full_quiz_data`: JSON string of complete quiz

---

## 🌐 API Endpoints

### 1. GET /
**Purpose**: Health check
**Response**:
```json
{
  "message": "AI Wiki Quiz Generator API",
  "version": "1.0.0",
  "endpoints": {...}
}
```

### 2. POST /generate_quiz
**Purpose**: Generate quiz from Wikipedia URL
**Request**:
```json
{
  "url": "https://en.wikipedia.org/wiki/Artificial_intelligence"
}
```
**Response**:
```json
{
  "id": 1,
  "url": "...",
  "title": "Artificial intelligence",
  "date_generated": "2024-01-01T12:00:00",
  "quiz_data": {
    "title": "...",
    "summary": "...",
    "questions": [...],
    "key_entities": [...],
    "related_topics": [...]
  }
}
```

### 3. GET /history
**Purpose**: Get all quiz history
**Response**:
```json
[
  {
    "id": 1,
    "url": "...",
    "title": "...",
    "date_generated": "..."
  }
]
```

### 4. GET /quiz/{quiz_id}
**Purpose**: Get specific quiz details
**Response**: Same as POST /generate_quiz

### 5. DELETE /quiz/{quiz_id}
**Purpose**: Delete a quiz
**Response**:
```json
{
  "message": "Quiz deleted successfully"
}
```

---

## 🚀 How It Works

### Step-by-Step Process

1. **User Input**: User pastes Wikipedia URL in frontend
2. **Validation**: Frontend validates URL format
3. **API Call**: POST request sent to backend
4. **URL Validation**: Backend validates Wikipedia URL
5. **Web Scraping**: BeautifulSoup fetches and cleans article
6. **AI Processing**: Gemini 2.0 Flash analyzes content
7. **Quiz Generation**: AI creates 7-10 questions with explanations
8. **Data Validation**: Pydantic validates quiz structure
9. **Database Storage**: Quiz saved to SQLite
10. **Response**: Quiz data returned to frontend
11. **Display**: React renders interactive quiz
12. **User Interaction**: User answers questions
13. **Scoring**: Frontend calculates and displays score

---

## 🔐 Security & Best Practices

- API key stored in `.env` file (not in code)
- Input validation on both frontend and backend
- SQL injection prevention via SQLAlchemy ORM
- CORS configured for specific origins
- Error handling throughout the application
- Type safety with Pydantic and TypeScript-ready

---

## 📊 Performance Considerations

- **Caching**: Quiz results stored in database
- **Async Operations**: FastAPI uses async/await
- **Optimized Scraping**: Content limited to ~3000 words
- **Fast UI**: Vite's HMR for instant updates
- **Efficient Rendering**: React's virtual DOM

---

**Built with modern best practices and production-ready architecture** 🚀

