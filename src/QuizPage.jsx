import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./QuizPage.css";
import paw from "./assets/paw.gif";
import bol from "./assets/bol.png";
import next from "./assets/next.png";
import prev from "./assets/prev.png";

const QUESTIONS = [
  {
    title: "1. What sound does a cat make?",
    options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink"],
    correctIndex: 1,
  },
  {
    title: "2. How many stars are in the sky?",
    options: ["Two", "Infinite", "One Hundred"],
    correctIndex: 1,
  },
  {
    title: "3. What color are bananas?",
    options: ["Blue", "Yellow", "Red"],
    correctIndex: 1,
  },
  {
    title: "4. Which animal says 'Oink'?",
    options: ["Dog", "Cat", "Pig"],
    correctIndex: 2,
  },
];

export default function QuizPage() {
  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(null));
  const [fadeClass, setFadeClass] = useState("fade-in");

  const total = QUESTIONS.length;
  const question = QUESTIONS[currentQuestion];
  const isFirst = currentQuestion === 0;
  const isLast = currentQuestion === total - 1;

  useEffect(() => {
    setFadeClass("fade-in");
  }, [currentQuestion]);

  const handleOptionClick = (index) => {
    setAnswers((prev) => {
      const copy = [...prev];
      copy[currentQuestion] = index;
      return copy;
    });
  };

  const handleNext = () => {
    if (!isLast) {
      setFadeClass("fade-out");
      setTimeout(() => setCurrentQuestion((q) => q + 1), 200);
    }
  };

  const handlePrev = () => {
    if (!isFirst) {
      setFadeClass("fade-out");
      setTimeout(() => setCurrentQuestion((q) => q - 1), 200);
    }
  };

  const handleSubmit = () => {
    let correct = 0;
    QUESTIONS.forEach((q, i) => {
      if (answers[i] === q.correctIndex) correct++;
    });

    const percentage = Math.round((correct / total) * 100);
    navigate("/score", { state: { score: percentage } });
  };

  return (
    <div className="outer-bg">
      <div className="outer-box">
        <div className="quiz-card">
          {/* Heading */}
          <h1 className="qp-heading">Test Your Knowledge</h1>

          {/* Subheading */}
          <p className="qp-subheading">Answer all questions to see your results</p>

          {/* 4-part progress bars */}
          <div className="qp-multi-bars">
            {QUESTIONS.map((_, i) => {
              let fillWidth = 0;

              if (i < currentQuestion) {
                fillWidth = 100; // previous questions fully filled
              } else if (i === currentQuestion) {
                fillWidth = 80; // current question 80%
              } else {
                fillWidth = 0; // future questions empty
              }

              return (
                <div key={i} className="qp-bar-segment">
                  <div
                    className="qp-bar-segment-fill"
                    style={{ width: `${fillWidth}%` }}
                  />
                </div>
              );
            })}
          </div>

          {/* Question */}
          <div className={`qp-question-box ${fadeClass}`}>{question.title}</div>

          {/* Options */}
          <div className={`qp-options ${fadeClass}`}>
            {question.options.map((op, index) => (
              <button
                key={index}
                className={
                  answers[currentQuestion] === index
                    ? "qp-option qp-option-selected"
                    : "qp-option"
                }
                onClick={() => handleOptionClick(index)}
              >
                {op}
              </button>
            ))}
          </div>

          {/* Navigation */}
          <div className="qp-nav-row">
            {!isLast ? (
              <>
                {/* Prev */}
                <button
                  className={`qp-nav-btn prev ${isFirst ? "disabled-prev" : ""}`}
                  onClick={handlePrev}
                >
                  <img src={prev} className="nav-icon" alt="Prev" />
                </button>

                {/* Next */}
                <button className="qp-nav-btn" onClick={handleNext}>
                  <img src={next} className="nav-icon" alt="Next" />
                </button>
              </>
            ) : (
              <button className="qp-submit-btn" onClick={handleSubmit}>
                Submit
              </button>
            )}
          </div>

          {/* Paw & Best of luck ONLY on Q1 */}
          {currentQuestion === 0 && (
            <>
              <img src={paw} alt="Paw" className="paw-img" />
              <img src={bol} alt="Best of Luck" className="bol-img" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
