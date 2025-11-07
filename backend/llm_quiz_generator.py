from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from models import QuizOutput
import os
from dotenv import load_dotenv


load_dotenv()


def generate_quiz(article_text: str, article_title: str) -> QuizOutput:
    """
    Generate a quiz from Wikipedia article text using Gemini LLM.
    
    Args:
        article_text: Cleaned text from Wikipedia article
        article_title: Title of the article
        
    Returns:
        QuizOutput object with structured quiz data
    """
   
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise ValueError("GEMINI_API_KEY not found in environment variables")
    
    llm = ChatGoogleGenerativeAI(
        model="gemini-2.0-flash-exp",
        google_api_key=api_key,
        temperature=0.7
    )
    
   
    parser = JsonOutputParser(pydantic_object=QuizOutput)
    
  
    prompt = ChatPromptTemplate.from_messages([
        ("system", """You are an expert educational content creator specializing in creating engaging and informative quizzes.
Your task is to analyze Wikipedia articles and create high-quality, educational quizzes that test comprehension and key concepts.

Guidelines:
1. Create 7-10 multiple choice questions that cover the most important aspects of the article
2. Each question should have exactly 4 options (A, B, C, D format)
3. Questions should range from basic recall to deeper understanding
4. Avoid trivial questions about dates or numbers unless they're crucial to the topic
5. Include clear explanations for correct answers
6. Extract 3-5 key entities or concepts that are central to the article
7. Suggest 3-5 related topics for further exploration
8. Write a concise 2-3 sentence summary of the article

{format_instructions}"""),
        ("user", """Article Title: {title}

Article Content:
{article_text}

Please generate a comprehensive quiz based on this Wikipedia article.""")
    ])
    
    
    chain = prompt | llm | parser
    
    
    try:
        result = chain.invoke({
            "title": article_title,
            "article_text": article_text,
            "format_instructions": parser.get_format_instructions()
        })
        
        
        return QuizOutput(**result)
        
    except Exception as e:
        raise Exception(f"Failed to generate quiz: {str(e)}")

