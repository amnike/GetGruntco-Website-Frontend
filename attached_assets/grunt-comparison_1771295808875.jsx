import { useState } from "react";

const ORANGE = "#E8983E";
const YELLOW = "#F7CE46";
const DARK = "#0D0D0D";

const Mascot = () => (
  <svg width="32" height="32" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill={ORANGE}/>
    <circle cx="35" cy="42" r="7" fill={DARK}/>
    <circle cx="65" cy="42" r="7" fill={DARK}/>
    <circle cx="37" cy="40" r="2.5" fill="white"/>
    <circle cx="67" cy="40" r="2.5" fill="white"/>
    <ellipse cx="50" cy="62" rx="12" ry="8" fill={DARK}/>
    <ellipse cx="50" cy="60" rx="8" ry="4" fill="white" opacity="0.3"/>
  </svg>
);

const OrangeDot = () => <div style={{ width: 8, height: 8, borderRadius: "50%", background: ORANGE, flexShrink: 0, marginTop: 7 }} />;
const GrayDot = () => <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#333", flexShrink: 0, marginTop: 7 }} />;

export default function GruntComparison() {
  const [expanded, setExpanded] = useState(null);

  const othersShow = [
    "Someone visited your product page",
    "They scrolled 72% of the page",
    "They didn't buy",
    "Your bounce rate is 73%",
  ];

  const gruntShows = [
    {
      line: "Their cursor moved toward \"Add to Cart\" — then pulled away",
      sub: "They almost bought. Something stopped them at the last second.",
    },
    {
      line: "They scrolled between the price and reviews 4 times",
      sub: "They were weighing it. The value wasn't clear enough for the price.",
    },
    {
      line: "They left 2.8 seconds after seeing the price",
      sub: "The price caused the exit. Not the product. Not the layout. The price.",
    },
    {
      line: "The Buy button wasn't even on screen when they left",
      sub: "They didn't choose not to buy — they couldn't find how to.",
    },
    {
      line: "This visitor doesn't see the value — it's not that they can't afford it",
      sub: "Two people leave at the same price. One needs a discount. The other needs better copy. Opposite fixes.",
    },
  ];

  const fixSteps = [
    { label: "Diagnoses the problem", detail: "Which pages, which products, what's wrong, and how much it's costing you — in plain English" },
    { label: "Writes the fix", detail: "AI agents generate the actual code — copy changes, layout adjustments, CTA repositioning" },
    { label: "Deploys it to your store", detail: "One click. Live on your site. What used to take a developer days, done in seconds" },
    { label: "Verifies it worked", detail: "Before-and-after screenshots. If anything breaks, one-click rollback. Zero risk" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: DARK,
      fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif",
      color: "#fff",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,500;0,9..40,700;1,9..40,300&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "56px 24px 72px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56, animation: "fadeUp 0.5s ease" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 24 }}>
            <Mascot />
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 24, fontWeight: 700, letterSpacing: -0.5 }}>grunt</span>
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.2, letterSpacing: -1.5, marginBottom: 16 }}>
            Understand <span style={{ color: ORANGE }}>why</span> visitors aren't buying.
            <br />Then <span style={{ color: YELLOW }}>fix it</span>.
          </h1>
          <p style={{ fontSize: 17, color: "#777", maxWidth: 480, margin: "0 auto", lineHeight: 1.65, fontWeight: 300 }}>
            Analytics tools show you data and leave you guessing.
            <br />Grunt shows you the answer — and deploys the fix.
          </p>
        </div>

        {/* ─── SECTION 1: What analytics tools tell you ─── */}
        <div style={{ marginBottom: 48, animation: "fadeUp 0.5s ease 0.1s both" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: "#444", textTransform: "uppercase", letterSpacing: 2, fontFamily: "'Space Mono', monospace" }}>
              What analytics tools tell you
            </span>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.06)" }} />
          </div>

          <div style={{
            background: "rgba(255,255,255,0.02)",
            borderRadius: 14,
            border: "1px solid rgba(255,255,255,0.05)",
            padding: "16px 24px",
          }}>
            {othersShow.map((item, i) => (
              <div key={i} style={{
                display: "flex", gap: 12, padding: "10px 0",
                borderBottom: i < othersShow.length - 1 ? "1px solid rgba(255,255,255,0.03)" : "none",
              }}>
                <GrayDot />
                <span style={{ fontSize: 15, color: "#666", lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
            <div style={{
              marginTop: 14, padding: "12px 16px",
              background: "rgba(255,255,255,0.02)", borderRadius: 8,
              borderLeft: "2px solid #333",
            }}>
              <span style={{ fontSize: 14, color: "#555", fontStyle: "italic" }}>
                "Okay... so why didn't they buy? What do I do about this?"
              </span>
            </div>
          </div>
        </div>

        {/* ─── SECTION 2: What Grunt shows you ─── */}
        <div style={{ marginBottom: 56, animation: "fadeUp 0.5s ease 0.2s both" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: ORANGE, textTransform: "uppercase", letterSpacing: 2, fontFamily: "'Space Mono', monospace" }}>
              What Grunt shows you
            </span>
            <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${ORANGE}33, transparent)` }} />
          </div>

          <div style={{
            background: "rgba(232, 152, 62, 0.03)",
            borderRadius: 14,
            border: `1px solid rgba(232, 152, 62, 0.12)`,
            padding: "16px 24px",
          }}>
            {gruntShows.map((item, i) => (
              <div
                key={i}
                onClick={() => setExpanded(expanded === i ? null : i)}
                style={{
                  padding: "12px 0",
                  borderBottom: i < gruntShows.length - 1 ? "1px solid rgba(232, 152, 62, 0.06)" : "none",
                  cursor: "pointer",
                }}
              >
                <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <OrangeDot />
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: 15, color: "#eee", lineHeight: 1.5, fontWeight: 500 }}>
                      {item.line}
                    </span>
                    <div style={{
                      maxHeight: expanded === i ? 80 : 0,
                      opacity: expanded === i ? 1 : 0,
                      overflow: "hidden",
                      transition: "all 0.3s ease",
                      marginTop: expanded === i ? 6 : 0,
                    }}>
                      <span style={{ fontSize: 13, color: ORANGE, lineHeight: 1.6, fontWeight: 300, opacity: 0.85 }}>
                        {item.sub}
                      </span>
                    </div>
                  </div>
                  <div style={{
                    color: "#555", fontSize: 18, flexShrink: 0, marginTop: 2,
                    transform: expanded === i ? "rotate(45deg)" : "rotate(0deg)",
                    transition: "transform 0.2s ease",
                  }}>+</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── Transition line ─── */}
        <div style={{ textAlign: "center", margin: "0 0 56px", animation: "fadeUp 0.5s ease 0.3s both" }}>
          <div style={{ width: 32, height: 1, background: ORANGE, margin: "0 auto 20px", opacity: 0.4 }} />
          <p style={{ fontSize: 22, fontWeight: 700, color: "#fff", lineHeight: 1.35, letterSpacing: -0.5 }}>
            Knowing why is half the battle.
            <br /><span style={{ color: ORANGE }}>Grunt fights the other half too.</span>
          </p>
        </div>

        {/* ─── SECTION 3: The Fix ─── */}
        <div style={{ animation: "fadeUp 0.5s ease 0.4s both" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: YELLOW, textTransform: "uppercase", letterSpacing: 2, fontFamily: "'Space Mono', monospace" }}>
              Then Grunt fixes it
            </span>
            <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${YELLOW}33, transparent)` }} />
          </div>

          <div style={{ display: "grid", gap: 10 }}>
            {fixSteps.map((step, i) => (
              <div key={i} style={{
                display: "flex", gap: 16, padding: "16px 20px",
                background: "rgba(247, 206, 70, 0.03)",
                border: "1px solid rgba(247, 206, 70, 0.08)",
                borderRadius: 12, alignItems: "flex-start",
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: 8,
                  background: `linear-gradient(135deg, ${ORANGE}, ${YELLOW})`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 700, color: DARK, flexShrink: 0,
                  fontFamily: "'Space Mono', monospace",
                }}>{i + 1}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#eee", marginBottom: 3 }}>{step.label}</div>
                  <div style={{ fontSize: 13, color: "#777", lineHeight: 1.55, fontWeight: 300 }}>{step.detail}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Cost punchline */}
          <div style={{
            marginTop: 28, padding: "20px 24px",
            background: "rgba(255,255,255,0.02)",
            borderRadius: 14, border: "1px solid rgba(255,255,255,0.05)",
            display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 20, alignItems: "center",
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "#444", textTransform: "uppercase", letterSpacing: 1.5, fontFamily: "'Space Mono', monospace", marginBottom: 6 }}>
                The old way
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#333", fontFamily: "'Space Mono', monospace" }}>$5k–$20k</div>
              <div style={{ fontSize: 12, color: "#444", marginTop: 4 }}>per month, results in 4–8 weeks</div>
            </div>
            <div style={{ width: 1, height: 56, background: "rgba(255,255,255,0.06)" }} />
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 11, color: ORANGE, textTransform: "uppercase", letterSpacing: 1.5, fontFamily: "'Space Mono', monospace", marginBottom: 6, fontWeight: 700 }}>
                With Grunt
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: ORANGE, fontFamily: "'Space Mono', monospace" }}>Seconds</div>
              <div style={{ fontSize: 12, color: "#888", marginTop: 4 }}>from diagnosis to deployed fix</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center", marginTop: 56, animation: "fadeUp 0.5s ease 0.5s both" }}>
          <div
            style={{
              display: "inline-block",
              background: `linear-gradient(135deg, ${ORANGE}, ${YELLOW})`,
              borderRadius: 12, padding: "16px 44px", cursor: "pointer",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 32px rgba(232, 152, 62, 0.3)`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
          >
            <span style={{ fontSize: 16, fontWeight: 700, color: DARK }}>Stop guessing. Start fixing.</span>
          </div>
          <p style={{ fontSize: 13, color: "#444", marginTop: 14, fontWeight: 300 }}>
            Free to install · First diagnosis in minutes
          </p>
        </div>

      </div>
    </div>
  );
}
