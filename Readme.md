# 📚 AI Study Planner

Your personal AI-powered learning assistant that helps you create study plans, track progress, and get instant answers with the help of Google Gemini AI.

---

## 🚀 Features

### 🔹 Web App
- AI-powered chatbot for study assistance
- Clean UI with dark/light mode toggle
- Markdown support in responses
- Typing indicators, animations, and chat history
- Responsive design with TailwindCSS

### 🔹 Mobile App (React Native + Expo)
- Cross-platform (Android + iOS + Web)
- Drawer navigation with expandable menus
- Interactive chat interface with AI
- Future support for user authentication & study tracking

### 🔹 Backend (Flask + Gemini API)
- REST API (`/api/chat`) for AI responses
- DuckDuckGo search integration for web results
- CORS enabled (works for both web & mobile)
- Secure `.env` configuration

---

## 🛠️ Tech Stack

- **Frontend (Web):** HTML, TailwindCSS, JavaScript  
- **Frontend (App):** React Native (Expo, React Navigation)  
- **Backend:** Python, Flask, Google Generative AI, DuckDuckGo Search API  
- **Other Tools:** dotenv, CORS, Git, GitHub  

---

## 📂 Project Structure

study-planner/
├── backend/
│ ├── app.py # Flask backend
│ ├── gemini_client.py # Gemini AI client
│ ├── requirements.txt # Backend dependencies
│ └── .env # API keys (not pushed to GitHub)
│
├── frontend/ # React Native (Expo) app
│ ├── src/
│ │ ├── screens/ # Screens (Home, Chat, etc.)
│ │ ├── components/ # Reusable UI components
│ │ ├── navigation/ # Navigation setup
│ │ ├── hooks/ # Custom hooks
│ │ └── utils/ # Helpers
│ ├── App.js
│ └── package.json
│
├── templates/ # Web app frontend
│ └── index.html
│
├── static/ # Static assets for web
│
├── .gitignore
└── README.md


## ⚙️ Setup Instructions

### 🔧 Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate   # on Windows: venv\Scripts\activate
pip install -r requirements.txt
flask run

📱 Mobile App
cd frontend
npm install
npm start   # or: expo start
🌐 Web App
Simply open http://localhost:5000 after running Flask.

🔑 Environment Variables
Create a .env file inside backend/:
GEMINI_API_KEY=your_google_gemini_api_key

📸 Screenshots
(Add your screenshots here for Web and Mobile UI to impress recruiters)

📈 Future Improvements
✅ User authentication (login/logout, JWT)

✅ Database integration for storing study history

✅ Progress tracking with charts

✅ Cloud deployment (Render/Heroku + Vercel/Netlify/Expo Go)

🤝 Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss.

📜 License
MIT License © 2025 Yashaswi Saurabh