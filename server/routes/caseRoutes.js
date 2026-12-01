const express = require("express");
const router = express.Router();

// Import controller functions
const {
  createCase,
  getAllCases,
  getCaseById,
  discoverClue,
  requestHint,
  submitAccusation,
  getCaseResult,
} = require("../controllers/caseController");
// Get the final result of a mystery case
router.get("/:id/result", getCaseResult);
// Submit an accusation
router.post("/:id/accuse", submitAccusation);
// Request a hint for a mystery case
router.post("/:id/hints", requestHint);
// Create a new mystery case
router.post("/", createCase);

// Get all mystery cases
router.get("/", getAllCases);

// Get one mystery case
router.get("/:id", getCaseById);
// Discover a clue in a mystery case
router.post("/:id/clues/:clueId/discover", discoverClue);

module.exports = router;