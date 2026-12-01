
const mongoose = require("mongoose");

// Suspect structure
const suspectSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  alibi: {
    type: String,
    required: true,
  },
});

// Clue structure
const clueSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});

// Main mystery case structure
const caseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    story: {
      type: String,
      required: true,
    },

    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      required: true,
    },

    suspects: {
      type: [suspectSchema],
      required: true,
    },

    clues: {
      type: [clueSchema],
      required: true,
    },

    hints: {
      type: [String],
      default: [],
    },

    // Secret solution: never send this directly to the frontend
    solution: {
      culpritId: {
        type: String,
        required: true,
      },
      explanation: {
        type: String,
        required: true,
      },
    },

    playerProgress: {
      discoveredClueIds: {
        type: [String],
        default: [],
      },
      hintsUsed: {
        type: Number,
        default: 0,
      },
    },

    accusation: {
      suspectId: {
        type: String,
        default: null,
      },
      submittedAt: {
        type: Date,
        default: null,
      },
    },

    score: {
      type: Number,
      default: 0,
      min: 0,
    },

    isCompleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Case = mongoose.model("Case", caseSchema);

module.exports = Case;
