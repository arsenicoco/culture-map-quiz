import React, { useState, useEffect, useRef } from "react";
import html2canvas from "html2canvas";

// All team members' scores (percentage positions: 0 = left extreme, 100 = right extreme)
const teamData = [
  { name: "Andrea", communicating: 55, evaluating: 55, persuading: 80, leading: 20, deciding: 30, trusting: 60, disagreeing: 60, scheduling: 65 },
  { name: "Arseniy", communicating: 0, evaluating: 20, persuading: 75, leading: 0, deciding: 30, trusting: 15, disagreeing: 30, scheduling: 20 },
  { name: "Barbara", communicating: 55, evaluating: 85, persuading: 100, leading: 55, deciding: 30, trusting: 0, disagreeing: 55, scheduling: 20 },
  { name: "Alex", communicating: 40, evaluating: 55, persuading: 70, leading: 0, deciding: 55, trusting: 0, disagreeing: 30, scheduling: 60 },
  { name: "Binyam", communicating: 45, evaluating: 40, persuading: 80, leading: 40, deciding: 25, trusting: 40, disagreeing: 0, scheduling: 60 },
  { name: "Abdelrahman", communicating: 15, evaluating: 40, persuading: 65, leading: 55, deciding: 70, trusting: 15, disagreeing: 30, scheduling: 65 },
  { name: "Khaled", communicating: 55, evaluating: 85, persuading: 100, leading: 100, deciding: 50, trusting: 0, disagreeing: 70, scheduling: 60 },
  { name: "Khalil", communicating: 0, evaluating: 0, persuading: 75, leading: 0, deciding: 50, trusting: 40, disagreeing: 0, scheduling: 75 },
  { name: "Ed", communicating: 20, evaluating: 20, persuading: 0, leading: 20, deciding: 30, trusting: 40, disagreeing: 0, scheduling: 65 },
  { name: "Afaq", communicating: 55, evaluating: 55, persuading: 100, leading: 55, deciding: 50, trusting: 60, disagreeing: 60, scheduling: 60 },
  { name: "Leul", communicating: 40, evaluating: 60, persuading: 80, leading: 40, deciding: 50, trusting: 65, disagreeing: 55, scheduling: 60 },
  { name: "Omar", communicating: 40, evaluating: 40, persuading: 30, leading: 55, deciding: 30, trusting: 55, disagreeing: 55, scheduling: 75 },
  { name: "Magdy", communicating: 15, evaluating: 60, persuading: 100, leading: 20, deciding: 30, trusting: 60, disagreeing: 30, scheduling: 60 },
  { name: "Shanza", communicating: 0, evaluating: 55, persuading: 80, leading: 55, deciding: 0, trusting: 15, disagreeing: 30, scheduling: 55 },
  { name: "Rizwan", communicating: 20, evaluating: 55, persuading: 75, leading: 40, deciding: 30, trusting: 60, disagreeing: 75, scheduling: 40 },
  { name: "Mo", communicating: 55, evaluating: 60, persuading: 0, leading: 40, deciding: 70, trusting: 55, disagreeing: 55, scheduling: 60 },
  { name: "Shihata", communicating: 55, evaluating: 40, persuading: 75, leading: 40, deciding: 50, trusting: 55, disagreeing: 0, scheduling: 55 },
  { name: "Surafel", communicating: 15, evaluating: 40, persuading: 50, leading: 65, deciding: 30, trusting: 65, disagreeing: 30, scheduling: 40 },
  { name: "Tarek", communicating: 55, evaluating: 50, persuading: 75, leading: 55, deciding: 50, trusting: 55, disagreeing: 0, scheduling: 40 },
  { name: "Waleed", communicating: 55, evaluating: 55, persuading: 100, leading: 40, deciding: 50, trusting: 60, disagreeing: 70, scheduling: 35 },
  { name: "Zef", communicating: 15, evaluating: 20, persuading: 0, leading: 20, deciding: 30, trusting: 40, disagreeing: 30, scheduling: 45 },
];

