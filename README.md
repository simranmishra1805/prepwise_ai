# 🎯 Prepwise AI - Smart Interview Preparation Platform

> An AI-powered interview preparation platform that simulates real interview scenarios, evaluates responses, and provides structured feedback to help candidates ace their interviews.

[![Status](https://img.shields.io/badge/Status-Production%20Ready-success)]()
[![Node](https://img.shields.io/badge/Node.js-18+-green)]()
[![Next.js](https://img.shields.io/badge/Next.js-16-black)]()
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)]()
[![AI](https://img.shields.io/badge/AI-Mixtral-purple)]()

---

## � Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Evaluation System](#evaluation-system)
- [Deployment Guide](#deployment-guide)
- [Project Status](#project-status)

---

## 🎯 Overview

Prepwise AI uses advanced AI models to conduct realistic interview sessions, analyze candidate responses across multiple dimensions, and provide actionable feedback for improvement. The platform supports multiple roles, domains, and difficulty levels to create personalized interview experiences.

**Status**: ✅ Fully Implemented and Production Ready

---

## ✨ Key Features

### 1. Interview Session Generator
- Select from 6 professional roles (Software Engineer, Frontend/Backend Developer, Data Scientist, Product Manager, HR)
- Choose domain specialization (Web Development, Mobile, ML, Cloud, DevOps, Data Engineering)
- Three difficulty levels (Easy, Medium, Hard)
- AI generates role-specific, contextual questions

### 2. Multi-Modal Answer Input
- Voice-based answers with real-time speech-to-text
- Text-based input option
- Live transcript display
- Smooth voice recognition with Web Speech API

### 3. AI Evaluation Engine
Each response is evaluated across 4 key dimensions:

| Dimension | Description | Weight |
|-----------|-------------|--------|
| **Keyword Relevance** | Matching role-specific technical keywords | 30% |
| **Clarity** | Sentence structure and readability | 25% |
| **Confidence** | Filler words detection and speech patterns | 25% |
| **Structure** | Logical flow and STAR method adherence | 20% |

### 4. Real-Time Feedback Dashboard
- Overall score (0-100)
- Individual dimension scores with color coding
- Strengths and weaknesses breakdown
- Constructive feedback and suggestions
- Suggested answer improvements

### 5. Session History & Progress Tracking
- Complete interview session storage
- Historical performance data
- Progress trends and improvement metrics
- Detailed session replay capability

### 6. User Authentication
- JWT-based authentication system
- Secure password hashing with bcryptjs
- User registration and login
- Session persistence

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 16 (React 19)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI, Lucide Icons
- **Animations**: Framer Motion
- **Speech**: Web Speech API
- **State Management**: React Hooks

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **API Format**: RESTful JSON

### AI/ML
- **AI Provider**: OpenRouter API
- **Model**: Nous Hermes 2 Mixtral (`nousresearch/nous-hermes-2-mixtral`)
- **NLP Engine**: Custom evaluation engine
- **Speech**: Browser-native speech synthesis and recognition

### DevOps & Deployment
- **Frontend Hosting**: Vercel
- **Backend Hosting**: Railway / Heroku
- **Database**: MongoDB Atlas
- **Environment Management**: .env files

---

## 🏗️ Architecture

### High-Level System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    USER INTERFACE                           │
│              (Next.js 16 + React 19 + Tailwind)             │
├─────────────────────────────────────────────────────────────┤
│  Landing │ Auth  │ Dashboard │ Interview │ History         │
└────────────────┬──────────────────────────────────────────┘
                 │ HTTP/REST
                 ▼
┌─────────────────────────────────────────────────────────────┐
│              BACKEND API LAYER                              │
│           (Express.js + TypeScript)                         │
├─────────────────────────────────────────────────────────────┤
│  Auth Routes │ AI Routes │ User Routes                      │
│  ├ /signup   │ ├ /start  │ ├ /history                      │
│  └ /login    │ ├ /chat   │ └ /details                      │
│              │ ├ /end    │                                  │
│              │ └ /history│                                  │
└────────┬──────┬──────────┬─────────────────────────────────┘
         │      │          │
         ▼      ▼          ▼
   ┌──────────────────────────────────┐
   │   BUSINESS LOGIC LAYER           │
   ├──────────────────────────────────┤
   │ • Evaluation Engine (NLP)        │
   │ • Session Management            │
   │ • Keyword Matching              │
   │ • Scoring Algorithm             │
   └──────────────┬───────────────────┘
         ┌────────┼────────┐
         ▼        ▼        ▼
    ┌───────┐ ┌─────────┐ ┌──────┐
    │MongoDB│ │OpenRoute│ │ JWT  │
    │ Atlas │ │ API     │ │ Auth │
    └───────┘ └─────────┘ └──────┘
```

### Data Flow - Interview Session

```
1. User selects role/domain/difficulty
   ↓
2. POST /api/ai/start → Backend
   ↓
3. Backend → OpenRouter API → Generate Question
   ↓
4. Question saved to MongoDB session
   ↓
5. Backend → Frontend: Display Question
   ↓
6. User speaks/types answer
   ↓
7. POST /api/ai/chat → Backend
   ↓
8. Backend → Evaluation Engine (analyze answer)
   ↓
9. Backend → OpenRouter API (get feedback + next question)
   ↓
10. Save evaluation scores to MongoDB
    ↓
11. Backend → Frontend: Display Evaluation + Next Question
    ↓
12. REPEAT steps 6-11 for 3-5 questions
    ↓
13. User ends interview
    ↓
14. POST /api/ai/end → Backend
    ↓
15. Calculate overall score
    ↓
16. Redirect to dashboard with results
```

---

## 📋 Prerequisites

- Node.js 18+ and npm
- MongoDB (local or Atlas)
- Modern browser with Web Speech API support (Chrome/Edge recommended)
- OpenRouter API key (provided)

---

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd prepwise-ai
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file in backend directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/prepwise-ai
JWT_SECRET=your_jwt_secret_key_here
OPENROUTER_API_KEY=your_openrouter_api_key_here
OPENROUTER_MODEL=nousresearch/nous-hermes-2-mixtral
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

### 4. Start MongoDB
```bash
# If using local MongoDB
mongod
```

### 5. Run the Application

**Backend** (in backend directory):
```bash
npm run dev
```
Server runs on `http://localhost:5000`

**Frontend** (in frontend directory):
```bash
npm run dev
```
Application runs on `http://localhost:3000`

## 📱 Usage Guide

### Starting an Interview

1. **Sign Up/Login**: Create an account or login to existing account
2. **Dashboard**: Navigate to your personalized dashboard
3. **Setup Interview**: Click "Start New Interview"
   - Select your target role
   - Choose domain/specialization
   - Pick difficulty level
4. **Begin Session**: AI interviewer introduces and asks first question
5. **Answer Questions**: 
   - Click microphone icon to speak
   - Your speech is transcribed in real-time
   - Click send button to submit answer
6. **Receive Feedback**: 
   - Instant evaluation across 4 dimensions
   - View strengths and improvement areas
   - Get suggested answer enhancements
7. **Continue**: AI asks follow-up questions based on your performance
8. **End Session**: Complete interview and view overall performance

### Evaluation Metrics Explained

- **80-100**: Excellent - Strong answer with great structure and keywords
- **60-79**: Good - Solid answer with room for improvement
- **40-59**: Fair - Basic answer, needs more detail and structure
- **0-39**: Needs Work - Significant improvement required

## 🏗️ Project Structure

```
prepwise-ai/
├── backend/
│   ├── controllers/
│   │   ├── aiController.ts       # AI interview logic
│   │   └── authController.ts     # Authentication
│   ├── models/
│   │   ├── User.ts               # User schema
│   │   └── InterviewSession.ts   # Session schema
│   ├── routes/
│   │   ├── ai.ts                 # AI endpoints
│   │   └── auth.ts               # Auth endpoints
│   ├── utils/
│   │   └── evaluationEngine.ts   # NLP evaluation logic
│   ├── server.ts                 # Express server
│   └── .env                      # Environment variables
│
├── frontend/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/            # Login page
│   │   │   └── signup/           # Signup page
│   │   ├── dashboard/            # User dashboard
│   │   ├── interview/
│   │   │   ├── setup/            # Interview configuration
│   │   │   └── page.tsx          # Interview session
│   │   ├── layout.tsx            # Root layout
│   │   └── page.tsx              # Landing page
│   ├── components/
│   │   ├── landing/              # Landing page components
│   │   └── ui/                   # Reusable UI components
│   └── lib/
│       └── utils.ts              # Utility functions
│
└── README.md                     # This file
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - Login existing user

### Interview
- `POST /api/ai/start` - Start new interview session
- `POST /api/ai/chat` - Submit answer and get next question
- `POST /api/ai/end` - Complete interview session
- `GET /api/ai/history/:userId` - Get user's interview history
- `GET /api/ai/session/:sessionId` - Get specific session details

## 🎓 Evaluation Algorithm

The evaluation engine uses a multi-factor scoring system:

1. **Keyword Relevance**: Matches answer against role-specific keyword database
2. **Clarity Score**: Analyzes sentence length, structure, and readability
3. **Confidence Detection**: Identifies filler words (um, uh, like, etc.)
4. **Structure Analysis**: Checks for STAR method indicators and logical flow
5. **Weighted Scoring**: Combines all factors with predefined weights

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Secure API key handling
- CORS protection
- Input validation and sanitization

## 🚧 Future Enhancements

- [ ] Video-based interview simulation with facial expression analysis
- [ ] Resume-based question personalization
- [ ] Multi-language support (Spanish, French, German, etc.)
- [ ] Peer-to-peer mock interview matching
- [ ] Recruiter dashboard with candidate analytics
- [ ] Mobile app (React Native)
- [ ] Advanced NLP with sentiment analysis
- [ ] Industry-specific interview templates
- [ ] Integration with job boards

## 📊 Success Metrics

- Average session completion rate: Target 85%+
- User improvement score across attempts: Target 15%+ improvement
- Feedback usefulness rating: Target 4.5/5
- Response evaluation latency: Target <3 seconds

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- OpenRouter for AI API access
- Nous Research for the Hermes 2 Mixtral model
- Radix UI for accessible component primitives
- Vercel for Next.js framework

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact: support@prepwise-ai.com

---

**Built with ❤️ for aspiring professionals worldwide**

*Prepwise AI - Your AI Interview Coach*
