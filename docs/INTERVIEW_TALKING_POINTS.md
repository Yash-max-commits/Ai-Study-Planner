# Interview Talking Points

Use these points to demonstrate your engineering depth during behavioral and technical interviews. Each point follows the **STAR** method (Situation, Task, Action, Result).

---

## 🏗️ Architecture & Backend Patterns

### 1. Why Flask over Express/Django? (Framework Choice)
*   **Situation:** I needed to build a backend that could serve both a web interface and a mobile API, while heavily integrating with Python-native AI libraries.
*   **Task:** Choose a framework that is lightweight but capable of handling synchronous AI requests and template rendering.
*   **Action:** I selected **Flask** because of its micro-framework architecture. It allowed me to wrap the Google Generative AI SDK (Python) directly without the overhead of a bridge (which would be needed with Node.js/Express). I used Flask's `render_template` for the web view and standard routing for the `/api/chat` JSON endpoint.
*   **Result:** A unified, single-codebase backend that serves both platforms with <60 lines of core routing logic, keeping maintenance costs near zero.

### 2. Implementing RAG-Lite (Search Integration)
*   **Situation:** Generic LLM responses were often outdated or hallucinatory for specific study topics (e.g., "latest UPSC syllabus").
*   **Task:** Give the AI access to real-time information without setting up a complex vector database (Pinecone/Milvus).
*   **Action:** I implemented a "RAG-lite" pattern. I integrated `duckduckgo-search` directly into the backend. When a user prefixes a query with `search:`, the system intercepts it, fetches the top 6 web results, and injects them into the LLM's system prompt context window before generation.
*   **Result:** The AI can now provide cited, up-to-date study plans and exam dates, significantly increasing trust and utility for the user.

### 3. System Prompt Engineering (AI Behavior)
*   **Situation:** The AI initially acted like a generic chatbot, answering irrelevant questions (e.g., "tell me a joke") instead of focusing on study planning.
*   **Task:** Enforce strict domain boundaries to keep the user focused on learning.
*   **Action:** I engineered a multi-mode system prompt. It explicitly classifies intents into 3 categories: (1) Study Planning (execute), (2) Subject Questions (answer & pivot to plan), and (3) Irrelevant (politely decline).
*   **Result:** The bot now consistently stays in character as a "Study Planner," guiding users back to educational goals even when they veer off-topic.

---

## 📱 Frontend & UX Engineering

### 4. Cross-Platform API Design (CORS & Consistency)
*   **Situation:** The React Native mobile app (running on a physical device) often failed to connect to the localhost backend during development.
*   **Task:** Ensure reliable communication between the mobile device and the local development server.
*   **Action:** I configured **CORS (Cross-Origin Resource Sharing)** in Flask to accept requests from all origins (`*`) during dev mode and bound the server to `0.0.0.0` instead of `localhost`. This allowed the mobile app to hit the API via the local network IP.
*   **Result:** Seamless debugging and testing on physical mobile devices without connection refusals.

### 5. Animated Chat UX (React Native)
*   **Situation:** Standard chat interfaces feel static and robotic. I wanted the AI to feel "alive."
*   **Task:** Create a typing indicator that mimics human behavior.
*   **Action:** instead of a simple "Loading..." text, I built a custom `TypingIndicator` component using the `Animated` API in React Native. I used `Animated.sequence` and `Animated.loop` to create a staggered opacity animation on three dots.
*   **Result:** The interface feels verified and polished, providing visual feedback that manages user patience during long AI generation times (2-3 seconds).

---

## 🚀 Future Roadmap (If asked "What would you improve?")
*   **Scalability:** "Currently, the API is synchronous. For production, I would use **Celery + Redis** to handle AI generation in the background and use WebSockets to stream tokens to the client for lower perceived latency."
*   **Databases:** "I would add **PostgreSQL** to store user study plans and **Pinecone** to index study materials for semantic search."
