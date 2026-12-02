import "./CreateMystery.css";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function CreateMystery() {
  const [premise, setPremise] = useState("");
  const [difficulty, setDifficulty] = useState("easy");
  const [isGenerating, setIsGenerating] = useState(false);
  const navigate = useNavigate();
  
const readyMadeMysteries = [
  {
    title: "The Missing Diamond",
    premise: "A priceless diamond disappears from a locked museum during a private exhibition. Five people had access to the gallery, and everyone has a secret."
  },
  {
    title: "The Mansion Murder",
    premise: "A wealthy businessman is found dead inside his locked mansion. Five family members were present that night, and each has a possible motive."
  },
  {
    title: "The Vanishing Guest",
    premise: "A hotel guest mysteriously disappears from a locked room. The security cameras show nobody entering or leaving, but someone is hiding the truth."
  },
  {
    title: "The Stolen Exam Paper",
    premise: "An important examination paper disappears from a locked college office just hours before the exam. Several students and staff members are suspects."
  },
  {
    title: "The Midnight Train Mystery",
    premise: "A valuable suitcase disappears during an overnight train journey. Six passengers have suspicious stories, but only one knows what happened."
  }
];
  const handleGenerate = async () => {
   setIsGenerating(true);
   try {
    const response = await axios.post(
      "https://ai-mystery-room-1-nfco.onrender.com/api/cases",
      {
        premise,
        difficulty,
      }
    );

    console.log("Generated Mystery:", response.data);

    const caseId = response.data.mysteryCase._id;

    navigate(`/investigation/${caseId}`);
  } catch (error) {
    console.error("Error generating mystery:", error);

    alert(
      error.response?.data?.message ||
      "Failed to generate mystery. Please try again."
    );
  }
  finally {
  setIsGenerating(false);
}
};

  return (
    <div className="create-page">
      <nav className="create-navbar">
        <h2>MYSTERY ROOM</h2>
        <span>CREATE YOUR CASE</span>
      </nav>

      <main className="create-container">
        <p className="create-label">THE INVESTIGATION BEGINS</p>

        <h1>Create Your Mystery</h1>

        <p className="create-description">
          Set the scene. Choose your challenge.
          Let the mystery unfold.
        </p>

        <div className="form-section">
            <div className="ready-mysteries">
  <label>CHOOSE A READY-MADE MYSTERY</label>

  <div className="mystery-options">
    {readyMadeMysteries.map((mystery) => (
      <button
        key={mystery.title}
        type="button"
        className={`mystery-option ${
          premise === mystery.premise ? "selected" : ""
        }`}
        onClick={() => setPremise(mystery.premise)}
      >
        {mystery.title}
      </button>
    ))}
  </div>
</div>
          <label>YOUR MYSTERY PREMISE</label>

          <textarea
            placeholder="Example: A priceless diamond disappears from a locked museum during a power outage..."
            value={premise}
            onChange={(e) => setPremise(e.target.value)}
          />

          <label>CHOOSE YOUR DIFFICULTY</label>

          <div className="difficulty-options">
            <button
              className={difficulty === "easy" ? "active" : ""}
              onClick={() => setDifficulty("easy")}
            >
              Easy
            </button>

            <button
              className={difficulty === "medium" ? "active" : ""}
              onClick={() => setDifficulty("medium")}
            >
              Medium
            </button>

            <button
              className={difficulty === "hard" ? "active" : ""}
              onClick={() => setDifficulty("hard")}
            >
              Hard
            </button>
          </div>

        <button
  className="generate-button"
  onClick={handleGenerate}
  disabled={!premise.trim() || isGenerating}
>
  {isGenerating ? "Generating Your Mystery..." : "Generate Mystery →"}
</button>
        </div>
      </main>
    </div>
  );
}

export default CreateMystery;