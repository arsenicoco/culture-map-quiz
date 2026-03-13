import { useState, useEffect, useRef } from "react";
import html2canvas from "html2canvas";

const questions = [
  // 1. COMMUNICATING (Low-context vs High-context) — higher = high-context
  {
    scale: "communicating",
    text: "When you have something critical to say to a colleague, you tend to:",
    options: [
      {
        label: "Say it directly and plainly — they need to hear it clearly",
        value: 1,
      },
      {
        label: "Frame it diplomatically, but still make the point explicitly",
        value: 3,
      },
      {
        label:
          "Hint at it or bring it up indirectly, expecting them to read between the lines",
        value: 5,
      },
    ],
  },
  {
    scale: "communicating",
    text: "After a meeting, a colleague says 'That's an interesting idea.' You interpret this as:",
    options: [
      {
        label: "Genuine interest — they would say 'no' if they meant it",
        value: 1,
      },
      {
        label: "Polite but uncertain — hard to tell without follow-up",
        value: 3,
      },
      {
        label:
          "Probably a soft 'no' — the real message is in the tone, not the words",
        value: 5,
      },
    ],
  },
  {
    scale: "communicating",
    text: "Good communication means:",
    options: [
      {
        label:
          "Clarity above all — the message should be explicit and unambiguous",
        value: 1,
      },
      { label: "A balance between being clear and reading the room", value: 3 },
      {
        label:
          "Knowing when NOT to say something aloud — context does the work",
        value: 5,
      },
    ],
  },

  // 2. EVALUATING (Direct negative feedback vs Indirect) — higher = indirect
  {
    scale: "evaluating",
    text: "Your manager gives you feedback by listing everything that went wrong before anything went right. You feel:",
    options: [
      {
        label:
          "Relieved — you prefer clear, honest critique with no sugar-coating",
        value: 1,
      },
      { label: "Okay, though a little balance would be welcome", value: 3 },
      {
        label:
          "Demotivated — negative feedback should always be cushioned carefully",
        value: 5,
      },
    ],
  },
  {
    scale: "evaluating",
    text: "When giving feedback to a peer on a poor-quality piece of work, you:",
    options: [
      {
        label:
          "Tell them directly: 'This needs significant rework, here's why'",
        value: 1,
      },
      {
        label: "Acknowledge what worked, then point to the main issues clearly",
        value: 3,
      },
      {
        label:
          "Focus on the positives and hint at areas to 'polish', avoiding harsh language",
        value: 5,
      },
    ],
  },
  {
    scale: "evaluating",
    text: "In your experience, the most professional way to critique someone's idea in public is to:",
    options: [
      {
        label:
          "State your disagreement clearly and explain exactly why it won't work",
        value: 1,
      },
      {
        label: "Ask questions that lead them to see the flaws themselves",
        value: 3,
      },
      {
        label:
          "Praise the effort, then raise concerns very gently or privately afterwards",
        value: 5,
      },
    ],
  },

  // 3. PERSUADING (Principles-first vs Applications-first) — higher = applications
  {
    scale: "persuading",
    text: "When pitching a new idea to a skeptical audience, you start with:",
    options: [
      {
        label:
          "The theoretical framework and underlying logic — 'Why this is fundamentally sound'",
        value: 1,
      },
      { label: "A brief rationale followed by a concrete example", value: 3 },
      {
        label:
          "A real-world case study or working prototype — 'Look, here's what it does'",
        value: 5,
      },
    ],
  },
  {
    scale: "persuading",
    text: "You're more convinced by an argument that:",
    options: [
      {
        label:
          "Builds from first principles with airtight logic — even without examples",
        value: 1,
      },
      { label: "Mixes theory and practice in roughly equal measure", value: 3 },
      {
        label:
          "Shows concrete results, data, or demos — theory follows if needed",
        value: 5,
      },
    ],
  },

  // 4. LEADING (Egalitarian vs Hierarchical) — higher = hierarchical
  {
    scale: "leading",
    text: "In your ideal workplace, the relationship between manager and team member is:",
    options: [
      {
        label: "Peer-like — the manager facilitates but shouldn't dominate",
        value: 1,
      },
      {
        label: "Collaborative but with the manager having a final say",
        value: 3,
      },
      {
        label:
          "Clearly structured — authority is respected and the chain of command matters",
        value: 5,
      },
    ],
  },
  {
    scale: "leading",
    text: "A junior employee challenges the CEO's decision in an all-hands meeting. You think:",
    options: [
      {
        label:
          "Good — that's healthy debate. The best idea wins regardless of rank",
        value: 1,
      },
      {
        label: "Depends on how it's done — tone and framing matter a lot",
        value: 3,
      },
      {
        label:
          "Inappropriate — there are better channels to raise disagreements",
        value: 5,
      },
    ],
  },
  {
    scale: "leading",
    text: "On a new team, how quickly do you address your manager by their first name?",
    options: [
      {
        label: "Immediately — titles feel unnecessary and create distance",
        value: 1,
      },
      { label: "Once they suggest it or after a few interactions", value: 3 },
      {
        label:
          "Only when explicitly invited, and I might still prefer using a title",
        value: 5,
      },
    ],
  },

  // 5. DECIDING (Consensual vs Top-down) — higher = top-down
  {
    scale: "deciding",
    text: "The best decisions are made when:",
    options: [
      {
        label:
          "Everyone affected is consulted and buy-in is reached before moving forward",
        value: 1,
      },
      {
        label: "Key stakeholders are heard, then a leader makes the call",
        value: 3,
      },
      {
        label:
          "Someone with authority makes a clear call — speed and clarity beat consensus",
        value: 5,
      },
    ],
  },
  {
    scale: "deciding",
    text: "A decision was made without consulting you, though it affects your work. You feel:",
    options: [
      {
        label: "Frustrated — I should have been included in the process",
        value: 1,
      },
      {
        label: "Slightly bothered, but it depends on the urgency and context",
        value: 3,
      },
      {
        label: "Fine — not every decision needs a committee; I'll adapt",
        value: 5,
      },
    ],
  },

  // 6. TRUSTING (Task-based vs Relationship-based) — higher = relationship
  {
    scale: "trusting",
    text: "You've just been introduced to a new business partner. Trust begins when:",
    options: [
      {
        label:
          "They deliver reliably on early commitments — track record builds trust",
        value: 1,
      },
      {
        label:
          "Both professional reliability and some personal rapport are established",
        value: 3,
      },
      {
        label:
          "You've spent real personal time together — meals, conversations, shared experiences",
        value: 5,
      },
    ],
  },
  {
    scale: "trusting",
    text: "After a falling-out with a colleague, you:",
    options: [
      {
        label:
          "Reset quickly — the relationship is professional; past issues don't carry over to new tasks",
        value: 1,
      },
      {
        label:
          "Take some time, but can rebuild once the professional issue is resolved",
        value: 3,
      },
      {
        label:
          "Find it very hard to fully trust them again — trust is deep and hard to repair",
        value: 5,
      },
    ],
  },
  {
    scale: "trusting",
    text: "Small talk and socializing with colleagues before a business meeting feels:",
    options: [
      {
        label: "Like a pleasant extra — the real work is the meeting itself",
        value: 1,
      },
      { label: "Useful for building rapport over time", value: 3 },
      {
        label:
          "Essential — relationships must be warm before business is effective",
        value: 5,
      },
    ],
  },

  // 7. DISAGREEING (Confrontational vs Avoids confrontation) — higher = avoids
  {
    scale: "disagreeing",
    text: "In a team meeting where you strongly disagree with a proposal, you:",
    options: [
      {
        label:
          "Speak up immediately and challenge it — productive conflict is healthy",
        value: 1,
      },
      {
        label: "Raise your concern carefully, watching the mood in the room",
        value: 3,
      },
      {
        label:
          "Stay quiet in the meeting and address it through back-channels later",
        value: 5,
      },
    ],
  },
  {
    scale: "disagreeing",
    text: "You see two colleagues in a heated public argument over a project approach. You think:",
    options: [
      {
        label:
          "Healthy — this is how good ideas get stress-tested and teams make better decisions",
        value: 1,
      },
      {
        label: "Uncomfortable, but sometimes necessary to clear the air",
        value: 3,
      },
      {
        label: "This could damage the team — disagreements should stay private",
        value: 5,
      },
    ],
  },

  // 8. SCHEDULING (Linear-time vs Flexible-time) — higher = flexible
  {
    scale: "scheduling",
    text: "A meeting is scheduled for 10:00am. A colleague arrives at 10:12 with no apology. You feel:",
    options: [
      {
        label:
          "Disrespected — punctuality signals whether someone values your time",
        value: 1,
      },
      {
        label:
          "Mildly annoyed, but it depends on context and how often it happens",
        value: 3,
      },
      {
        label:
          "Unbothered — schedules are flexible guidelines, not hard contracts",
        value: 5,
      },
    ],
  },
  {
    scale: "scheduling",
    text: "Midway through a project, new information significantly changes the scope. You:",
    options: [
      {
        label:
          "Feel real tension — the plan was agreed; changes need a formal process",
        value: 1,
      },
      {
        label: "Adapt, but want clear documentation and a revised plan quickly",
        value: 3,
      },
      {
        label:
          "Embrace it — flexibility is a feature, not a bug; plans should evolve",
        value: 5,
      },
    ],
  },
  {
    scale: "scheduling",
    text: "Your ideal work style is:",
    options: [
      {
        label:
          "One focused task at a time, fully completed before moving to the next",
        value: 1,
      },
      {
        label:
          "Structured but with room to handle interruptions and parallel threads",
        value: 3,
      },
      {
        label:
          "Juggling multiple things simultaneously — you thrive in fluid, dynamic environments",
        value: 5,
      },
    ],
  },
];

