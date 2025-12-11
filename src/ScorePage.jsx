import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./QuizPage.css";

export default function ScorePage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const finalScore = state?.score ?? 0;
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    let raf;
    const duration = 1000;
    const start = performance.now();

    const animate = (time) => {
      const p = Math.min((time - start) / duration, 1);
      setDisplayScore(Math.round(p * finalScore));
      if (p < 1) raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [finalScore]);

  return (
    <div className="score-page-bg">
      <div className="score-container">
        
        <div className="score-chip">Keep Learning!</div>

        <h2 className="score-heading">Your Final score is</h2>

        <div className="score-number">
          {displayScore}
          <span className="score-percent">%</span>
        </div>

        <button className="score-restart-btn" onClick={() => navigate("/")}>
          Start Again
        </button>

      </div>
    </div>
  );
}
