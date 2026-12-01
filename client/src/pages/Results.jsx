import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "./Results.css";

function Results() {
  const { id } = useParams();

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const response = await axios.get(
          `https://ai-mystery-room-1-nfco.onrender.com/api/cases/${id}/result`
        );

        setResult(response.data.result);
      } catch (error) {
        console.error("Error fetching result:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, [id]);

  if (loading) {
    return <h2>Calculating your results...</h2>;
  }

  if (!result) {
    return <h2>Could not load your results.</h2>;
  }

return (
  <div className="results-page">
    <div className="results-container">
      <h1 className="results-title">Mystery Results</h1>

      <h2 className="results-status">
        {result.isCorrect
          ? "🎉 Correct Accusation!"
          : "❌ Wrong Accusation!"}
      </h2>

      <div className="results-section">
        <h2>Case Details</h2>
        <p>{result.title}</p>
      </div>

      <div className="results-section">
        <h2>The Culprit</h2>
        <p>{result.correctSuspect}</p>
      </div>

      <div className="results-section">
        <h2>Explanation</h2>
        <p>{result.explanation}</p>
      </div>

      <div className="results-section">
        <h2>Your Score</h2>
        <p className="results-score">
          {result.score} Points
        </p>
      </div>

      <Link to="/create" className="play-again-button">
        Play Another Mystery →
      </Link>
    </div>
  </div>
);
}

export default Results;