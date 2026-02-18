# 🧠 AI Study Planner

![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-3.x-000000?style=for-the-badge&logo=flask&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Gemini-2.5%20Flash-8E75B2?style=for-the-badge&logo=google-gemini&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-Expo-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**Your personal AI-powered learning assistant.**
Creates personalized study schedules, tracks progress, and answers academic questions using Google's Gemini 2.5 Flash model—integrated with a real-time web search for up-to-date exam info.

---

## 🏗️ Architecture

A **Client-Server-AI** architecture connecting a Flask backend to both Mobile (React Native) and Web (HTML/JS) interfaces.

```mermaid
graph TD
    User((User))
    
    subgraph Frontend
        Mobile[📱 Mobile App]
        Web[💻 Web Dashboard]
    end

    subgraph Backend
        API[Flask REST API]
        RAG[🔍 Search Engine]
        LLM[✨ Gemini 2.5 Flash]
    end

    User --> Mobile
    User --> Web
    Mobile & Web -->|JSON /api/chat| API
    API -->|Query| RAG
    RAG -->|Context| API
    API -->|Prompt + Context| LLM
    LLM -->|Response| API
```

👉 **[View Full Architecture Docs](docs/ARCHITECTURE.md)** — *Deep dive into data flow, state management, and component map.*

---

## 🚀 Key Features

*   **✨ Intelligent Planning:** Generates structured study roadmaps (Basic → Intermediate → Advanced).
*   **🔍 RAG-Lite Search:** Prefixes queries with `search:` to fetch real-time data from DuckDuckGo before generating an answer.
*   **📱 Cross-Platform:** 
    *   **Mobile:** React Native (Expo) with animated chat UI and drawer navigation.
    *   **Web:** Responsive TailwindCSS dashboard with dark mode.
*   **⚡ Animated UI:** Custom typing indicators, particle backgrounds, and glassmorphism effects.

---

## 🛠️ Tech Stack

| Component | Technology | Role |
| :--- | :--- | :--- |
| **Backend** | **Flask** (Python) | REST API & Template Rendering |
| **AI Engine** | **Google Gemini 2.5 Flash** | Core Reasoning & Generation |
| **Search** | **DuckDuckGo** | Real-time Knowledge Retrieval |
| **Mobile** | **React Native + Expo** | iOS/Android App |
| **Web** | **HTML5 + TailwindCSS** | Web Interface |

---

## ⚡ Quick Start

### 1. Backend Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/study-planner.git
cd study-planner

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure Environment
# Create a .env file in backend/ folder:
# GEMINI_API_KEY=your_api_key_here

# Run Server
python backend/app.py
```

### 2. Mobile App Setup

```bash
cd Frontend
npm install
npx expo start
```

---

## 🔌 API Reference

### Chat Endpoint

**POST** `/api/chat`

| Field | Type | Description |
| :--- | :--- | :--- |
| `message` | `string` | User's question or command. Prefix with `search:` to trigger web search. |

**Response:**

```json
{
  "response": "**Study Plan:**\n1. Week 1: Basics..."
}
```

---

## 💡 Interview Talking Points for Recruiters

I built this project to demonstrate full-stack engineering with modern AI integration.

👉 **[Read My Engineering Decisions](docs/INTERVIEW_TALKING_POINTS.md)** — *Detailed breakdown of why I chose Flask, how I engineered the system prompts, and how I solved cross-platform CORS issues.*