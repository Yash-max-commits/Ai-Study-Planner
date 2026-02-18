# System Architecture

## 1. High-Level Overview

The AI Study Planner uses a **Client-Server-AI** architecture pattern. A centralized Flask backend serves as the orchestration layer, managing communication between the user interfaces (Mobile & Web) and the AI services (Google Gemini + DuckDuckGo).

```mermaid
graph TD
    subgraph Client Layer
        Mobile[📱 Mobile App (React Native)]
        Web[💻 Web App (HTML/Tailwind)]
    end

    subgraph Server Layer
        API[Flask REST API]
        Template[Jinja2 Template Engine]
    end

    subgraph AI Service Layer
        Gemini[✨ Gemini 2.5 Flash]
        DDG[🔍 DuckDuckGo Search]
    end

    Mobile -->|JSON /api/chat| API
    Web -->|HTML / HTTP| Template
    Web -->|JSON /api/chat| API

    API -->|Prompt + Context| Gemini
    API -->|Search Query| DDG
    DDG -->|Web Results| API
```

## 2. Data Flow: Chat & RAG-Lite

The system implements a lightweight Retrieval-Augmented Generation (RAG) pattern for search queries.

1.  **Input:** User sends a message via Web or Mobile.
2.  **Routing:** Flask (`app.py`) receives the request at `/api/chat`.
3.  **Processing:**
    *   If the message starts with `search:` or `/search`, the backend triggers `DuckDuckGo` search.
    *   Search results (titles + snippets) are retrieved.
4.  **Context Construction:** The system prompt, user query, and (optional) search results are combined into a single context window.
5.  **Generation:** This context is sent to **Gemini 2.5 Flash**.
6.  **Response:** The AI generates a markdown response, which is sent back to the client.

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Search
    participant AI

    User->>Frontend: Type "search: python roadmap"
    Frontend->>Backend: POST /api/chat {message: "search: python roadmap"}
    
    alt Search Query Detected
        Backend->>Search: Query DuckDuckGo
        Search-->>Backend: Return Top 6 Results
    end

    Backend->>Backend: Construct Context (System Prompt + Results)
    Backend->>AI: Generate Response (Model: gemini-2.5-flash)
    AI-->>Backend: Return Markdown Response
    Backend-->>Frontend: JSON {response: "**Roadmap**..."}
    Frontend-->>User: Render Markdown
```

## 3. Directory Structure Strategy

The project is structured to separate concerns while sharing the backend core.

*   `backend/`: Contains the Flask server (`app.py`) and AI logic (`gemini_client.py`). Kept minimal to ensure fast startup and easy deployment.
*   `Frontend/`: A standalone React Native Expo project. It has its own `package.json` and node modules, ensuring the mobile build pipeline is isolated from the Python environment.
*   `templates/` & `static/`: Standard Flask folders for the web interface. This allows the backend to serve a lightweight web version without needing a separate frontend build process (like Next.js), keeping the deployment footprint small.
