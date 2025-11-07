from pydantic import BaseModel, Field
from typing import List


class QuizQuestion(BaseModel):
    """Schema for a single quiz question"""
    question: str = Field(description="The quiz question text")
    options: List[str] = Field(description="List of 4 answer options")
    correct_answer: str = Field(description="The correct answer from the options")
    explanation: str = Field(description="Brief explanation of why this is the correct answer")


class QuizOutput(BaseModel):
    """Schema for the complete quiz output from LLM"""
    title: str = Field(description="Title of the Wikipedia article")
    summary: str = Field(description="Brief 2-3 sentence summary of the article")
    questions: List[QuizQuestion] = Field(description="List of 5-10 quiz questions")
    key_entities: List[str] = Field(description="List of 3-5 key entities or concepts from the article")
    related_topics: List[str] = Field(description="List of 3-5 related topics for further exploration")


class QuizGenerateRequest(BaseModel):
    """Request schema for quiz generation"""
    url: str = Field(description="Wikipedia URL to generate quiz from")


class QuizHistoryItem(BaseModel):
    """Schema for quiz history list item"""
    id: int
    url: str
    title: str
    date_generated: str


class QuizDetailResponse(BaseModel):
    """Schema for detailed quiz response"""
    id: int
    url: str
    title: str
    date_generated: str
    quiz_data: QuizOutput

