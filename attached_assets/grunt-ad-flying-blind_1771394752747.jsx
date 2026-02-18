import { useState, useEffect, useRef } from "react";

const DARK = "#1A1A1A";
const BODY = "#666";
const MUTED = "#94A3B8";
const BG = "#FFFFFF";
const BG2 = "#F8FAFC";
const BD = "#E8ECF1";
const O = "#E8983E";

const Mascot = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill={O} />
    <circle cx="35" cy="42" r="7" fill={DARK} /><circle cx="65" cy="42" r="7" fill={DARK} />
    <circle cx="37" cy="40" r="2.5" fill="white" /><circle cx="67" cy="40" r="2.5" fill="white" />
    <ellipse cx="50" cy="62" rx="12" ry="8" fill={DARK} /><ellipse cx="50" cy="60" rx="8" ry="4" fill="white" opacity="0.3" />
  </svg>
);

function useVis(ref) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => e.isIntersecting && setV(true), { threshold: 0.08 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return v;
}

function F({ children, delay = 0 }) {
  const r = useRef(); const v = useVis(r);
  return <div ref={r} style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(14px)", transition: `all 0.5s cubic-bezier(0.16,1,0.3,1) ${delay}ms` }}>{children}</div>;
}

function Btn({ children, ghost = false }) {
  const base = ghost
    ? { background: BG, color: DARK, border: `1px solid ${BD}` }
    : { background: DARK, color: "white", border: `1px solid ${DARK}` };
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 32px", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer", fontFamily: "var(--sans)", transition: "all 0.2s", ...base }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; if (!ghost) e.currentTarget.style.background = "#333"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none"; if (!ghost) e.currentTarget.style.background = DARK; }}>
      {children}
      {!ghost && <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
    </div>
  );
}

