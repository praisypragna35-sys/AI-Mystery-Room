

import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      <nav className="navbar">
        <h2 className="logo">MYSTERY ROOM</h2>

        <Link className="nav-button" to="/create">
          Start Playing
        </Link>
      </nav>

      <main className="hero-section">
        <p className="eyebrow">YOUR NEXT MYSTERY AWAITS</p>

        <h1>
          Every Clue
          <br />
          Tells a <span>Story.</span>
        </h1>

        <p className="hero-description">
          Step into the unknown. Investigate mysterious cases,
          uncover hidden clues, question suspects, and discover
          the truth.
        </p>

        <Link className="start-button" to="/create">
          Enter the Mystery →
        </Link>

        <p className="bottom-text">
          THINK CAREFULLY. EVERY DETAIL MATTERS.
        </p>
      </main>

      <section className="features-section">
        <p className="eyebrow">THE ART OF INVESTIGATION</p>

        <h2>Become the Detective</h2>

        <p className="features-description">
          Every case hides a secret. Every suspect has a story.
          Can you uncover the truth?
        </p>

        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">🔍</span>
            <h3>AI Mysteries</h3>
            <p>
              Discover unique mystery stories generated
              by artificial intelligence.
            </p>
          </div>

          <div className="feature-card">
            <span className="feature-icon">🗝️</span>
            <h3>Hidden Clues</h3>
            <p>
              Explore evidence, examine details and
              uncover secrets hidden in every case.
            </p>
          </div>

          <div className="feature-card">
            <span className="feature-icon">⚖️</span>
            <h3>Detective Challenges</h3>
            <p>
              Question the suspects, make your accusation
              and test your detective skills.
            </p>
          </div>
        </div>

        <Link className="start-button feature-button" to="/create">
          Begin Your Investigation →
        </Link>
      </section>
    </div>
  );
}

export default Home;
