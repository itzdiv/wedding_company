// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import QuizPage from "./QuizPage";
import ScorePage from "./ScorePage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<QuizPage />} />
        <Route path="/score" element={<ScorePage />} />
      </Routes>
    </Router>
  );
}