const scales = [
  { id: "communicating", left: "Low-context", right: "High-context", color: "#E8A838" },
  { id: "evaluating", left: "Direct feedback", right: "Indirect feedback", color: "#5B8ECC" },
  { id: "persuading", left: "Principles-first", right: "Applications-first", color: "#7DBF7A" },
  { id: "leading", left: "Egalitarian", right: "Hierarchical", color: "#C96B6B" },
  { id: "deciding", left: "Consensual", right: "Top-down", color: "#9B79C4" },
  { id: "trusting", left: "Task-based", right: "Relationship-based", color: "#4BBFA0" },
  { id: "disagreeing", left: "Confrontational", right: "Avoids confrontation", color: "#E07B54" },
  { id: "scheduling", left: "Linear-time", right: "Flexible-time", color: "#3F9EC8" },
];

const scaleLabels = {
  communicating: "Communicating",
  evaluating: "Evaluating",
  persuading: "Persuading",
  leading: "Leading",
  deciding: "Deciding",
  trusting: "Trusting",
  disagreeing: "Disagreeing",
  scheduling: "Scheduling",
};

function computeAverages() {
  const result = {};
  scales.forEach((scale) => {
    const sum = teamData.reduce((acc, person) => acc + person[scale.id], 0);
    result[scale.id] = sum / teamData.length;
  });
  return result;
}

function computeRange() {
  const result = {};
  scales.forEach((scale) => {
    const values = teamData.map((person) => person[scale.id]);
    result[scale.id] = {
      min: Math.min(...values),
      max: Math.max(...values),
    };
  });
  return result;
}

