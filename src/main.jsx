import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import CultureMapQuiz from "../culture-map-quiz.jsx";
import TeamMap from "./TeamMap.jsx";

function App() {
  const [view, setView] = useState("quiz"); // 'quiz' or 'team'

  return (
    <div>
      {/* Navigation */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          background: "#0A1520",
          borderBottom: "1px solid #1A2D40",
          padding: "12px 24px",
          display: "flex",
          justifyContent: "center",
          gap: 16,
          zIndex: 1000,
        }}
      >
        <button
          onClick={() => setView("quiz")}
          style={{
            background: view === "quiz" ? "#E8A838" : "#1A2D40",
            color: view === "quiz" ? "#0D1720" : "#8899AA",
            fontFamily: "'DM Mono', monospace",
            fontSize: 11,
            letterSpacing: "0.1em",
            padding: "8px 16px",
            borderRadius: 6,
            border: view === "quiz" ? "none" : "1px solid #2A3D52",
            cursor: "pointer",
            textTransform: "uppercase",
            transition: "all 0.2s",
          }}
        >
          Take Quiz
        </button>
        <button
          onClick={() => setView("team")}
          style={{
            background: view === "team" ? "#E8A838" : "#1A2D40",
            color: view === "team" ? "#0D1720" : "#8899AA",
            fontFamily: "'DM Mono', monospace",
            fontSize: 11,
            letterSpacing: "0.1em",
            padding: "8px 16px",
            borderRadius: 6,
            border: view === "team" ? "none" : "1px solid #2A3D52",
            cursor: "pointer",
            textTransform: "uppercase",
            transition: "all 0.2s",
          }}
        >
          Team Map
        </button>
      </nav>

      {/* Content with top padding for fixed nav */}
      <div style={{ paddingTop: 60 }}>
        {view === "quiz" ? <CultureMapQuiz /> : <TeamMap />}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
