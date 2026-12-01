
async function getGeminiClient() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Gemini API key is missing!");
  }

  const { GoogleGenAI } = await import("@google/genai");

  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });
}

// Send a prompt to Gemini
async function generateText(prompt) {
  const ai = await getGeminiClient();

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: prompt,
  });

  return response.text;
}

// Generate a complete mystery case
async function generateMystery(premise, difficulty) {
  const ai = await getGeminiClient();

  const difficultySettings = {
    easy: { suspects: 3, clues: 5, hints: 2 },
    medium: { suspects: 4, clues: 7, hints: 3 },
    hard: { suspects: 5, clues: 9, hints: 3 },
  };

  const settings = difficultySettings[difficulty];

  if (!settings) {
    throw new Error("Invalid difficulty level!");
  }

  const prompt = `
You are a professional mystery novelist and detective game designer.

Create an original, realistic, challenging and logically consistent mystery.

MYSTERY PREMISE:
${premise}

DIFFICULTY:
${difficulty}

GENERATE EXACTLY:
- ${settings.suspects} suspects
- ${settings.clues} clues
- ${settings.hints} hints

SUSPECT RULES:
- Every suspect must have a unique ID, name, description and alibi.
- Give every suspect a believable motive and opportunity.
- Make all suspects appear potentially suspicious.
- Do not make the culprit obviously different from the others.

CLUE RULES:
- Every clue must have a unique ID, title and description.
- Include meaningful evidence in every clue.
- Include some misleading evidence pointing toward innocent suspects.
- Important evidence must require connecting multiple clues.
- Never directly reveal the culprit in a single clue.
- All clues together must fairly identify exactly one culprit.

LOGICAL CONSISTENCY:
- The culprit must be one of the generated suspects.
- The solution must agree with the story, timeline, alibis and clues.
- Avoid contradictory facts and impossible timelines.
- There must be enough evidence to prove the culprit's guilt.

HINT RULES:
- Generate exactly ${settings.hints} progressive hints.
- Start with subtle hints and gradually provide more guidance.
- Never directly name the culprit in a hint.

DIFFICULTY RULES:
- Easy: Straightforward evidence and simple deductions.
- Medium: Multiple plausible suspects and connected clues.
- Hard: Complex alibis, subtle contradictions and believable red herrings.

SOLUTION RULES:
- Select exactly one culprit.
- Explain the motive, method and opportunity.
- Explain how the clues prove the culprit's guilt.
- Explain why the other suspects are innocent.
- Keep the culprit and solution out of the public story.

OUTPUT REQUIREMENTS:
- Return ONLY valid JSON.
- Do not use Markdown or code fences.
- Generate exactly the requested number of suspects, clues and hints.
- Use exactly this JSON structure:

{
  "title": "Mystery title",
  "story": "Mystery introduction",
  "suspects": [
    {
      "id": "suspect_1",
      "name": "Name",
      "description": "Description",
      "alibi": "Alibi"
    }
  ],
  "clues": [
    {
      "id": "clue_1",
      "title": "Clue title",
      "description": "Clue description"
    }
  ],
  "hints": ["Hint 1"],
  "solution": {
    "culpritId": "suspect_1",
    "explanation": "Detailed solution explanation"
  }
}
`;

  let response;
  let attempts = 3;

  for (let i = 1; i <= attempts; i++) {
    try {
      console.log(`Gemini attempt ${i}...`);

      response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config: { responseMimeType: "application/json" },
      });

      break;
    } catch (error) {
      console.error(`Gemini attempt ${i} failed:`, error.message);

      if (i === attempts) {
        throw error;
      }

      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }

  return JSON.parse(response.text);
}

module.exports = {
  getGeminiClient,
  generateText,
  generateMystery,
};