function TwoVisitors() {
  const [active, setActive] = useState(null);
  const ref = useRef();
  const vis = useVis(ref);

  useEffect(() => {
    if (!vis) return;
    const t1 = setTimeout(() => setActive("a"), 600);
    const t2 = setTimeout(() => setActive("both"), 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [vis]);

  return (
    <div ref={ref}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div style={{
          padding: "22px 20px", borderRadius: 14, border: `1px solid ${BD}`,
          background: active === "a" || active === "both" ? BG : BG2,
          opacity: active ? 1 : 0.4,
          transition: "all 0.5s ease",
        }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: MUTED, letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Visitor A</div>
          <div style={{ fontSize: 14, color: "#555", lineHeight: 1.7, marginBottom: 12 }}>
            Lands on product page.
            <br />Scrolls to price.
            <br />Leaves in <strong style={{ color: DARK }}>11 seconds</strong>.
          </div>
          <div style={{ padding: "10px 14px", borderRadius: 8, background: "#FEF7F6", border: "1px solid #F5D5D2" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#DC4A3F" }}>Price Shock</div>
            <div style={{ fontSize: 12, color: "#B0988F" }}>Saw the price, immediately left. Didn't read anything else.</div>
          </div>
        </div>

        <div style={{
          padding: "22px 20px", borderRadius: 14, border: `1px solid ${BD}`,
          background: active === "both" ? BG : BG2,
          opacity: active === "both" ? 1 : 0.4,
          transition: "all 0.5s ease",
        }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: MUTED, letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Visitor B</div>
          <div style={{ fontSize: 14, color: "#555", lineHeight: 1.7, marginBottom: 12 }}>
            Lands on product page.
            <br />Reads everything. Scrolls to price.
            <br />Leaves after <strong style={{ color: DARK }}>4 minutes</strong>.
          </div>
          <div style={{ padding: "10px 14px", borderRadius: 8, background: "#FFFBF7", border: `1px solid #F0DCC8` }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: O }}>Value Gap</div>
            <div style={{ fontSize: 12, color: "#B0988F" }}>Interested but unconvinced. Read reviews looking for justification.</div>
          </div>
        </div>
      </div>

      {active === "both" && (
        <div style={{ marginTop: 14, padding: "16px 20px", borderRadius: 12, background: BG2, border: `1px solid ${BD}`, textAlign: "center", animation: "fadeIn 0.5s ease" }}>
          <p style={{ fontSize: 15, color: DARK, fontWeight: 500, marginBottom: 4 }}>Same product. Same exit point. Completely different problems.</p>
          <p style={{ fontSize: 14, color: BODY }}>Visitor A needs a lower price or a discount. Visitor B needs better copy. If you treat them the same — you fix neither.</p>
        </div>
      )}
    </div>
  );
}

export default function FlyingBlind() {
  const [url, setUrl] = useState("");

  return (
    <div style={{ minHeight: "100vh", background: BG, fontFamily: "var(--sans)", color: DARK }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&display=swap');
        :root{--serif:'Instrument Serif',Georgia,serif;--sans:'DM Sans',-apple-system,sans-serif}
        *{box-sizing:border-box;margin:0;padding:0}::selection{background:#E8983E33}
        input:focus{outline:none;border-color:${DARK}!important}
        @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
      `}</style>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "0 24px" }}>

        {/* NAV */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 0", borderBottom: `1px solid ${BD}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Mascot size={28} />
            <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: -0.5 }}>grunt</span>
          </div>
          <a href="https://getgrunt.co" style={{ padding: "8px 20px", borderRadius: 8, background: DARK, color: "white", fontSize: 13, fontWeight: 600, textDecoration: "none", fontFamily: "var(--sans)" }}>Get Access</a>
        </div>

        {/* ━━━ HERO ━━━ */}
        <div style={{ textAlign: "center", padding: "72px 0 56px" }}>
          <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: 100, background: BG2, border: `1px solid ${BD}`, fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 24 }}>
            Something every store owner needs to see
          </div>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: 50, fontWeight: 400, lineHeight: 1.12, color: DARK }}>
            Every e-commerce tool you own
          </h1>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: 50, fontWeight: 400, lineHeight: 1.12, fontStyle: "italic", color: "#B0B8C4", marginBottom: 32 }}>
            is missing the same thing.
          </h1>
          <p style={{ fontSize: 18, color: BODY, lineHeight: 1.65, maxWidth: 520, margin: "0 auto 40px" }}>
            It doesn't matter if you're just starting out or doing six figures. Your analytics, your heatmaps, your session recordings — they all have the same blind spot. And it's the reason you don't know why people aren't buying.
          </p>
          <Btn>Show Me</Btn>
        </div>

        <div style={{ height: 1, background: BD }} />

        {/* ━━━ THE BLIND SPOT ━━━ */}
        <F>
          <div style={{ padding: "56px 0 40px" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 20 }}>
              THE BLIND SPOT
            </div>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 32, fontWeight: 400, color: DARK, lineHeight: 1.25, marginBottom: 24 }}>
              Your tools can tell you <em>what</em> happened.
              <br /><span style={{ fontStyle: "italic", color: "#B0B8C4" }}>None of them can tell you why.</span>
            </h2>

            <div style={{ display: "grid", gap: 10, marginBottom: 24 }}>
              {[
                { tool: "Google Analytics", says: "\"73% bounced.\"", missing: "Why? Were they confused? Unimpressed? Did the price scare them? Was the Buy button even visible?" },
                { tool: "Heatmaps", says: "\"People clicked here.\"", missing: "What about the people who almost clicked and didn't? What about the ones who hovered and pulled away?" },
                { tool: "Session replays", says: "\"Watch this 4-minute recording.\"", missing: "You'd need to watch hundreds of these to spot a pattern. Nobody does that. The data sits there unused." },
              ].map((item, i) => (
                <div key={i} style={{ padding: "20px 22px", borderRadius: 14, border: `1px solid ${BD}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: DARK }}>{item.tool}</span>
                    <span style={{ fontSize: 12, color: MUTED }}>tells you →</span>
                    <span style={{ fontSize: 13, color: MUTED, fontStyle: "italic" }}>{item.says}</span>
                  </div>
                  <div style={{ fontSize: 14, color: BODY, lineHeight: 1.6 }}>
                    <strong style={{ color: DARK }}>What it can't tell you: </strong>{item.missing}
                  </div>
                </div>
              ))}
            </div>

            <p style={{ fontSize: 16, color: DARK, fontWeight: 500, lineHeight: 1.5 }}>
              Every tool gives you data. None of them give you the answer. So you end up doing the only thing you can: guessing. Changing your price. Swapping photos. Trying a discount. Hoping one of them sticks.
            </p>
          </div>
        </F>

        {/* ━━━ THE THING WE BUILT ━━━ */}
        <F delay={60}>
          <div style={{ textAlign: "center", padding: "40px 0 24px", borderTop: `1px solid ${BD}` }}>
            <Mascot size={48} />
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 34, fontWeight: 400, color: DARK, marginTop: 16, marginBottom: 14, lineHeight: 1.25 }}>
              We built the thing
              <br /><span style={{ fontStyle: "italic", color: "#B0B8C4" }}>that fills the gap.</span>
            </h2>
            <p style={{ fontSize: 16, color: BODY, lineHeight: 1.7, maxWidth: 500, margin: "0 auto" }}>
              Grunt doesn't show you charts. It watches how every visitor behaves — the micro-movements, the hesitations, the patterns that reveal what they were thinking — and tells you, in plain English, what went wrong and what to do about it. Then it does it for you.
            </p>
          </div>
        </F>

        {/* ━━━ THE DEMO THAT CHANGES EVERYTHING ━━━ */}
        <F delay={60}>
          <div style={{ padding: "48px 0 16px" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 20 }}>
              THIS IS THE PART PEOPLE SCREENSHOT
            </div>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: 26, fontWeight: 400, color: DARK, marginBottom: 8 }}>
              Two visitors leave from the same page.
            </h3>
            <p style={{ fontSize: 15, color: BODY, lineHeight: 1.6, marginBottom: 24 }}>
              Every tool you own will show you the same thing: two bounces. Grunt sees two completely different stories.
            </p>
          </div>
        </F>

        <F delay={60}>
          <div style={{ marginBottom: 48 }}>
            <TwoVisitors />
          </div>
        </F>

        <F delay={60}>
          <div style={{ padding: "24px 24px", borderRadius: 16, background: BG2, border: `1px solid ${BD}`, marginBottom: 48, textAlign: "center" }}>
            <p style={{ fontSize: 16, color: DARK, fontWeight: 500, lineHeight: 1.6, marginBottom: 8 }}>
              This is what "conversion intelligence" actually means.
            </p>
            <p style={{ fontSize: 14, color: BODY, lineHeight: 1.6 }}>
              Not "here's a chart." Not "watch this recording." Understanding <em>why</em> each visitor made the decision they made — and knowing exactly how to change it.
            </p>
          </div>
        </F>

        {/* ━━━ AND THEN IT FIXES IT ━━━ */}
        <F delay={60}>
          <div style={{ padding: "32px 0 48px", borderTop: `1px solid ${BD}` }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 20 }}>
              THE PART THAT MAKES AGENCIES NERVOUS
            </div>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 30, fontWeight: 400, color: DARK, lineHeight: 1.25, marginBottom: 20 }}>
              After diagnosis, Grunt deploys the fix.
              <br /><span style={{ fontStyle: "italic", color: "#B0B8C4" }}>Automatically. In under 13 seconds.</span>
            </h2>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8, marginBottom: 20 }}>
              {[
                { step: "Research", time: "3.2s" },
                { step: "Plan", time: "2.1s" },
                { step: "Write", time: "4.6s" },
                { step: "Review", time: "1.8s" },
                { step: "Deploy", time: "1.1s" },
              ].map((s, i) => (
                <div key={i} style={{ padding: "14px 8px", borderRadius: 10, background: BG2, border: `1px solid ${BD}`, textAlign: "center" }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: DARK }}>{s.step}</div>
                  <div style={{ fontSize: 11, color: MUTED, marginTop: 2 }}>{s.time}</div>
                </div>
              ))}
            </div>

            <p style={{ fontSize: 15, color: BODY, lineHeight: 1.75, marginBottom: 16 }}>
              Five AI agents. Each one specialized. The Research agent analyzes your product and what's going wrong. The Plan agent creates the strategy. The Write agent generates production-ready Shopify code. The Review agent runs 14 checks. Then it deploys via the official Shopify API.
            </p>
            <p style={{ fontSize: 15, color: BODY, lineHeight: 1.75 }}>
              Don't like the change? One-click rollback. Your store is saved exactly as it was before. No risk.
            </p>
          </div>
        </F>

        {/* ━━━ THIS IS FOR EVERYONE ━━━ */}
        <F delay={60}>
          <div style={{ padding: "32px 28px", borderRadius: 18, background: BG2, border: `1px solid ${BD}`, marginBottom: 48 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 16 }}>
              IT DOESN'T MATTER WHERE YOU ARE
            </div>
            <div style={{ display: "grid", gap: 12 }}>
              {[
                { stage: "Zero sales?", answer: "Grunt will show you exactly why your first visitors aren't converting — so your next ad dollar actually means something." },
                { stage: "Burning money on ads?", answer: "Grunt will show you what happens after the click. Your ads might be fine. Your store might be the problem. Now you'll know." },
                { stage: "Making some sales but stuck?", answer: "Grunt will find the friction that's capping your growth — the specific pages, the specific moments, the specific reasons people drop off." },
                { stage: "Doing well but want to scale?", answer: "Grunt will find the problems you didn't know you had. The conversions you're leaving behind because you couldn't see the behavioral evidence." },
              ].map((item, i) => (
                <div key={i} style={{ padding: "16px 18px", borderRadius: 12, background: BG, border: `1px solid ${BD}` }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: DARK, marginBottom: 4 }}>{item.stage}</div>
                  <div style={{ fontSize: 14, color: BODY, lineHeight: 1.6 }}>{item.answer}</div>
                </div>
              ))}
            </div>
          </div>
        </F>

        {/* ━━━ QUIET AUTHORITY ━━━ */}
        <F delay={60}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, borderRadius: 14, border: `1px solid ${BD}`, overflow: "hidden", marginBottom: 48 }}>
            {[
              { n: "39", l: "Behavioral signals" },
              { n: "12", l: "Problems diagnosed" },
              { n: "5", l: "AI agents" },
              { n: "12.8s", l: "To deployed fix" },
            ].map((s, i) => (
              <div key={i} style={{ padding: "20px 10px", textAlign: "center", borderRight: i < 3 ? `1px solid ${BD}` : "none", background: i % 2 === 0 ? BG : BG2 }}>
                <div style={{ fontFamily: "var(--serif)", fontSize: 26, color: DARK }}>{s.n}</div>
                <div style={{ fontSize: 11, color: MUTED, marginTop: 4, lineHeight: 1.3 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </F>

        {/* ━━━ CTA ━━━ */}
        <F delay={60}>
          <div style={{ textAlign: "center", padding: "48px 0 36px", borderTop: `1px solid ${BD}` }}>
            <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: 100, background: BG2, border: `1px solid ${BD}`, fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 1, textTransform: "uppercase", marginBottom: 20 }}>
              Early access
            </div>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 38, fontWeight: 400, lineHeight: 1.2, marginBottom: 12 }}>
              Stop guessing.
              <br /><span style={{ fontStyle: "italic", color: "#B0B8C4" }}>Start knowing.</span>
            </h2>
            <p style={{ fontSize: 16, color: BODY, marginBottom: 32, lineHeight: 1.6, maxWidth: 440, margin: "0 auto 32px" }}>
              Free to install. First diagnosis in minutes. Works whether you have 5 visitors a day or 5,000.
            </p>
            <Btn>Get Access</Btn>
            <div style={{ marginTop: 16, display: "flex", justifyContent: "center", gap: 20 }}>
              {["30 second install", "No credit card", "Shopify App Store"].map(t => (
                <span key={t} style={{ fontSize: 12, color: MUTED }}>✓ {t}</span>
              ))}
            </div>
          </div>
        </F>

        <F delay={60}>
          <div style={{ padding: "28px 24px", borderRadius: 16, background: BG2, border: `1px solid ${BD}`, marginBottom: 56, textAlign: "center" }}>
            <p style={{ fontSize: 14, fontWeight: 500, color: DARK, marginBottom: 4 }}>Want proof before you install?</p>
            <p style={{ fontSize: 13, color: MUTED, marginBottom: 14 }}>Drop your store URL. We'll analyze it and show you what we find. Free.</p>
            <div style={{ display: "flex", gap: 8, maxWidth: 440, margin: "0 auto" }}>
              <input type="text" placeholder="yourstore.myshopify.com" value={url} onChange={e => setUrl(e.target.value)}
                style={{ flex: 1, padding: "11px 14px", borderRadius: 8, border: `1px solid ${BD}`, fontSize: 14, fontFamily: "var(--sans)", color: DARK, background: "white" }} />
              <div style={{ padding: "11px 22px", borderRadius: 8, background: DARK, color: "white", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Analyze</div>
            </div>
          </div>
        </F>

        <div style={{ textAlign: "center", padding: "24px 0 48px", borderTop: `1px solid ${BD}` }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 8 }}>
            <Mascot size={20} /><span style={{ fontSize: 14, fontWeight: 600 }}>grunt</span>
          </div>
          <p style={{ fontSize: 12, color: MUTED }}>Conversion intelligence for e-commerce. © 2025 Grunt AI.</p>
        </div>
      </div>
    </div>
  );
}
