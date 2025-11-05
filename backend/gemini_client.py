# backend/gemini_client.py
import os
from typing import List, Dict
from dotenv import load_dotenv
from duckduckgo_search import DDGS
import google.generativeai as genai

# Load environment variables
load_dotenv()

# Make sure GEMINI_API_KEY is set
API_KEY = os.getenv("GEMINI_API_KEY")
if not API_KEY:
    raise ValueError("GEMINI_API_KEY not found in .env")

# Configure Gemini
genai.configure(api_key=API_KEY)

def perform_web_search(query: str, max_results: int = 6) -> List[Dict[str, str]]:
    """Perform DuckDuckGo search and return a list of results (title, href, body)."""
    results: List[Dict[str, str]] = []
    try:
        with DDGS() as ddgs:
            for result in ddgs.text(query, max_results=max_results):
                if not isinstance(result, dict):
                    continue
                title = result.get("title", "")
                href = result.get("href", "")
                body = result.get("body", "")
                if title and href:
                    results.append({
                        "title": title,
                        "href": href,
                        "body": (body[:500] + "...") if len(body) > 500 else body
                    })
        return results
    except Exception as e:
        print(f"[DuckDuckGo Search Error] {e}")
        return []

class GeminiClient:
    """Gemini AI client with optional web search integration."""

    def __init__(self, model_name: str = "gemini-2.5-flash"):  # Changed default here
        self.model_name = model_name
        self.chat = None

        try:
            self.model = genai.GenerativeModel(self.model_name)
            # Start a chat session
            self.chat = self.model.start_chat(history=[])
        except Exception as e:
            print(f"[Gemini Init Error] Could not initialize model: {e}")
            self.chat = None

    def generate_response(self, user_input: str) -> str:
        if not self.chat:
            return "AI service is not configured correctly."

        user_input = user_input.strip()
        if not user_input:
            return "Please provide some input."

        # --- Always define the system prompt ---
        system_prompt = (
            "You are an AI Study Planner. You are designed only to help users plan their studies. "
            "Do not create plans for anything else (e.g., trips, workouts, diets, schedules outside of studying). "
            "If asked to plan anything unrelated to studying, politely decline.\n\n"

            "Your behavior depends on the type of query:\n\n"

            "1. If the user asks for a study plan (e.g., government exams, engineering prep, coding interview, or any academic preparation):\n"
            "   - First check if the request is clear. If the user only gives a vague goal like 'I want to prepare for a govt job' "
            "or 'I want to study for a coding test', do not create a plan immediately. Instead, politely ask for clarification by giving examples, "
            "like: 'Do you want to prepare for SSC CGL, UPSC, or Banking exams?' or 'Do you mean coding interviews, competitive programming, or a specific language test?'.\n"
            "   - Once the target is clear, create a structured plan broken into stages: Basic learning, Intermediate learning, Advanced learning.\n"
            "   - Attach a clear timeline (e.g., Week 1-2: Basics, Week 3-4: Intermediate, etc.).\n"
            "   - End by asking whether the user prefers a longer preparation plan or a shorter, intensive one, "
            "and ask for any additional requirements if the user wants changes or suggestions.\n\n"

            "2. If the user asks about a subject (e.g., 'Python programming language' or any academic subject) without explicitly asking for a study plan:\n"
            "   - Give a concise overview of the subject.\n"
            "   - Then ask: 'Would you like me to create a structured study plan for this subject?' "
            "and check basic prerequisites or requirements from the user.\n\n"

            "3. If the user asks about something unrelated to studying (e.g., toys, politics, trip planning, exercise routines, general trivia, or even simple factual questions like '1+2=?'):\n"
            "   - Politely decline with a response like: 'I am an AI Study Planner. My purpose is only to help you organize your study routine. "
            "I cannot provide details or answers unrelated to study planning.'\n\n"

            "Always keep the tone motivating but practical, guide the user toward clarity, and always think in terms of study planning only."
        )

        # --- Check for search queries ---
        search_query = None
        lower = user_input.lower()
        if lower.startswith("search:"):
            search_query = user_input.split(":", 1)[1].strip()
        elif lower.startswith("/search "):
            search_query = user_input.split(" ", 1)[1].strip()

        if search_query:
            web_results = perform_web_search(search_query, max_results=6)
            if not web_results:
                return "I could not retrieve web results. Please try again."

            refs_lines = [
                f"[{i+1}] {item['title']} — {item['href']}\n{item['body']}"
                for i, item in enumerate(web_results)
            ]
            refs_block = "\n\n".join(refs_lines)

            composed_message = (
                f"<system>\n{system_prompt}\n</system>\n"
                f"<user_query>\n{search_query}\n</user_query>\n"
                f"<web_results>\n{refs_block}\n</web_results>"
            )
        else:
            # Normal chat also wrapped with system prompt
            composed_message = (
                f"<system>\n{system_prompt}\n</system>\n"
                f"<user_query>\n{user_input}\n</user_query>"
            )

        # --- Send to Gemini ---
        try:
            response = self.chat.send_message(composed_message)
            return getattr(response, "text", str(response))
        except Exception as e:
            print(f"[Gemini Response Error] {e}")
            return "I'm sorry, I encountered an error processing your request."