const scales = [
  {
    id: "communicating",
    left: "Low-context",
    right: "High-context",
    color: "#E8A838",
  },
  {
    id: "evaluating",
    left: "Direct feedback",
    right: "Indirect feedback",
    color: "#5B8ECC",
  },
  {
    id: "persuading",
    left: "Principles-first",
    right: "Applications-first",
    color: "#7DBF7A",
  },
  {
    id: "leading",
    left: "Egalitarian",
    right: "Hierarchical",
    color: "#C96B6B",
  },
  { id: "deciding", left: "Consensual", right: "Top-down", color: "#9B79C4" },
  {
    id: "trusting",
    left: "Task-based",
    right: "Relationship-based",
    color: "#4BBFA0",
  },
  {
    id: "disagreeing",
    left: "Confrontational",
    right: "Avoids confrontation",
    color: "#E07B54",
  },
  {
    id: "scheduling",
    left: "Linear-time",
    right: "Flexible-time",
    color: "#3F9EC8",
  },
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

function computeScores(answers) {
  const sums = {};
  const counts = {};
  scales.forEach((s) => {
    sums[s.id] = 0;
    counts[s.id] = 0;
  });
  questions.forEach((q, i) => {
    if (answers[i] !== undefined) {
      sums[q.scale] += answers[i];
      counts[q.scale]++;
    }
  });
  const result = {};
  scales.forEach((s) => {
    result[s.id] = counts[s.id] > 0 ? sums[s.id] / counts[s.id] : 3;
  });
  return result;
}

function ProgressBar({ current, total }) {
  const pct = Math.round((current / total) * 100);
  return (
    <div style={{ marginBottom: 32 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 8,
          fontFamily: "'DM Mono', monospace",
          fontSize: 11,
          color: "#8899AA",
          letterSpacing: "0.1em",
        }}
      >
        <span>
          QUESTION {current} OF {total}
        </span>
        <span>{pct}%</span>
      </div>
      <div style={{ height: 3, background: "#1A2332", borderRadius: 2 }}>
        <div
          style={{
            height: "100%",
            width: `${pct}%`,
            background: "linear-gradient(90deg, #E8A838, #F4C87A)",
            borderRadius: 2,
            transition: "width 0.4s ease",
          }}
        />
      </div>
    </div>
  );
}

function ScaleChart({ scores, chartRef }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      ref={chartRef}
      style={{ background: "#0D1B2A", padding: "32px 24px", borderRadius: 12 }}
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
          Your Culture Map
        </div>
        <div
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 12,
            color: "#6B7D8F",
            letterSpacing: "0.12em",
          }}
        >
          BASED ON ERIN MEYER'S 8 DIMENSIONS
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        {scales.map((scale, idx) => {
          const raw = scores[scale.id] ?? 3;
          const pct = ((raw - 1) / 4) * 100;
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
                  marginBottom: 10,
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
              </div>
              <div style={{ position: "relative" }}>
                {/* Track */}
                <div
                  style={{
                    height: 6,
                    background: "#1A2332",
                    borderRadius: 3,
                    position: "relative",
                  }}
                >
                  {/* Filled portion */}
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      height: "100%",
                      width: visible ? `${pct}%` : "0%",
                      background: `linear-gradient(90deg, ${scale.color}44, ${scale.color})`,
                      borderRadius: 3,
                      transition: `width 0.8s cubic-bezier(.22,.68,0,1.2) ${delay + 200}ms`,
                    }}
                  />
                  {/* Dot */}
                  <div
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: visible ? `${pct}%` : "0%",
                      transform: "translate(-50%, -50%)",
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      background: scale.color,
                      boxShadow: `0 0 12px ${scale.color}88`,
                      border: "2px solid #0D1720",
                      transition: `left 0.8s cubic-bezier(.22,.68,0,1.2) ${delay + 200}ms`,
                      zIndex: 2,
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
            </div>
          );
        })}
      </div>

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
            marginBottom: 8,
          }}
        >
          NOTE
        </div>
        <div
          style={{
            fontFamily: "'DM Serif Text', Georgia, serif",
            fontSize: 14,
            color: "#7A8E9C",
            lineHeight: 1.7,
          }}
        >
          This is a personal preference snapshot — not a national average. Erin
          Meyer's Culture Map places countries on these scales based on cultural
          patterns, but individuals vary widely. Use this to reflect on your own
          tendencies and communication style.
        </div>
      </div>
    </div>
  );
}

