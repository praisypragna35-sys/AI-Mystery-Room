
const Case = require("../models/Case");
const { generateMystery } = require("../services/geminiService");

// Get one mystery case by ID
const getCaseById = async (req, res) => {
  try {
    const mysteryCase = await Case.findById(req.params.id)
      .select("-solution -hints");

    if (!mysteryCase) {
      return res.status(404).json({
        success: false,
        message: "Mystery case not found",
      });
    }

    const discoveredClues = mysteryCase.clues.filter((clue) =>
      mysteryCase.playerProgress.discoveredClueIds.includes(clue.id)
    );

    res.status(200).json({
      success: true,
      mysteryCase: {
        ...mysteryCase.toObject(),
        clues: discoveredClues,
        availableClues: mysteryCase.clues.length,
        availableClueIds: mysteryCase.clues.map(
  (clue) => clue.id
),
      },
    });
  } catch (error) {
    console.error("Error getting mystery case:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to get mystery case",
    });
  }
};
const getAllCases = async (req, res) => {
  try {
    const cases = await Case.find().select(
      "title difficulty isCompleted score createdAt"
    );

    res.status(200).json({
      success: true,
      count: cases.length,
      cases,
    });
  } catch (error) {
    console.error("Error fetching cases:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve mystery cases",
    });
  }
};

// Create a new mystery case
const createCase = async (req, res) => {
  try {
    const { premise, difficulty } = req.body;

    // Check required inputs
    if (!premise || !difficulty) {
      return res.status(400).json({
        success: false,
        message: "Please provide a premise and difficulty",
      });
    }

    // Validate difficulty
    if (!["easy", "medium", "hard"].includes(difficulty)) {
      return res.status(400).json({
        success: false,
        message: "Difficulty must be easy, medium, or hard",
      });
    }

    // Generate mystery using Gemini
    const mysteryData = await generateMystery(premise, difficulty);

    // Save mystery in MongoDB
    const newCase = await Case.create({
      ...mysteryData,
      difficulty,
    });

    // Send response without secret solution
    const safeCase = newCase.toObject();
    delete safeCase.solution;

    res.status(201).json({
      success: true,
      message: "Mystery created successfully!",
      mysteryCase: safeCase,
    });
  } catch (error) {
    console.error("Error creating mystery:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to create mystery",
    });
  }
};
// Discover a clue in a mystery case
const discoverClue = async (req, res) => {
  try {
    const { id, clueId } = req.params;

    const mysteryCase = await Case.findById(id);

    if (!mysteryCase) {
      return res.status(404).json({
        success: false,
        message: "Mystery case not found",
      });
    }

    const clueExists = mysteryCase.clues.some(
      (clue) => clue.id === clueId
    );

    if (!clueExists) {
      return res.status(404).json({
        success: false,
        message: "Clue not found",
      });
    }

    if (mysteryCase.isCompleted) {
      return res.status(400).json({
        success: false,
        message: "This mystery is already completed",
      });
    }

    if (
      mysteryCase.playerProgress.discoveredClueIds.includes(clueId)
    ) {
      return res.status(400).json({
        success: false,
        message: "You have already discovered this clue",
      });
    }

    mysteryCase.playerProgress.discoveredClueIds.push(clueId);

    await mysteryCase.save();

    const discoveredClue = mysteryCase.clues.find(
      (clue) => clue.id === clueId
    );

    res.status(200).json({
      success: true,
      message: "Clue discovered successfully!",
      clue: discoveredClue,
    });
  } catch (error) {
    console.error("Error discovering clue:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to discover clue",
    });
  }
};
// Request a hint for a mystery case
const requestHint = async (req, res) => {
  try {
    const { id } = req.params;

    const mysteryCase = await Case.findById(id);

    if (!mysteryCase) {
      return res.status(404).json({
        success: false,
        message: "Mystery case not found",
      });
    }

    if (mysteryCase.isCompleted) {
      return res.status(400).json({
        success: false,
        message: "This mystery is already completed",
      });
    }

    const hintLimit = mysteryCase.hints.length;

    if (mysteryCase.playerProgress.hintsUsed >= hintLimit) {
      return res.status(400).json({
        success: false,
        message: "You have used all available hints",
      });
    }

    const hintIndex = mysteryCase.playerProgress.hintsUsed;
    const hint = mysteryCase.hints[hintIndex];

    mysteryCase.playerProgress.hintsUsed += 1;
    mysteryCase.score = Math.max(0, mysteryCase.score - 10);

    await mysteryCase.save();

    res.status(200).json({
      success: true,
      message: "Hint provided successfully!",
      hint,
      hintsUsed: mysteryCase.playerProgress.hintsUsed,
      score: mysteryCase.score,
    });
  } catch (error) {
    console.error("Error requesting hint:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to request hint",
    });
  }
};
// Submit an accusation for a mystery case
const submitAccusation = async (req, res) => {
  try {
    const { id } = req.params;
    const { suspectId } = req.body;

    const mysteryCase = await Case.findById(id);

    if (!mysteryCase) {
      return res.status(404).json({
        success: false,
        message: "Mystery case not found",
      });
    }

    if (mysteryCase.isCompleted) {
      return res.status(400).json({
        success: false,
        message: "This mystery is already completed",
      });
    }

    const accusedSuspect = mysteryCase.suspects.find(
      (suspect) => suspect.id === suspectId
    );

    if (!accusedSuspect) {
      return res.status(404).json({
        success: false,
        message: "Suspect not found",
      });
    }
    const isCorrect =
      suspectId === mysteryCase.solution.culpritId;

    const baseScores = {
      easy: 100,
      medium: 150,
      hard: 200,
    };

    const cluePoints =
      mysteryCase.playerProgress.discoveredClueIds.length * 5;

    const hintPenalty =
      mysteryCase.playerProgress.hintsUsed * 10;

    const finalScore = isCorrect
      ? Math.max(
          0,
          baseScores[mysteryCase.difficulty] +
            cluePoints -
            hintPenalty
        )
      : 0;

    mysteryCase.accusation.suspectId = suspectId;
    mysteryCase.accusation.submittedAt = new Date();
    mysteryCase.score = finalScore;
    mysteryCase.isCompleted = true;

    await mysteryCase.save();

    res.status(200).json({
      success: true,
      message: isCorrect
        ? "Correct accusation! You solved the mystery!"
        : "Incorrect accusation! The mystery is over.",
      isCorrect,
      accusedSuspect: accusedSuspect.name,
      correctSuspect: mysteryCase.suspects.find(
        (suspect) =>
          suspect.id === mysteryCase.solution.culpritId
      ).name,
      explanation: mysteryCase.solution.explanation,
      score: finalScore,
    });
  } catch (error) {
    console.error("Error submitting accusation:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to submit accusation",
    });
  }
};

