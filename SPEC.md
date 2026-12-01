# AI MYSTERY ROOM
## Project Specification Document (SPEC.md)
# AI MYSTERY ROOM
## Project Specification Document (SPEC.md)

### 1. Project Overview
AI Mystery Room is an interactive mystery-solving game powered by Google's Gemini AI.

Players receive a mystery story, investigate suspects, discover clues, request hints, and identify the culprit. At the end, the game reveals the correct answer, explanation, and player's score.

### 2. Project Objectives
- Generate unique mysteries using Gemini AI.
- Allow players to investigate suspects and clues.
- Provide hints based on the mystery.
- Support three difficulty levels.
- Calculate scores accurately.
- Provide an engaging and responsive user interface.

### 3. Technology Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios

**Backend**
- Node.js
- Express.js
- Google Gemini API
- Zod for validation

**Database**
- MongoDB Atlas
- Mongoose

### 4. Difficulty Levels

| Difficulty | Suspects | Clues | Hints |
|---|---:|---:|---:|
| Easy | 3 | 5 | 2 |
| Medium | 4 | 7 | 3 |
| Hard | 5 | 9 | 3 |

### 5. Main Features
1. Create a mystery using a user-provided premise and difficulty.
2. Generate a mystery story using Gemini.
3. Display suspects and their descriptions.
4. Allow players to discover clues.
5. Allow players to request limited hints.
6. Allow players to accuse a suspect.
7. Reveal the correct culprit and explanation after accusation.
8. Calculate and display the final score.
9. Allow players to start a new mystery.

### 6. User Flow
1. Player opens the Home Page.
2. Player selects Create Mystery.
3. Player enters a premise and difficulty.
4. Gemini generates the mystery.
5. Player enters the Investigation Room.
6. Player investigates suspects and discovers clues.
7. Player requests hints when needed.
8. Player submits an accusation.
9. The game displays the result and score.
10. Player can start another mystery.

### 7. Application Pages

**Home Page**
- Project title and introduction.
- Start Mystery button.
- Game instructions.

**Create Mystery Page**
- Mystery premise input.
- Difficulty selection.
- Generate Mystery button.

**Investigation Room**
- Mystery story.
- Suspect cards.
- Clue discovery section.
- Hint button.
- Accusation button.

**Accusation Page**
- Display suspects.
- Allow the player to select one suspect.
- Submit accusation.

**Results Page**
- Correct or incorrect result.
- Actual culprit.
- Explanation.
- Final score.
- Play Again button.

### 8. Backend API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/cases | Generate a mystery |
| GET | /api/cases/:id | Retrieve a mystery |
| POST | /api/cases/:id/clues/:clueId/discover | Discover a clue |
| POST | /api/cases/:id/hints | Request a hint |
| POST | /api/cases/:id/accuse | Submit accusation |
| GET | /api/cases/:id/result | Retrieve final result |

### 9. Database Design

Create a Case model using Mongoose.

It should contain:

- Mystery title.
- Mystery story.
- Difficulty.
- Suspects.
- Clues.
- Hints.
- Player progress.
- Accusation.
- Score.
- Correct culprit and solution.

The correct culprit and solution must remain private on the backend until the player submits an accusation.

### 10. Gemini AI Integration

Gemini will generate:
- Mystery title and story.
- Suspects and their descriptions.
- Clues.
- Hints.
- Correct culprit.
- Final explanation.

The backend must validate Gemini's structured response before saving it.

The mystery must be logically consistent. The clues should support the actual solution.

### 11. Scoring System

**Base score for correct accusation:**

| Difficulty | Base Score |
|---|---:|
| Easy | 100 |
| Medium | 150 |
| Hard | 200 |

**Additional scoring:**
- Each discovered clue: +5 points.
- Each hint used: -10 points.
- Incorrect accusation: 0 base points.
- Minimum final score: 0.

**Formula:**

Final Score = Base Score + (Discovered Clues × 5) − (Hints Used × 10)

All score calculations must happen on the backend.

### 12. Security Requirements
- Store Gemini API key in the backend `.env` file.
- Never expose API keys in frontend code.
- Keep the correct culprit and solution hidden.
- Validate all incoming requests.
- Prevent players from discovering the same clue repeatedly for extra points.
- Validate accusations and scoring on the backend.

### 13. Error Handling
The application should handle:
- Invalid mystery input.
- Gemini API errors.
- Database connection errors.
- Invalid suspect selection.
- Missing mystery IDs.
- Already discovered clues.
- Hint limits reached.

Display understandable error messages to players.

### 14. Environment Variables

Backend `.env`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
CLIENT_URL=http://localhost:5173
```

Never upload `.env` to GitHub.

### 15. Deployment
- Database: MongoDB Atlas.
- Backend: A suitable Node.js hosting provider.
- Frontend: Vercel.
- Source code: GitHub.

### 16. Acceptance Criteria
The project is considered complete when:

- Players can create mysteries.
- All three difficulty levels work.
- Suspects and clues are displayed correctly.
- Players can discover clues and request hints.
- Players can submit accusations.
- The correct solution stays hidden until accusation.
- The backend calculates scores correctly.
- Results display the culprit and explanation.
- The application works on the deployed website.

### 17. Final Deliverables
1. Complete React frontend.
2. Complete Node.js and Express backend.
3. MongoDB database integration.
4. Gemini AI integration.
5. Working mystery game.
6. GitHub repository.
7. Deployed application URL.
8. README documentation.
