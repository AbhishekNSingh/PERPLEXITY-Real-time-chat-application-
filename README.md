# Perplexity - AI-Powered Real-Time Chat Application

A full-stack web application project built for **learning and portfolio purposes**. This project demonstrates the integration of real-time chat capabilities, multiple AI models, internet search, and modern web development practices.

**Status**: Learning Project | **Purpose**: Skill Development & Resume Portfolio

![Tech Stack](https://img.shields.io/badge/Node.js-Express-green) ![Frontend](https://img.shields.io/badge/React-Vite-blue) ![Database](https://img.shields.io/badge/Database-MongoDB-green) ![Real-time](https://img.shields.io/badge/Real--time-Socket.io-black)

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Learning Objectives](#-learning-objectives)
- [Skills Demonstrated](#-skills-demonstrated)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
- [Environment Configuration](#-environment-configuration)
- [Running the Application](#-running-the-application)
- [API Endpoints](#-api-endpoints)
- [Challenges & Solutions](#-challenges--solutions)
- [Key Learnings](#-key-learnings)
- [Usage Guide](#-usage-guide)
- [License](#-license)

---

## 🎯 Project Overview

This project is a **full-stack learning exercise** where I built:
- A real-time chat application with WebSocket support
- Integration with multiple AI models (Google Gemini, Mistral AI)
- Web search capabilities using Tavily API
- Complete authentication system with JWT tokens
- Email notification service using Google OAuth

**Goal**: Create a production-like application that combines modern web technologies with AI capabilities while demonstrating proficiency in full-stack development.

---

## 📚 Learning Objectives

By building this project, I aimed to master:

✅ **Backend Development**
- Express.js server architecture and routing
- RESTful API design principles
- Real-time communication with Socket.io
- MongoDB database design and queries with Mongoose
- JWT authentication and authorization
- Input validation and error handling

✅ **Frontend Development**
- React component architecture and hooks
- State management with Redux Toolkit
- Real-time data synchronization with WebSockets
- Responsive UI design with Tailwind CSS
- Client-side routing and navigation
- API integration with Axios

✅ **Full-Stack Integration**
- Frontend-backend communication
- CORS handling and security
- Environment variable management
- Data flow and state persistence
- Real-time event handling

✅ **AI & Third-Party APIs**
- LangChain for AI orchestration
- Multiple AI model integration
- Web search API integration
- Email service configuration
- OAuth authentication flow

---

## 💡 Skills Demonstrated

### Backend Skills
- ⭐ Node.js & Express.js
- ⭐ MongoDB & Mongoose ODM
- ⭐ Real-time communication (Socket.io)
- ⭐ Authentication & Authorization (JWT, Bcrypt)
- ⭐ REST API design
- ⭐ Middleware implementation
- ⭐ Error handling and validation
- ⭐ Third-party API integration

### Frontend Skills
- ⭐ React 19 & modern hooks
- ⭐ Redux Toolkit state management
- ⭐ React Router navigation
- ⭐ Tailwind CSS styling
- ⭐ Component composition
- ⭐ Axios HTTP client
- ⭐ WebSocket client integration
- ⭐ Responsive design

### Full-Stack Skills
- ⭐ MERN stack architecture
- ⭐ Database schema design
- ⭐ API endpoint planning
- ⭐ Security best practices
- ⭐ Performance optimization
- ⭐ Real-time application development
- ⭐ Environment configuration
- ⭐ Version control with Git

### Additional Skills
- ⭐ AI/ML API integration
- ⭐ Web search integration
- ⭐ Email service configuration
- ⭐ OAuth authentication flow
- ⭐ WebSocket event handling
- ⭐ Input validation and sanitization

---

## ✨ Features

### Authentication & User Management
- **User Registration & Login** - Secure authentication with JWT tokens
- **Password Hashing** - Bcrypt encryption for password security
- **JWT Token Management** - Secure session handling with tokens stored in cookies
- **User Profile Management** - Track and manage user information

### Real-Time Chat
- **WebSocket Integration** - Instant message delivery using Socket.io
- **Real-Time Notifications** - Live updates for chat events
- **Message History** - Persistent chat storage in MongoDB
- **Multi-User Support** - Handle multiple concurrent chat sessions

### AI Integration
- **Multiple AI Models** - Support for:
  - Google Gemini API
  - Mistral AI
  - LangChain integration for advanced NLP
- **AI-Powered Responses** - Generate intelligent chat responses
- **Context-Aware Processing** - Maintain conversation context

### Internet Search
- **Tavily API Integration** - Real-time web search capabilities
- **Search-Enhanced Responses** - Combine AI with current web information
- **Information Retrieval** - Fetch and process relevant search results

### Email Notifications
- **Nodemailer Integration** - Send email notifications
- **Google OAuth Integration** - Secure email sending with Google credentials
- **User Notifications** - Email alerts for important events

### Frontend Features
- **Redux State Management** - Centralized state management with Redux Toolkit
- **Responsive UI** - Tailwind CSS for beautiful, mobile-friendly design
- **Protected Routes** - Authentication-gated pages
- **Markdown Support** - Render rich text with React Markdown
- **Real-Time Chat Interface** - Instant message updates
- **Modern Routing** - React Router v7 for seamless navigation

---

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js with ES Modules
- **Framework**: Express.js 5.2.1
- **Database**: MongoDB with Mongoose ODM 9.7.2
- **Authentication**: 
  - JWT (JSON Web Tokens) - 9.0.3
  - Bcrypt - 3.0.3
- **Real-Time Communication**: Socket.io 4.8.3
- **AI & NLP**:
  - LangChain 1.5.2
  - Google Genai 2.2.0
  - Mistral AI 1.2.0
- **Web Search**: Tavily Core 0.7.6
- **Email**: Nodemailer 9.0.1
- **Validation**: 
  - Express Validator 7.3.2
  - Zod 4.4.3
- **Utilities**: 
  - CORS 2.8.6
  - Morgan (Request Logger)
  - Cookie Parser

### Frontend
- **Library**: React 19.1.1
- **Build Tool**: Vite 7.1.7
- **State Management**: Redux Toolkit 2.12.0, React Redux 9.3.0
- **HTTP Client**: Axios 1.18.1
- **Styling**: Tailwind CSS 4.3.1
- **Routing**: React Router 7.18.0
- **Real-Time**: Socket.io Client 4.8.3
- **Markdown**: React Markdown 10.1.0, Remark GFM 4.0.1
- **Linting**: ESLint 9.36.0

---

## 📁 Project Structure

```
perplexity/
├── Backend/                          # Express.js Backend
│   ├── package.json
│   ├── server.js                     # Main server entry point
│   ├── .env                          # Environment variables
│   └── src/
│       ├── app.js                    # Express app configuration
│       ├── config/
│       │   └── database.js           # MongoDB connection
│       ├── controllers/
│       │   ├── auth.controller.js    # Authentication logic
│       │   └── chat.controller.js    # Chat operations
│       ├── middleware/
│       │   └── auth.middleware.js    # JWT verification
│       ├── models/
│       │   ├── user.model.js         # User schema
│       │   ├── chat.model.js         # Chat schema
│       │   └── message.model.js      # Message schema
│       ├── routes/
│       │   ├── auth.routes.js        # Auth endpoints
│       │   └── chat.routes.js        # Chat endpoints
│       ├── services/
│       │   ├── ai.service.js         # AI model integration
│       │   ├── internet.service.js   # Tavily search service
│       │   └── mail.service.js       # Email service
│       ├── sockets/
│       │   └── server.socket.js      # Socket.io events
│       └── validators/
│           └── auth.validator.js     # Input validation
│
└── Frontend/                         # React + Vite Frontend
    ├── package.json
    ├── vite.config.js
    ├── eslint.config.js
    ├── index.html
    ├── public/                       # Static assets
    └── src/
        ├── main.jsx                  # React entry point
        ├── app/
        │   ├── App.jsx               # Main component
        │   ├── app.routes.jsx        # Route definitions
        │   ├── app.store.js          # Redux store
        │   └── index.css             # Global styles
        └── features/
            ├── auth/                 # Authentication feature
            │   ├── auth.slice.js     # Redux slice
            │   ├── components/
            │   │   └── Protected.jsx # Protected route wrapper
            │   ├── hook/
            │   │   └── useAuth.js    # Auth hooks
            │   ├── pages/
            │   │   ├── Login.jsx
            │   │   └── Register.jsx
            │   └── service/
            │       └── auth.api.js   # Auth API calls
            └── chat/                 # Chat feature
                ├── chat.slice.js     # Redux slice
                ├── hook/
                │   └── useChat.js    # Chat hooks
                ├── pages/
                │   └── Dashboard.jsx # Chat interface
                └── service/
                    ├── chat.api.js   # Chat API calls
                    ├── chat.socket.js # Socket connections
                    └── chat.slice.js  # State management
```

---

## 📦 Prerequisites

Ensure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn** (package manager)
- **MongoDB** (local or cloud instance like MongoDB Atlas)
- **Git** (for version control)

### Required API Keys
- Google Gemini API Key
- Mistral AI API Key
- Tavily API Key
- Google OAuth Credentials (for email service)

---

## 🚀 Installation & Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/perplexity.git
cd perplexity
```

### Step 2: Backend Setup

```bash
cd Backend
npm install
```

### Step 3: Frontend Setup

```bash
cd ../Frontend
npm install
```

---

## ⚙️ Environment Configuration

### Backend Environment Variables

Create a `.env` file in the `Backend` directory with the following variables:

```env
# Server Configuration
PORT=3000

# Database
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>

# JWT Authentication
JWT_SECRET=your_jwt_secret_key_here

# Google OAuth (for email service)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REFRESH_TOKEN=your_google_refresh_token
GOOGLE_USER=your_google_email@gmail.com

# AI Models
GEMINI_API_KEY=your_gemini_api_key
MISTRAL_API_KEY=your_mistral_api_key

# Web Search
TAVILY_API_KEY=your_tavily_api_key
```

### How to Obtain API Keys:

1. **MongoDB URI**: Create account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. **Gemini API Key**: Get from [Google AI Studio](https://aistudio.google.com)
3. **Mistral API Key**: Register on [Mistral AI](https://mistral.ai)
4. **Tavily API Key**: Sign up at [Tavily](https://tavily.com)
5. **Google OAuth**: Set up in [Google Cloud Console](https://console.cloud.google.com)

---

## 🎯 Running the Application

### Development Mode (Recommended for Learning)

You'll need two terminals running simultaneously:

#### Terminal 1: Backend Server
```bash
cd Backend
npm run dev
```
Server will run on `http://localhost:3000` with auto-restart on file changes

#### Terminal 2: Frontend Application
```bash
cd Frontend
npm run dev
```
Application will be accessible at `http://localhost:5173`

### Available Development Commands

**Backend**:
```bash
npm run dev      # Start with nodemon (auto-restart)
npm start        # Start production server (requires build)
```

**Frontend**:
```bash
npm run dev      # Start Vite dev server with hot reload
npm run build    # Build for production
npm run lint     # Check code quality with ESLint
npm run preview  # Preview production build locally
```

### Testing the Application

1. Open `http://localhost:5173` in your browser
2. Register a new account
3. Login with your credentials
4. Create a chat and send a message
5. See real-time responses from AI
6. Watch Socket.io in action!

---

## 🔌 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|----------------|
| POST | `/register` | Create new user account | No |
| POST | `/login` | User login with credentials | No |
| POST | `/logout` | User logout | Yes |
| GET | `/me` | Get current user profile | Yes |

### Chat Routes (`/api/chats`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|----------------|
| GET | `/` | Get all chats | Yes |
| POST | `/` | Create new chat | Yes |
| GET | `/:id` | Get chat details | Yes |
| PUT | `/:id` | Update chat | Yes |
| DELETE | `/:id` | Delete chat | Yes |
| POST | `/:id/messages` | Send message | Yes |
| GET | `/:id/messages` | Get chat messages | Yes |

### Real-Time Events (Socket.io)

| Event | Direction | Description |
|-------|-----------|-------------|
| `connect` | Server → Client | User connected |
| `disconnect` | Server → Client | User disconnected |
| `new_message` | Bidirectional | New message in chat |
| `typing` | Bidirectional | User typing indicator |
| `chat_updated` | Server → Client | Chat metadata updated |

---

## � Challenges & Solutions

### Challenge 1: Real-Time Message Synchronization
**Problem**: Messages not syncing in real-time across multiple users
**Solution**: Implemented Socket.io event emitters with proper namespacing and room management

### Challenge 2: Authentication Across WebSocket
**Problem**: Protecting WebSocket connections with JWT tokens
**Solution**: Implemented middleware to verify JWT before establishing socket connection and storing user context in socket data

### Challenge 3: Multiple AI Model Integration
**Problem**: Different API formats for Gemini and Mistral
**Solution**: Created abstraction layer in `ai.service.js` using LangChain to standardize AI model interfaces

### Challenge 4: State Management Consistency
**Problem**: Redux state getting out of sync with server state
**Solution**: Implemented socket event listeners to update Redux store in real-time and added optimistic updates

### Challenge 5: CORS Issues
**Problem**: Frontend unable to communicate with backend
**Solution**: Configured CORS middleware with specific origin, credentials, and methods

### Challenge 6: Database Schema Design
**Problem**: Designing efficient schemas for chat relationships
**Solution**: Implemented proper referencing between User → Chat → Message collections with indexes

---

## 🎓 Key Learnings

### Technical Insights
1. **Real-Time Communication**: WebSockets require careful event handling and room management
2. **State Management**: Redux works best with clear action types and normalized state structure
3. **API Integration**: Abstract third-party APIs behind service layers for flexibility
4. **Authentication**: JWT in cookies is more secure than localStorage for tokens
5. **Database Design**: Proper indexing significantly impacts query performance

### Best Practices Discovered
- Always validate input on both frontend and backend
- Separate business logic from route handlers
- Use environment variables for sensitive configuration
- Implement proper error handling and user feedback
- Keep components small and focused on single responsibility

### Development Workflow Improvements
- Used modular architecture for easier testing and scaling
- Implemented consistent naming conventions
- Separated features into logical modules with their own services
- Used Redux slices for organized state management

---

## �💬 Usage Guide

### 1. User Registration
- Navigate to `/register`
- Enter email and password
- Submit form
- Account created successfully

### 2. User Login
- Navigate to `/login`
- Enter credentials
- JWT token stored in cookies
- Redirected to dashboard

### 3. Start a Chat
- Click "New Chat" button
- Enter your message
- AI processes and responds
- See real-time responses

### 4. Chat Features
- Send text messages
- View message history
- Real-time updates via WebSocket
- AI-powered responses
- Search integration for current information
- Markdown formatting support

### 5. Settings & Profile
- Update user profile
- Manage chat preferences
- Email notification settings

---

## 📝 Code Examples

### Backend - Create Chat Controller
```javascript
// controllers/chat.controller.js
export const createChat = async (req, res) => {
  try {
    const { title } = req.body;
    const userId = req.userId;
    
    const chat = await Chat.create({
      title,
      userId,
      messages: []
    });
    
    res.status(201).json(chat);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
```

### Frontend - Chat Hook
```javascript
// features/chat/hook/useChat.js
import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';

export const useChat = () => {
  const dispatch = useDispatch();
  const chats = useSelector(state => state.chat.chats);
  
  useEffect(() => {
    dispatch(fetchChats());
  }, []);
  
  return { chats };
};
```

### Socket.io - Real-Time Messages
```javascript
// sockets/server.socket.js
export const initSocket = (server) => {
  const io = new Server(server, {
    cors: { origin: process.env.FRONTEND_URL }
  });
  
  io.on('connection', (socket) => {
    socket.on('send_message', (data) => {
      io.emit('new_message', data);
    });
  });
};
```

---

## 🔐 Security Implementations

This project demonstrates important security practices:

- **JWT Tokens**: Stored securely in HTTP-only cookies (not localStorage)
- **Password Hashing**: Bcrypt with salt rounds prevents plaintext storage
- **CORS Configuration**: Restricted to specific frontend origin
- **Environment Variables**: Sensitive data kept out of version control
- **Input Validation**: Zod schemas and Express Validator prevent injection attacks
- **Authentication Middleware**: Protected routes verify JWT before access
- **HTTP-Only Cookies**: Prevents XSS attacks accessing tokens

**Learning Point**: Security should be implemented at every layer, not as an afterthought.

---

## 📊 Database Schema

### User Model
```
{
  _id: ObjectId
  email: String (unique)
  password: String (hashed)
  name: String
  createdAt: Date
  updatedAt: Date
}
```

### Chat Model
```
{
  _id: ObjectId
  userId: ObjectId (ref: User)
  title: String
  messages: [ObjectId] (ref: Message)
  createdAt: Date
  updatedAt: Date
}
```

### Message Model
```
{
  _id: ObjectId
  chatId: ObjectId (ref: Chat)
  userId: ObjectId (ref: User)
  content: String
  sender: String (user/ai)
  createdAt: Date
}
```

---

## 🧪 Testing & Quality Assurance

Currently, manual testing is performed. For production, the following should be added:

```bash
# Backend tests (when implemented)
cd Backend
npm test

# Frontend tests (when implemented)
cd Frontend
npm test
```

**Testing Strategy**:
- Unit tests for utility functions and services
- Integration tests for API endpoints
- E2E tests for user workflows
- Load testing for Socket.io connections

---

## 🔍 Next Steps for Production-Readiness

If this project were to be productionized:

1. **Add TypeScript** - Type safety across the stack
2. **Implement Testing** - Unit and integration tests
3. **Add Logging** - Server-side request/error logging
4. **Rate Limiting** - Prevent API abuse
5. **Caching** - Reduce database queries
6. **Message Queues** - For async operations
7. **Monitoring** - Error tracking with Sentry
8. **Performance Optimization** - Code splitting, image optimization
9. **API Documentation** - Swagger/OpenAPI
10. **CI/CD Pipeline** - Automated testing and deployment

---

## 📚 Resources & Documentation

**Key Resources Used During Development**:
- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Socket.io Documentation](https://socket.io/docs/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [LangChain Documentation](https://js.langchain.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [React Router Documentation](https://reactrouter.com/)

---

## 📄 License

This project is licensed under the ISC License - see the LICENSE file for details.

---

## 🤔 FAQ

**Q: How do I get a MongoDB URI?**
A: Visit MongoDB Atlas, create a cluster, and copy the connection string from the "Connect" button.

**Q: Can I use different AI models?**
A: Yes! The code supports Gemini and Mistral. You can easily add more by extending the `ai.service.js`.

**Q: How do real-time messages work?**
A: Socket.io establishes a WebSocket connection between client and server for instant message delivery.

**Q: Is this production-ready?**
A: No, this is a learning project. It demonstrates core functionality but would need additional security, testing, and optimization for production use.

**Q: Can I extend this project?**
A: Yes! Consider adding features like: user roles, message reactions, typing indicators, file attachments, or multi-language support.

**Q: How is authentication handled?**
A: JWT tokens are generated on login and stored in HTTP-only cookies. Each protected route verifies the token via middleware.

**Q: Why separate services?**
A: Modular architecture makes the code more maintainable, testable, and follows the single responsibility principle.

---

## 👨‍💻 About This Project

This project was created as a **personal learning exercise** to:
- ✅ Understand full-stack development from database to UI
- ✅ Implement real-time features with WebSockets
- ✅ Integrate multiple third-party APIs and AI models
- ✅ Apply modern frontend and backend best practices
- ✅ Build a portfolio piece that demonstrates technical skills

**Key Achievement**: Successfully integrated 5+ external services (MongoDB, JWT, Socket.io, Google Gemini, Mistral AI, Tavily Search, and Gmail) into a single cohesive application.

---

## 📞 Questions or Feedback?

If you're reviewing this project:
- Check the [code structure](#-project-structure) for organization
- Review the [challenges](#-challenges--solutions) to understand problem-solving approach
- Look at the [key learnings](#-key-learnings) to see takeaways
- Feel free to fork and experiment!

---

## 🎉 Acknowledgments

Built with:
- **Express.js** for robust backend
- **React & Redux** for state management
- **Socket.io** for real-time features
- **LangChain** for AI orchestration
- **MongoDB** for data persistence
- **Tailwind CSS** for beautiful UI
- All open-source contributors and documentation authors

---

**Made with ❤️ for learning**

Last Updated: July 2026

