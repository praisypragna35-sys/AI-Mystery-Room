
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Investigation.css";

function Investigation() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [mystery, setMystery] = useState(null);
  const [loading, setLoading] = useState(true);
  const [discovering, setDiscovering] = useState(false);
  const [hint, setHint] = useState("");
const [gettingHint, setGettingHint] = useState(false);
const [selectedSuspect, setSelectedSuspect] = useState("");
const [accusing, setAccusing] = useState(false);

  useEffect(() => {
    const fetchMystery = async () => {
      try {
        const response = await axios.get(
          `https://ai-mystery-room-1-nfco.onrender.com/api/cases/${id}`
        );

        setMystery(response.data.mysteryCase);
      } catch (error) {
        console.error("Error fetching mystery:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMystery();
  }, [id]);

const handleDiscoverClue = async (clueId) => {
  try {
    setDiscovering(true);

    const response = await axios.post(
      `https://ai-mystery-room-1-nfco.onrender.com/api/cases/${id}/clues/${clueId}/discover`
    );

    setMystery((previous) => ({
      ...previous,
      clues: [...previous.clues, response.data.clue],
    }));

  } catch (error) {
    console.error("Error discovering clue:", error);
    alert(
      error.response?.data?.message ||
      "Could not discover this clue."
    );
  } finally {
    setDiscovering(false);
  }
};

const handleGetHint = async () => {
  try {
    setGettingHint(true);

    const response = await axios.post(
      `https://ai-mystery-room-1-nfco.onrender.com/api/cases/${id}/hints`
    );

    setHint(response.data.hint);

  } catch (error) {
    console.error("Error getting hint:", error);

    alert(
      error.response?.data?.message ||
      "Could not get a hint."
    );
  } finally {
    setGettingHint(false);
  }
};

const handleAccuse = async () => {
  if (!selectedSuspect) {
    alert("Please select a suspect first!");
    return;
  }

  try {
    setAccusing(true);

    const response = await axios.post(
      `https://ai-mystery-room-1-nfco.onrender.com/api/cases/${id}/accuse`,
      { suspectId: selectedSuspect }
    );

    console.log("Accusation Result:", response.data);

    navigate(`/result/${id}`);
  } catch (error) {
    console.error("Error submitting accusation:", error);

    alert(
      error.response?.data?.message ||
      "Could not submit your accusation."
    );
  } finally {
    setAccusing(false);
  }
};
  if (loading) {
    return <h2>Loading your mystery...</h2>;
  }

  if (!mystery) {
    return <h2>Could not load the mystery.</h2>;
  }

return (
  <div className="investigation-page">
    <div className="investigation-container">
      <h1>{mystery.title}</h1>
    <p>{mystery.story}</p>

    <h2>Suspects</h2>

    {mystery.suspects.map((suspect) => (
      <div className="investigation-card" key={suspect.id}>
        <h3>{suspect.name}</h3>
        <p>{suspect.description}</p>
        <p>Alibi: {suspect.alibi}</p>
      </div>
    ))}

    <h2>Discovered Clues</h2>

{mystery.clues.length === 0 ? (
  <p>No clues discovered yet. Start investigating!</p>
) : (
  mystery.clues.map((clue) => (
    <div className="investigation-card" key={clue.id}>
      <h3>{clue.title}</h3>
      <p>{clue.description}</p>
    </div>
  ))
)}

<p>
  Clues discovered: {mystery.clues.length} / {mystery.availableClues}
</p>
<h2>Available Clues</h2>

{mystery.availableClueIds
  .filter(
    (clueId) =>
      !mystery.clues.some((clue) => clue.id === clueId)
  )
  .map((clueId) => (
    <div className="investigation-card" key={clueId}>
      <p>Hidden Evidence</p>

      <button
        onClick={() => handleDiscoverClue(clueId)}
        disabled={discovering}
      >
        {discovering ? "Discovering..." : "Discover Clue"}
      </button>
    </div>
  ))}

<h2>Need Help?</h2>

<button
  onClick={handleGetHint}
  disabled={gettingHint}
>
  {gettingHint ? "Getting Hint..." : "Get a Hint"}
</button>

{hint && (
  <div>
    <h3>Your Hint</h3>
    <p>{hint}</p>
  </div>
)}
<h2>Make Your Accusation</h2>
<p>Who do you think committed the crime?</p>

{mystery.suspects.map((suspect) => (
  <div key={suspect.id}>
    <label>
      <input
        type="radio"
        name="suspect"
        value={suspect.id}
        checked={selectedSuspect === suspect.id}
        onChange={() => setSelectedSuspect(suspect.id)}
      />
      {suspect.name}
    </label>
  </div>
))}

<button
  onClick={handleAccuse}
  disabled={!selectedSuspect || accusing}
>
  {accusing ? "Submitting..." : "Accuse Suspect"}
</button>
      </div>
  </div>
);
}

export default Investigation;
