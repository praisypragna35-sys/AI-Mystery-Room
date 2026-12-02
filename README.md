# AI Mystery Room 🕵️

An AI-powered interactive detective game where players investigate mysterious cases, discover hidden clues, question suspects through evidence, and identify the culprit.

Built using React, Node.js, Express, MongoDB, and Google's Gemini AI.

## 🌐 Live Demo

**Play the game:** https://ai-mystery-room-mu-eight.vercel.app

**GitHub Repository:** https://github.com/praisypragna35-sys/AI-Mystery-Room

## ✨ Features
## 📸 Project Preview

### Home Page
![Home Page](screenshots/home.png)

### Home Page Features
![Home Features](screenshots/home-features.png)

### Mystery Clues
![Clues](screenshots/clues.png)

### Choosing a Mystery
![Choosing Mystery](screenshots/coosing-mystery.png)

### Create Mystery
![Create Mystery](screenshots/create-mystery.png.png)

### Investigation
![Investigation](screenshots/title-story-suspects.png)

### Clue Accusation
![Clue Accusation](screenshots/clues-accusation.png)

### Score
![Score](screenshots/score.png)

### Results
![Results](screenshots/results.png)

---


- **AI-Generated Mysteries:** Generate unique mystery cases using Google Gemini AI.
- **Custom Mystery Creation:** Enter your own mystery premise.
- **Ready-Made Mysteries:** Choose from predefined mystery scenarios.
- **Three Difficulty Levels:** Easy, Medium, and Hard.
- **Interactive Investigation:** Explore suspects and discover hidden clues.
- **Progressive Hints:** Request hints to help solve challenging cases.
- **Accusation System:** Select the suspect you believe is responsible.
- **Scoring System:** Earn points based on difficulty and discovered clues, with penalties for using hints.
- **Results Page:** View the correct culprit, solution explanation, and final score.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Frontend development and build tool |
| React Router | Page navigation |
| Axios | API communication |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling |
| Google Gemini AI | Mystery generation |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## 🏗️ How It Works

1. The player selects a ready-made mystery or enters a custom premise.
2. The frontend sends the premise and difficulty to the Express backend.
3. The backend communicates with Gemini AI to generate a structured mystery.
4. The generated mystery is stored in MongoDB.
5. The player investigates suspects and discovers clues.
6. The player can request hints and submit an accusation.
7. The backend checks the accusation and calculates the score.
8. The results page displays the culprit, explanation, and final score.

## 📊 Scoring System

| Difficulty | Base Points |
|---|---:|
| Easy | 100 |
| Medium | 150 |
| Hard | 200 |

Additional scoring rules:

- Each discovered clue: **+5 points**
- Each hint used: **−10 points**
- Incorrect accusation: **0 points**
- Minimum score: **0 points**

## 📁 Project Structure

```text
ai-mystery-room/
│
├── client/
│   ├── src/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   └── ...
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   └── package.json
│
├── SPEC.md
├── README.md
└── .gitignore
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/cases` | Generate a new mystery |
| GET | `/api/cases` | Retrieve all mystery cases |
| GET | `/api/cases/:id` | Retrieve a mystery |
| POST | `/api/cases/:id/clues/:clueId/discover` | Discover a clue |
| POST | `/api/cases/:id/hints` | Request a hint |
| POST | `/api/cases/:id/accuse` | Submit an accusation |
| GET | `/api/cases/:id/result` | Retrieve investigation results |

## ⚙️ Run Locally

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/praisypragna35-sys/AI-Mystery-Room.git
cd AI-Mystery-Room
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` folder:

```env
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholders with your own credentials. Never commit your `.env` file or expose your API keys.

### 4. Start the backend

From the `server` folder:

```bash
npm run dev
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

🔐 Security

API keys and database credentials are stored in environment variables.

Environment files are excluded using .gitignore.

Mystery solutions are excluded from the regular case response so players cannot see the culprit before submitting an accusation.

🚀 Deployment

Component

Platform

Frontend

Vercel

Backend

Render

Database

MongoDB Atlas

AI Integration

Google Gemini API

🎯 Project Goal

AI Mystery Room was developed as a hands-on full-stack project to explore AI integration, REST API development, database management, frontend development, and cloud deployment.

It combines interactive gameplay with AI-generated content to create a detective experience where every investigation challenges the player to think critically.

Developed as a personal portfolio project.63