export default function CultureMapQuiz() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [done, setDone] = useState(false);
  const [scores, setScores] = useState(null);
  const [started, setStarted] = useState(false);
  const [exporting, setExporting] = useState(false);
  const chartRef = useRef(null);

  async function handleExport() {
    if (!chartRef.current) return;
    setExporting(true);
    try {
      const canvas = await html2canvas(chartRef.current, {
        backgroundColor: "#0D1B2A",
        scale: 2,
      });
      const link = document.createElement("a");
      link.download = "culture-map-results.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.error("Export failed:", err);
    }
    setExporting(false);
  }

  const q = questions[current];
  const total = questions.length;

  function handleSelect(val) {
    if (animating) return;
    setSelected(val);
  }

  function handleNext() {
    if (selected === null) return;
    const newAnswers = { ...answers, [current]: selected };
    setAnswers(newAnswers);
    setAnimating(true);
    setTimeout(() => {
      if (current + 1 >= total) {
        setScores(computeScores(newAnswers));
        setDone(true);
      } else {
        setCurrent((c) => c + 1);
        setSelected(null);
      }
      setAnimating(false);
    }, 250);
  }

  const FONT_LINK =
    "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Serif+Text&family=DM+Mono:wght@300;400&display=swap";

  return (
    <>
      <style>{`
        @import url('${FONT_LINK}');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0A1520; }
        .cq-option {
          background: #101E2E;
          border: 1px solid #1D2D40;
          border-radius: 8px;
          padding: 18px 22px;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s, transform 0.15s;
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }
        .cq-option:hover {
          border-color: #3A5068;
          background: #132030;
          transform: translateX(4px);
        }
        .cq-option.selected {
          border-color: #E8A838;
          background: #1A2530;
        }
        .cq-btn {
          background: #E8A838;
          color: #0A1520;
          border: none;
          border-radius: 6px;
          padding: 14px 32px;
          font-family: 'DM Mono', monospace;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.12em;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s, opacity 0.2s;
          text-transform: uppercase;
        }
        .cq-btn:hover:not(:disabled) {
          background: #F4C87A;
          transform: translateY(-1px);
        }
        .cq-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }
        .cq-start-btn {
          background: transparent;
          border: 1px solid #E8A838;
          color: #E8A838;
          border-radius: 6px;
          padding: 16px 40px;
          font-family: 'DM Mono', monospace;
          font-size: 13px;
          letter-spacing: 0.15em;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
          text-transform: uppercase;
        }
        .cq-start-btn:hover {
          background: #E8A838;
          color: #0A1520;
        }
        .fade-in { animation: fadeIn 0.35s ease forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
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
        <div style={{ width: "100%", maxWidth: 640 }}>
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
              Culture Map Assessment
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
              Where do you sit
              <br />
              on the map?
            </div>
            <div
              style={{
                fontFamily: "'DM Serif Text', Georgia, serif",
                fontSize: 15,
                color: "#5A7080",
                lineHeight: 1.6,
              }}
            >
              Based on Erin Meyer's <em>The Culture Map</em> — 8 dimensions of
              professional behavior across cultures
            </div>
          </div>

          {/* Card */}
          <div
            style={{
              background: "#0D1B2A",
              border: "1px solid #1A2D40",
              borderRadius: 12,
              padding: "40px 36px",
              boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
            }}
          >
            {!started ? (
              <div style={{ textAlign: "center" }} className="fade-in">
                <div style={{ marginBottom: 32 }}>
                  {scales.map((s) => (
                    <div
                      key={s.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        marginBottom: 10,
                        justifyContent: "flex-start",
                      }}
                    >
                      <div
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          background: s.color,
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontFamily: "'DM Mono', monospace",
                          fontSize: 12,
                          color: "#4A6070",
                        }}
                      >
                        {scaleLabels[s.id]}
                      </span>
                      <span
                        style={{
                          fontFamily: "'DM Mono', monospace",
                          fontSize: 10,
                          color: "#2E4050",
                        }}
                      >
                        ·
                      </span>
                      <span
                        style={{
                          fontFamily: "'DM Mono', monospace",
                          fontSize: 10,
                          color: "#2E4050",
                        }}
                      >
                        {s.left} ↔ {s.right}
                      </span>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    fontFamily: "'DM Serif Text', Georgia, serif",
                    fontSize: 14,
                    color: "#4A6070",
                    marginBottom: 32,
                  }}
                >
                  {total} questions · ~5 minutes
                </div>
                <button
                  className="cq-start-btn"
                  onClick={() => setStarted(true)}
                >
                  Begin Assessment
                </button>
              </div>
            ) : done ? (
              <div className="fade-in">
                <ScaleChart scores={scores} chartRef={chartRef} />
                <div
                  style={{
                    textAlign: "center",
                    marginTop: 32,
                    display: "flex",
                    gap: 12,
                    justifyContent: "center",
                  }}
                >
                  <button
                    className="cq-btn"
                    onClick={() => {
                      setCurrent(0);
                      setAnswers({});
                      setSelected(null);
                      setDone(false);
                      setScores(null);
                    }}
                  >
                    Retake
                  </button>
                  <button
                    className="cq-btn"
                    onClick={handleExport}
                    disabled={exporting}
                    style={{ background: "#1A5A4A" }}
                  >
                    {exporting ? "Exporting..." : "Export PNG"}
                  </button>
                </div>
              </div>
            ) : (
              <div
                className={animating ? "" : "fade-in"}
                style={{
                  opacity: animating ? 0 : 1,
                  transition: "opacity 0.25s",
                }}
              >
                <ProgressBar current={current + 1} total={total} />

                {/* Scale badge */}
                <div style={{ marginBottom: 24 }}>
                  <span
                    style={{
                      background:
                        scales.find((s) => s.id === q.scale)?.color + "22",
                      color: scales.find((s) => s.id === q.scale)?.color,
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 10,
                      letterSpacing: "0.15em",
                      padding: "4px 10px",
                      borderRadius: 4,
                      textTransform: "uppercase",
                    }}
                  >
                    {scaleLabels[q.scale]}
                  </span>
                </div>

                {/* Question */}
                <div
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: 20,
                    fontWeight: 600,
                    color: "#E8E0D0",
                    lineHeight: 1.5,
                    marginBottom: 28,
                  }}
                >
                  {q.text}
                </div>

                {/* Options */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    marginBottom: 32,
                  }}
                >
                  {q.options.map((opt, i) => (
                    <div
                      key={i}
                      className={`cq-option${selected === opt.value ? " selected" : ""}`}
                      onClick={() => handleSelect(opt.value)}
                    >
                      <div
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: "50%",
                          border: `2px solid ${selected === opt.value ? "#E8A838" : "#2A3D52"}`,
                          flexShrink: 0,
                          marginTop: 1,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "border-color 0.2s",
                        }}
                      >
                        {selected === opt.value && (
                          <div
                            style={{
                              width: 8,
                              height: 8,
                              borderRadius: "50%",
                              background: "#E8A838",
                            }}
                          />
                        )}
                      </div>
                      <span
                        style={{
                          fontFamily: "'DM Serif Text', Georgia, serif",
                          fontSize: 15,
                          color: selected === opt.value ? "#E8E0D0" : "#7A8E9C",
                          lineHeight: 1.55,
                          transition: "color 0.2s",
                        }}
                      >
                        {opt.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button
                    className="cq-btn"
                    disabled={selected === null}
                    onClick={handleNext}
                  >
                    {current + 1 === total ? "See Results →" : "Next →"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