export default function TeamMap() {
  const [visible, setVisible] = useState(false);
  const [showIndividuals, setShowIndividuals] = useState(true);
  const [hoveredPerson, setHoveredPerson] = useState(null);
  const [exporting, setExporting] = useState(false);
  const chartRef = useRef(null);

  const averages = computeAverages();
  const ranges = computeRange();

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  async function handleExport() {
    if (!chartRef.current) return;
    setExporting(true);
    try {
      const canvas = await html2canvas(chartRef.current, {
        backgroundColor: "#0D1B2A",
        scale: 2,
      });
      const link = document.createElement("a");
      link.download = "team-culture-map.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.error("Export failed:", err);
    }
    setExporting(false);
  }

  const FONT_LINK =
    "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Serif+Text&family=DM+Mono:wght@300;400&display=swap";

  return (
    <>
      <style>{`
        @import url('${FONT_LINK}');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0A1520; }
        .team-dot {
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 10px;
          height: 10px;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.2s ease;
          z-index: 3;
        }
        .team-dot:hover {
          transform: translate(-50%, -50%) scale(1.5);
          z-index: 10;
        }
        .avg-dot {
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 3px solid #0D1720;
          z-index: 5;
          transition: left 0.8s cubic-bezier(.22,.68,0,1.2);
        }
        .range-bar {
          position: absolute;
          top: 50%;
          height: 8px;
          transform: translateY(-50%);
          border-radius: 4px;
          opacity: 0.3;
          z-index: 1;
        }
        .toggle-btn {
          background: #1A2D40;
          color: #8899AA;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.1em;
          padding: 8px 16px;
          border-radius: 6px;
          border: 1px solid #2A3D52;
          cursor: pointer;
          transition: all 0.2s;
          text-transform: uppercase;
        }
        .toggle-btn:hover {
          background: #2A3D52;
          color: #E8E0D0;
        }
        .toggle-btn.active {
          background: #E8A838;
          color: #0D1720;
          border-color: #E8A838;
        }
        .export-btn {
          background: #1A5A4A;
          color: #E8E0D0;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.1em;
          padding: 8px 16px;
          border-radius: 6px;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
          text-transform: uppercase;
        }
        .export-btn:hover {
          background: #2A7A6A;
        }
        .export-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .tooltip {
          position: fixed;
          background: #1A2D40;
          border: 1px solid #2A3D52;
          padding: 8px 12px;
          border-radius: 6px;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          color: #E8E0D0;
          pointer-events: none;
          z-index: 100;
          white-space: nowrap;
        }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          background: "#0A1520",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "40px 16px",
        }}
      >
        <div style={{ width: "100%", maxWidth: 800 }}>
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 11,
                color: "#E8A838",
                letterSpacing: "0.2em",
                marginBottom: 16,
                textTransform: "uppercase",
              }}
            >
              Team Culture Map
            </div>
            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 36,
                fontWeight: 700,
                color: "#F0E8D6",
                lineHeight: 1.2,
                marginBottom: 12,
              }}
            >
              Where does the team sit?
            </div>
            <div
              style={{
                fontFamily: "'DM Serif Text', Georgia, serif",
                fontSize: 15,
                color: "#5A7080",
                lineHeight: 1.6,
              }}
            >
              Aggregate results from {teamData.length} team members
            </div>
          </div>

          {/* Controls */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 12,
              marginBottom: 32,
            }}
          >
            <button
              className={`toggle-btn ${showIndividuals ? "active" : ""}`}
              onClick={() => setShowIndividuals(!showIndividuals)}
            >
              {showIndividuals ? "Hide" : "Show"} Individual Dots
            </button>
            <button
              className="export-btn"
              onClick={handleExport}
              disabled={exporting}
            >
              {exporting ? "Exporting..." : "Export PNG"}
            </button>
          </div>

          {/* Chart */}
          <div
            ref={chartRef}
            style={{
              background: "#0D1B2A",
              border: "1px solid #1A2D40",
              borderRadius: 12,
              padding: "40px 36px",
              boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
            }}
          >
            <div style={{ marginBottom: 48, textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#F0E8D6",
                  marginBottom: 8,
                }}
              >
                Team Culture Map
              </div>
              <div
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 12,
                  color: "#6B7D8F",
                  letterSpacing: "0.12em",
                }}
              >
                {teamData.length} RESPONDENTS · BASED ON ERIN MEYER'S 8 DIMENSIONS
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {scales.map((scale, idx) => {
                const avgPct = averages[scale.id];
                const range = ranges[scale.id];
                const delay = idx * 80;

                return (
                  <div
                    key={scale.id}
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? "translateX(0)" : "translateX(-20px)",
                      transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: 12,
                        alignItems: "baseline",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'Playfair Display', Georgia, serif",
                          fontSize: 15,
                          fontWeight: 600,
                          color: "#F0E8D6",
                          letterSpacing: "0.02em",
                        }}
                      >
                        {scaleLabels[scale.id]}
                      </span>
                      <span
                        style={{
                          fontFamily: "'DM Mono', monospace",
                          fontSize: 10,
                          color: "#4A6070",
                        }}
                      >
                        Range: {Math.round(range.max - range.min)}%
                      </span>
                    </div>
                    <div style={{ position: "relative", height: 24 }}>
                      {/* Track */}
                      <div
                        style={{
                          position: "absolute",
                          top: "50%",
                          transform: "translateY(-50%)",
                          width: "100%",
                          height: 6,
                          background: "#1A2332",
                          borderRadius: 3,
                        }}
                      />

                      {/* Range bar */}
                      <div
                        className="range-bar"
                        style={{
                          left: `${range.min}%`,
                          width: `${range.max - range.min}%`,
                          background: scale.color,
                        }}
                      />

                      {/* Individual dots */}
                      {showIndividuals &&
                        teamData.map((person, i) => (
                          <div
                            key={person.name}
                            className="team-dot"
                            style={{
                              left: `${person[scale.id]}%`,
                              background: scale.color,
                              opacity: hoveredPerson === person.name ? 1 : 0.6,
                              boxShadow:
                                hoveredPerson === person.name
                                  ? `0 0 8px ${scale.color}`
                                  : "none",
                            }}
                            onMouseEnter={() => setHoveredPerson(person.name)}
                            onMouseLeave={() => setHoveredPerson(null)}
                            title={`${person.name}: ${person[scale.id]}%`}
                          />
                        ))}

                      {/* Average dot */}
                      <div
                        className="avg-dot"
                        style={{
                          left: visible ? `${avgPct}%` : "0%",
                          background: scale.color,
                          boxShadow: `0 0 12px ${scale.color}88`,
                          transitionDelay: `${delay + 200}ms`,
                        }}
                      />
                    </div>

                    {/* Labels */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginTop: 8,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'DM Mono', monospace",
                          fontSize: 10,
                          color: "#4A6070",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                        }}
                      >
                        {scale.left}
                      </span>
                      <span
                        style={{
                          fontFamily: "'DM Mono', monospace",
                          fontSize: 10,
                          color: "#4A6070",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                        }}
                      >
                        {scale.right}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div
              style={{
                marginTop: 40,
                padding: "20px 24px",
                background: "#0D1720",
                borderRadius: 8,
                borderLeft: "3px solid #E8A838",
              }}
            >
              <div
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 11,
                  color: "#E8A838",
                  letterSpacing: "0.12em",
                  marginBottom: 12,
                }}
              >
                LEGEND
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 24,
                  flexWrap: "wrap",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      background: "#E8A838",
                      border: "3px solid #0D1720",
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "'DM Serif Text', Georgia, serif",
                      fontSize: 13,
                      color: "#7A8E9C",
                    }}
                  >
                    Team Average
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: "#E8A838",
                      opacity: 0.6,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "'DM Serif Text', Georgia, serif",
                      fontSize: 13,
                      color: "#7A8E9C",
                    }}
                  >
                    Individual Score
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div
                    style={{
                      width: 30,
                      height: 8,
                      borderRadius: 4,
                      background: "#E8A838",
                      opacity: 0.3,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "'DM Serif Text', Georgia, serif",
                      fontSize: 13,
                      color: "#7A8E9C",
                    }}
                  >
                    Score Range
                  </span>
                </div>
              </div>
            </div>

            {/* Team Members List */}
            <div
              style={{
                marginTop: 24,
                padding: "20px 24px",
                background: "#0D1720",
                borderRadius: 8,
              }}
            >
              <div
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 11,
                  color: "#6B7D8F",
                  letterSpacing: "0.12em",
                  marginBottom: 12,
                }}
              >
                TEAM MEMBERS ({teamData.length})
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                }}
              >
                {teamData.map((person) => (
                  <span
                    key={person.name}
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 11,
                      color: hoveredPerson === person.name ? "#E8A838" : "#4A6070",
                      background:
                        hoveredPerson === person.name ? "#1A2D40" : "transparent",
                      padding: "4px 8px",
                      borderRadius: 4,
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={() => setHoveredPerson(person.name)}
                    onMouseLeave={() => setHoveredPerson(null)}
                  >
                    {person.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Summary */}
          <div
            style={{
              marginTop: 32,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 16,
            }}
          >
            {scales.map((scale) => {
              const avg = averages[scale.id];
              const range = ranges[scale.id];
              return (
                <div
                  key={scale.id}
                  style={{
                    background: "#0D1B2A",
                    border: "1px solid #1A2D40",
                    borderRadius: 8,
                    padding: 16,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 10,
                      color: scale.color,
                      letterSpacing: "0.1em",
                      marginBottom: 8,
                      textTransform: "uppercase",
                    }}
                  >
                    {scaleLabels[scale.id]}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: 24,
                      fontWeight: 700,
                      color: "#F0E8D6",
                      marginBottom: 4,
                    }}
                  >
                    {Math.round(avg)}%
                  </div>
                  <div
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 10,
                      color: "#4A6070",
                    }}
                  >
                    Range: {Math.round(range.min)}% – {Math.round(range.max)}%
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
