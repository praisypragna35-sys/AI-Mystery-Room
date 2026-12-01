import "./CreateMystery.css";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function CreateMystery() {
  const [premise, setPremise] = useState("");
  const [difficulty, setDifficulty] = useState("easy");
  const navigate = useNavigate();

  const handleGenerate = async () => {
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
            disabled={!premise.trim()}
          >
            Generate Mystery →
          </button>
        </div>
      </main>
    </div>
  );
}

export default CreateMystery;