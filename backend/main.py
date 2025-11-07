from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import datetime
import json

from database import get_db, init_db, Quiz
from models import QuizGenerateRequest, QuizHistoryItem, QuizDetailResponse, QuizOutput
from scraper import scrape_wikipedia, validate_wikipedia_url
from llm_quiz_generator import generate_quiz


app = FastAPI(
    title="AI Wiki Quiz Generator",
    description="Generate educational quizzes from Wikipedia articles using AI",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # Vite and common React ports
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def startup_event():
    """Initialize database on startup"""
    init_db()


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "AI Wiki Quiz Generator API",
        "version": "1.0.0",
        "endpoints": {
            "generate_quiz": "POST /generate_quiz",
            "history": "GET /history",
            "quiz_detail": "GET /quiz/{quiz_id}"
        }
    }


@app.post("/generate_quiz")
async def generate_quiz_endpoint(
    request: QuizGenerateRequest,
    db: Session = Depends(get_db)
):
    """
    Generate a quiz from a Wikipedia URL.
    
    Args:
        request: QuizGenerateRequest with Wikipedia URL
        db: Database session
        
    Returns:
        Generated quiz data
    """
    try:
       
        if not validate_wikipedia_url(request.url):
            raise HTTPException(
                status_code=400,
                detail="Invalid Wikipedia URL. Please provide a valid Wikipedia article URL."
            )
        
      
        try:
            scraped_content, article_title = scrape_wikipedia(request.url)
        except Exception as e:
            raise HTTPException(
                status_code=400,
                detail=f"Failed to scrape Wikipedia article: {str(e)}"
            )
        
        
        try:
            quiz_data = generate_quiz(scraped_content, article_title)
        except Exception as e:
            raise HTTPException(
                status_code=500,
                detail=f"Failed to generate quiz: {str(e)}"
            )
        
        
        quiz_json = quiz_data.model_dump_json()
        
        new_quiz = Quiz(
            url=request.url,
            title=article_title,
            scraped_content=scraped_content,
            full_quiz_data=quiz_json,
            date_generated=datetime.utcnow()
        )
        
        db.add(new_quiz)
        db.commit()
        db.refresh(new_quiz)
        
       
        return {
            "id": new_quiz.id,
            "url": new_quiz.url,
            "title": new_quiz.title,
            "date_generated": new_quiz.date_generated.isoformat(),
            "quiz_data": quiz_data.model_dump()
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"An unexpected error occurred: {str(e)}"
        )


@app.get("/history")
async def get_history(db: Session = Depends(get_db)):
    """
    Get list of all generated quizzes.
    
    Args:
        db: Database session
        
    Returns:
        List of quiz history items
    """
    try:
        quizzes = db.query(Quiz).order_by(Quiz.date_generated.desc()).all()
        
        return [
            QuizHistoryItem(
                id=quiz.id,
                url=quiz.url,
                title=quiz.title,
                date_generated=quiz.date_generated.isoformat()
            )
            for quiz in quizzes
        ]
        
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to fetch quiz history: {str(e)}"
        )


@app.get("/quiz/{quiz_id}")
async def get_quiz_detail(quiz_id: int, db: Session = Depends(get_db)):
    """
    Get detailed quiz data by ID.
    
    Args:
        quiz_id: Quiz ID
        db: Database session
        
    Returns:
        Detailed quiz data
    """
    try:
        quiz = db.query(Quiz).filter(Quiz.id == quiz_id).first()
        
        if not quiz:
            raise HTTPException(
                status_code=404,
                detail=f"Quiz with ID {quiz_id} not found"
            )
        
        
        quiz_data_dict = json.loads(quiz.full_quiz_data)
        quiz_data = QuizOutput(**quiz_data_dict)
        
        return QuizDetailResponse(
            id=quiz.id,
            url=quiz.url,
            title=quiz.title,
            date_generated=quiz.date_generated.isoformat(),
            quiz_data=quiz_data
        )
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to fetch quiz details: {str(e)}"
        )


@app.delete("/quiz/{quiz_id}")
async def delete_quiz(quiz_id: int, db: Session = Depends(get_db)):
    """
    Delete a quiz by ID.
    
    Args:
        quiz_id: Quiz ID
        db: Database session
        
    Returns:
        Success message
    """
    try:
        quiz = db.query(Quiz).filter(Quiz.id == quiz_id).first()
        
        if not quiz:
            raise HTTPException(
                status_code=404,
                detail=f"Quiz with ID {quiz_id} not found"
            )
        
        db.delete(quiz)
        db.commit()
        
        return {"message": f"Quiz {quiz_id} deleted successfully"}
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to delete quiz: {str(e)}"
        )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