// Get the final result of a mystery case
const getCaseResult = async (req, res) => {
  try {
    const { id } = req.params;

    const mysteryCase = await Case.findById(id);

    if (!mysteryCase) {
      return res.status(404).json({
        success: false,
        message: "Mystery case not found",
      });
    }

    if (!mysteryCase.isCompleted) {
      return res.status(400).json({
        success: false,
        message: "This mystery has not been completed yet",
      });
    }

    const correctSuspect = mysteryCase.suspects.find(
      (suspect) =>
        suspect.id === mysteryCase.solution.culpritId
    );

    const accusedSuspect = mysteryCase.suspects.find(
      (suspect) =>
        suspect.id === mysteryCase.accusation.suspectId
    );

    res.status(200).json({
      success: true,
      result: {
        title: mysteryCase.title,
        isCorrect:
          mysteryCase.accusation.suspectId ===
          mysteryCase.solution.culpritId,
        accusedSuspect: accusedSuspect.name,
        correctSuspect: correctSuspect.name,
        explanation: mysteryCase.solution.explanation,
        score: mysteryCase.score,
        difficulty: mysteryCase.difficulty,
      },
    });
  } catch (error) {
    console.error("Error getting case result:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to get mystery result",
    });
  }
};
module.exports = {
  createCase,
  getAllCases,
  getCaseById,
  discoverClue,
  requestHint,
  submitAccusation,
  getCaseResult,
};