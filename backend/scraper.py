import requests
from bs4 import BeautifulSoup
from typing import Tuple, Optional


def scrape_wikipedia(url: str) -> Tuple[str, str]:
    """
    Scrape Wikipedia article and return cleaned content and title.
    
    Args:
        url: Wikipedia article URL
        
    Returns:
        Tuple of (cleaned_text, article_title)
        
    Raises:
        Exception: If scraping fails or URL is invalid
    """
    try:
       
        if "wikipedia.org" not in url:
            raise ValueError("URL must be a Wikipedia article")
        
       
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        
        
        soup = BeautifulSoup(response.content, 'html.parser')
        
        
        title_element = soup.find('h1', {'id': 'firstHeading'})
        if not title_element:
            title_element = soup.find('h1', class_='firstHeading')
        
        title = title_element.get_text().strip() if title_element else "Unknown Article"
        
        
        content_div = soup.find('div', {'id': 'mw-content-text'})
        if not content_div:
            raise ValueError("Could not find article content")
        
        
        paragraphs = content_div.find_all('p', recursive=True)
        
        
        cleaned_paragraphs = []
        for p in paragraphs:
            
            for sup in p.find_all('sup'):
                sup.decompose()
            
            
            for span in p.find_all('span', class_='mw-editsection'):
                span.decompose()
            
            
            text = p.get_text().strip()
            
            
            if len(text) > 20:
                cleaned_paragraphs.append(text)
        
        
        cleaned_text = '\n\n'.join(cleaned_paragraphs)
        
        
        if not cleaned_text:
            raise ValueError("No content could be extracted from the article")
        

        words = cleaned_text.split()
        if len(words) > 3000:
            cleaned_text = ' '.join(words[:3000]) + "..."
        
        return cleaned_text, title
        
    except requests.RequestException as e:
        raise Exception(f"Failed to fetch Wikipedia page: {str(e)}")
    except Exception as e:
        raise Exception(f"Error scraping Wikipedia: {str(e)}")


def validate_wikipedia_url(url: str) -> bool:
    """
    Validate if the URL is a valid Wikipedia article URL.
    
    Args:
        url: URL to validate
        
    Returns:
        True if valid, False otherwise
    """
    return "wikipedia.org/wiki/" in url and url.startswith("http")

