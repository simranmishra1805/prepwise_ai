# Prepwise AI - Interview Preparation Platform

> AI-powered interview preparation platform with personalized learning paths, practice tests, and performance analytics.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green.svg)](https://www.mongodb.com/cloud/atlas)

## 🎯 Overview

Prepwise AI is a comprehensive interview preparation platform that helps candidates prepare for technical interviews through:

- **AI-Generated Syllabus** - Personalized learning paths tailored to your target role and skill level
- **Practice Tests** - AI-generated multiple-choice questions with instant scoring and detailed explanations
- **Progress Tracking** - Monitor your readiness score, study streak, and performance across topics
- **Performance Analytics** - Identify weak areas, track improvements, and get personalized recommendations

## ✨ Features

### 🎓 Personalized Learning
- AI generates custom syllabus based on role, skill level, and background
- Structured topics with difficulty levels, estimated hours, and prerequisites
- Curated learning resources (articles, videos, documentation, courses)
- Track topic status (not-started, in-progress, completed)

### 📝 Practice Tests
- Generate unlimited AI-powered practice tests on any topic
- Multiple-choice questions with 4 options
- Instant scoring and detailed explanations
- Test history and performance tracking
- Configurable difficulty levels (Beginner, Intermediate, Advanced)

### 📊 Analytics & Insights
- **Readiness Score** - Overall preparation level (0-100%)
- **Study Streak** - Track consecutive days of study
- **Weak Areas** - Topics scoring below 60%
- **Strong Areas** - Topics scoring above 80%
- **Score Trends** - Visualize performance over time
- **Personalized Recommendations** - AI-powered suggestions for improvement

### 🔐 Security & Authentication
- JWT-based authentication
- Secure password hashing with bcrypt
- Protected API routes
- Rate limiting to prevent abuse
- Input validation and sanitization

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB Atlas
- **AI**: OpenRouter API (DeepSeek model)
- **Authentication**: JWT (jsonwebtoken)
- **Security**: bcrypt, express-rate-limit, express-validator

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **State Management**: React Context API

## 📁 Project Structure

```
prepwise_ai/
├── backend/
│   ├── controllers/       # Request handlers
│   │   ├── authController.ts
│   │   ├── syllabusController.ts
│   │   ├── testController.ts
│   │   └── progressController.ts
│   ├── middleware/        # Express middleware
│   │   ├── auth.ts
│   │   ├── validation.ts
│   │   ├── rateLimiter.ts
│   │   └── errorHandler.ts
│   ├── models/           # MongoDB schemas
│   │   ├── User.ts
│   │   ├── Syllabus.ts
│   │   ├── Test.ts
│   │   └── Progress.ts
│   ├── routes/           # API routes
│   │   ├── auth.ts
│   │   ├── syllabus.ts
│   │   ├── test.ts
│   │   └── progress.ts
│   ├── server.ts         # Express app entry
│   └── package.json
│
├── frontend/
│   ├── app/              # Next.js pages
│   │   ├── (auth)/       # Auth pages (login, signup)
│   │   ├── dashboard/    # Main dashboard
│   │   ├── syllabus/     # Learning syllabus
│   │   ├── test/         # Practice tests
│   │   └── analytics/    # Performance analytics
│   ├── components/       # React components
│   │   ├── landing/      # Landing page components
│   │   └── ui/           # Reusable UI components
│   ├── contexts/         # React contexts
│   │   └── AuthContext.tsx
│   ├── lib/              # Utilities
│   │   ├── api.ts        # API client
│   │   └── utils.ts
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- MongoDB Atlas account
- OpenRouter API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/prepwise-ai.git
   cd prepwise-ai
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Configuration

#### Backend Environment Variables

Create `backend/.env`:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/prepwise-ai

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

# AI
OPENROUTER_API_KEY=your-openrouter-api-key
OPENROUTER_MODEL=deepseek/deepseek-chat-v3-0324

# CORS
FRONTEND_URL=http://localhost:3000
```

#### Frontend Environment Variables

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Running the Application

#### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Server runs on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
App runs on `http://localhost:3000`

#### Production Build

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

## 📖 API Documentation

### Authentication

#### Sign Up
```http
POST /api/auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "name": "John Doe",
  "profession": "Software Engineer",
  "interests": ["JavaScript", "React"]
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

#### Get Profile
```http
GET /api/auth/profile
Authorization: Bearer <token>
```

### Syllabus

#### Generate Syllabus
```http
POST /api/syllabus/generate
Authorization: Bearer <token>
Content-Type: application/json

{
  "role": "Software Engineer",
  "skillLevel": "intermediate"
}
```

#### Get Syllabi
```http
GET /api/syllabus
Authorization: Bearer <token>
```

#### Update Topic Status
```http
PUT /api/syllabus/topic-status
Authorization: Bearer <token>
Content-Type: application/json

{
  "syllabusId": "syllabus_id",
  "topicName": "Data Structures",
  "status": "completed"
}
```

### Tests

#### Generate Test
```http
POST /api/test/generate
Authorization: Bearer <token>
Content-Type: application/json

{
  "topic": "Data Structures",
  "difficulty": "intermediate",
  "questionCount": 10
}
```

#### Submit Test
```http
POST /api/test/submit
Authorization: Bearer <token>
Content-Type: application/json

{
  "testId": "test_id",
  "answers": [0, 1, 2, 0, 3, 1, 2, 0, 1, 3],
  "timeSpent": 600
}
```

#### Get Tests
```http
GET /api/test
Authorization: Bearer <token>
```

#### Get Test Details
```http
GET /api/test/:testId
Authorization: Bearer <token>
```

### Progress

#### Get Progress
```http
GET /api/progress
Authorization: Bearer <token>
```

#### Get Analytics
```http
GET /api/progress/analytics
Authorization: Bearer <token>
```

#### Mark Topic Complete
```http
POST /api/progress/topic-complete
Authorization: Bearer <token>
Content-Type: application/json

{
  "topic": "Data Structures"
}
```

#### Start Topic
```http
POST /api/progress/topic-start
Authorization: Bearer <token>
Content-Type: application/json

{
  "topic": "Algorithms"
}
```

## 🎨 User Interface

### Landing Page
- Hero section with value proposition
- Feature highlights
- How it works section
- Social proof

### Dashboard
- Readiness score display
- Quick stats (average score, tests completed, study streak)
- Weak and strong areas
- Personalized recommendations
- Quick action buttons

### Syllabus Page
- AI-generated learning path
- Topic cards with details
- Progress tracking (Start/Complete buttons)
- Learning resources with links

### Test Page
- Test generation form
- Interactive question interface
- Real-time answer selection
- Results page with detailed feedback
- Test history

### Analytics Page
- Overview statistics
- Recent test performance
- Topic-wise scores
- Weak/strong area identification
- Score trend visualization
- Personalized recommendations

## 🔒 Security Features

- **Authentication**: JWT-based with secure token storage
- **Password Security**: Bcrypt hashing with salt rounds
- **Rate Limiting**: Prevents brute force attacks
- **Input Validation**: Express-validator for request validation
- **Error Handling**: Centralized error handling middleware
- **CORS**: Configured for specific origins
- **Environment Variables**: Sensitive data in .env files

## 🧪 Testing

### Manual Testing Checklist

- [ ] User signup and login
- [ ] Generate syllabus for different roles
- [ ] Mark topics as in-progress/completed
- [ ] Generate practice tests
- [ ] Submit test answers
- [ ] View test results with explanations
- [ ] Check analytics page
- [ ] Verify dashboard updates
- [ ] Test navigation between pages
- [ ] Verify logout functionality

### Test User Flow

1. **Sign Up** → Create account with email/password
2. **Generate Syllabus** → Enter role and skill level
3. **Study Topics** → Mark topics as in-progress/completed
4. **Take Test** → Generate and complete practice test
5. **View Results** → See score, correct answers, explanations
6. **Check Analytics** → Review readiness score and recommendations
7. **Dashboard** → See overall progress and next steps

## 📈 Performance Metrics

### Readiness Score Calculation
```
Readiness Score = (Average Test Score × 0.5) + 
                  (Topics Completed × 0.3) + 
                  (Tests Completed × 0.2)
```

### Weak/Strong Area Identification
- **Weak Areas**: Topics with average score < 60%
- **Strong Areas**: Topics with average score ≥ 80%

## 🚢 Deployment

### Backend Deployment (Railway/Render/AWS)

1. Set environment variables
2. Build the application: `npm run build`
3. Start the server: `npm start`
4. Configure MongoDB Atlas IP whitelist

### Frontend Deployment (Vercel/Netlify)

1. Connect GitHub repository
2. Set environment variables
3. Deploy with automatic builds
4. Configure custom domain (optional)

### Environment Variables for Production

**Backend:**
- Update `JWT_SECRET` to a strong random value
- Set `NODE_ENV=production`
- Configure production MongoDB URI
- Update `FRONTEND_URL` to production domain

**Frontend:**
- Update `NEXT_PUBLIC_API_URL` to production backend URL

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Coding Standards

- Use TypeScript for type safety
- Follow ESLint configuration
- Write meaningful commit messages
- Add comments for complex logic
- Update documentation for new features

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Your Name** - *Initial work* - [YourGitHub](https://github.com/yourusername)

## 🙏 Acknowledgments

- OpenRouter for AI API
- MongoDB Atlas for database hosting
- Vercel for frontend hosting
- shadcn/ui for beautiful components
- The open-source community

## 📞 Support

For support, email support@prepwise.ai or open an issue on GitHub.

## 🗺️ Roadmap

### Upcoming Features
- [ ] Spaced repetition system
- [ ] Mock interview simulator
- [ ] Video tutorial integration
- [ ] Flashcard system
- [ ] Mobile app (React Native)
- [ ] Social features (share progress)
- [ ] Company-specific preparation
- [ ] Premium features
- [ ] Interview scheduling
- [ ] Peer comparison

## 📊 Project Status

**Version**: 2.0.0  
**Status**: ✅ Production Ready  
**Last Updated**: May 2026

---

**Built with ❤️ by the Prepwise AI Team**
