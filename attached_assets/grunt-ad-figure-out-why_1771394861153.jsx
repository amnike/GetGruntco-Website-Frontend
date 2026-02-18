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

function ToolCard({ name, icon, tells, cant }) {
  return (
    <div style={{ padding: "24px 22px", borderRadius: 16, border: `1px solid ${BD}`, background: BG, marginBottom: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <span style={{ fontSize: 22 }}>{icon}</span>
        <span style={{ fontSize: 16, fontWeight: 600, color: DARK }}>{name}</span>
      </div>
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>What it tells you</div>
        <div style={{ fontSize: 14, color: "#999", lineHeight: 1.6 }}>{tells}</div>
      </div>
      <div>
        <div style={{ fontSize: 12, fontWeight: 600, color: DARK, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>What it can't tell you</div>
        <div style={{ fontSize: 14, color: BODY, lineHeight: 1.6 }}>{cant}</div>
      </div>
    </div>
  );
}

function SessionReplay() {
  const lines = [
    { time: "0:00", text: "Visitor lands from your ad", type: "n" },
    { time: "0:06", text: "Opens the product page", type: "n" },
    { time: "0:18", text: "Reads the title, looks at photos", type: "n" },
    { time: "0:31", text: "Scrolls down to the price — pauses", type: "w" },
    { time: "0:39", text: "Scrolls to reviews", type: "w" },
    { time: "0:48", text: "Back to the price", type: "w" },
    { time: "0:55", text: "Back to reviews again", type: "w" },
    { time: "1:04", text: "Cursor moves toward Add to Cart...", type: "h" },
    { time: "1:06", text: "Hovers. 2 seconds.", type: "h" },
    { time: "1:08", text: "Pulls away.", type: "x" },
    { time: "1:14", text: "Leaves.", type: "x" },
  ];
  const colors = { n: MUTED, w: O, h: DARK, x: "#DC4A3F" };
  const [shown, setShown] = useState(0);
  const ref = useRef();
  const vis = useVis(ref);
  useEffect(() => {
    if (!vis) return;
    const iv = setInterval(() => setShown(p => Math.min(p + 1, lines.length)), 600);
    return () => clearInterval(iv);
  }, [vis]);

  return (
    <div ref={ref} style={{ padding: "22px 22px", borderRadius: 16, border: `1px solid ${BD}`, background: BG, marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: DARK, letterSpacing: 1, textTransform: "uppercase" }}>One visitor. One session.</span>
        <span style={{ fontSize: 12, color: MUTED }}>Real behavior</span>
      </div>
      <div style={{ minHeight: 260 }}>
        {lines.slice(0, shown).map((l, i) => (
          <div key={i} style={{ display: "flex", gap: 12, padding: "6px 0", opacity: i >= shown - 2 ? 1 : 0.4, transition: "opacity 0.3s" }}>
            <span style={{ fontFamily: "monospace", fontSize: 12, color: MUTED, width: 32, textAlign: "right", flexShrink: 0 }}>{l.time}</span>
            <span style={{ fontSize: 14, color: colors[l.type], fontWeight: l.type === "x" ? 600 : 400, lineHeight: 1.4 }}>{l.text}</span>
          </div>
        ))}
        {shown > 0 && shown < lines.length && (
          <div style={{ padding: "6px 0 6px 44px" }}>
            <span style={{ display: "inline-block", width: 4, height: 4, borderRadius: "50%", background: MUTED, animation: "blink 1s ease infinite" }} />
          </div>
        )}
      </div>
    </div>
  );
}

export default function FigureOutWhy() {
  const [url, setUrl] = useState("");

  return (
    <div style={{ minHeight: "100vh", background: BG, fontFamily: "var(--sans)", color: DARK }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&display=swap');
        :root{--serif:'Instrument Serif',Georgia,serif;--sans:'DM Sans',-apple-system,sans-serif}
        *{box-sizing:border-box;margin:0;padding:0}::selection{background:#E8983E33}
        input:focus{outline:none;border-color:${DARK}!important}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0.2}}
      `}</style>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "0 24px" }}>

        {/* NAV */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 0", borderBottom: `1px solid ${BD}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Mascot size={28} />
            <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: -0.5 }}>grunt</span>
          </div>
          <a href="https://getgrunt.co" style={{ padding: "8px 20px", borderRadius: 8, background: DARK, color: "white", fontSize: 13, fontWeight: 600, textDecoration: "none", fontFamily: "var(--sans)" }}>Try FREE</a>
        </div>

        {/* ━━━ HERO — THE FIRST 5 SECONDS ━━━ */}
        <div style={{ textAlign: "center", padding: "72px 0 56px" }}>
          <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: 100, background: BG2, border: `1px solid ${BD}`, fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 24 }}>
            FOR STORE OWNERS WHO ARE TIRED OF GUESSING
          </div>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: 48, fontWeight: 400, lineHeight: 1.15, color: DARK }}>
            Finally understand why
          </h1>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: 48, fontWeight: 400, lineHeight: 1.15, fontStyle: "italic", color: "#B0B8C4", marginBottom: 28 }}>
            visitors aren't buying.
          </h1>
          <p style={{ fontSize: 18, color: BODY, lineHeight: 1.65, maxWidth: 520, margin: "0 auto 40px" }}>
            Your analytics tools tell you people leave. They don't tell you why. Grunt does. It watches how every visitor behaves, figures out what's stopping them, and tells you in plain English.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Btn>Find Out Why — Free</Btn>
            <Btn ghost>See how it works</Btn>
          </div>
        </div>

        <div style={{ height: 1, background: BD }} />

        {/* ━━━ THE PROBLEM WITH YOUR CURRENT TOOLS ━━━ */}
        <F>
          <div style={{ padding: "56px 0 20px" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 20 }}>
              WHY YOUR CURRENT TOOLS AREN'T ENOUGH
            </div>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 32, fontWeight: 400, color: DARK, lineHeight: 1.25, marginBottom: 16 }}>
              You already have analytics.
              <br /><span style={{ fontStyle: "italic", color: "#B0B8C4" }}>They're just not answering the right question.</span>
            </h2>
            <p style={{ fontSize: 16, color: BODY, lineHeight: 1.75, marginBottom: 28 }}>
              The question isn't "how many people visited my store." You already know that. The question is: <strong style={{ color: DARK }}>why did they leave without buying?</strong> And none of these tools can answer it.
            </p>
          </div>
        </F>

        <F delay={40}>
          <ToolCard
            name="Google Analytics"
            icon="📊"
            tells="How many people visited. Where they came from. How long they stayed. What percentage bounced."
            cant="Why they bounced. What they were looking at. Whether they were interested or confused. What would have made them buy."
          />
        </F>
        <F delay={80}>
          <ToolCard
            name="Shopify Analytics"
            icon="🛒"
            tells="Your conversion rate. Your top products. Which traffic sources bring the most sales. Your average order value."
            cant="Why your conversion rate is low. What's wrong with your product pages. Why people add to cart but don't check out. What's actually turning visitors away."
          />
        </F>
        <F delay={120}>
          <ToolCard
            name="Heatmaps & Session Recordings"
            icon="🔥"
            tells="Where people clicked. Colored blobs showing scroll depth. Video replays of individual sessions you can watch one by one."
            cant="Why they clicked there. What the scroll pattern means. You'd need to watch hundreds of sessions to spot a pattern — nobody has time for that. And even then, you're guessing at the meaning."
          />
        </F>

        <F delay={140}>
          <div style={{ padding: "20px 24px", borderRadius: 14, background: BG2, border: `1px solid ${BD}`, marginBottom: 48, textAlign: "center" }}>
            <p style={{ fontSize: 15, color: DARK, fontWeight: 500 }}>
              Every one of these tools tells you <em>what</em> happened. None of them tell you <em>why</em>.
            </p>
            <p style={{ fontSize: 14, color: MUTED, marginTop: 6 }}>
              So you end up guessing. Changing things. Hoping something sticks. That's not a strategy — that's a coin flip.
            </p>
          </div>
        </F>

        {/* ━━━ WHAT GRUNT SEES ━━━ */}
        <F delay={60}>
          <div style={{ padding: "0 0 16px", borderTop: `1px solid ${BD}`, paddingTop: 48 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 20 }}>
              WHAT GRUNT SEES THAT THEY CAN'T
            </div>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 30, fontWeight: 400, color: DARK, lineHeight: 1.25, marginBottom: 8 }}>
              This is what actually happens on your store.
            </h2>
            <p style={{ fontSize: 15, color: BODY, lineHeight: 1.6, marginBottom: 24 }}>
              One real visitor. One session. Watch what Grunt picks up that no other tool shows you.
            </p>
          </div>
        </F>

        <F delay={60}>
          <SessionReplay />
          <div style={{ padding: "18px 20px", borderRadius: 12, background: BG2, border: `1px solid ${BD}`, marginBottom: 48 }}>
            <p style={{ fontSize: 14, color: DARK, lineHeight: 1.65 }}>
              <strong>Google Analytics says:</strong> <span style={{ color: MUTED }}>"1 bounce."</span><br />
              <strong>Shopify Analytics says:</strong> <span style={{ color: MUTED }}>"Session: 1m 14s. No conversion."</span><br />
              <strong>Hotjar says:</strong> <span style={{ color: MUTED }}>"Here's a video you can rewatch."</span>
            </p>
            <div style={{ height: 1, background: BD, margin: "14px 0" }} />
            <p style={{ fontSize: 14, color: DARK, lineHeight: 1.65 }}>
              <strong>Grunt says:</strong> "This visitor wanted to buy. They went back to the price 3 times and read reviews looking for justification. They moved their cursor to Add to Cart and pulled away. <strong>Your product description isn't selling the value at this price.</strong> Here's the fix."
            </p>
          </div>
        </F>

        {/* ━━━ HOW IT WORKS ━━━ */}
        <F delay={60}>
          <div style={{ padding: "0 0 48px" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 20 }}>
              HOW IT WORKS
            </div>
            {[
              { n: "1", t: "Install Grunt on your store", d: "30 seconds. One click from the Shopify App Store. No code. Tiny script — won't slow anything down." },
              { n: "2", t: "Grunt watches every visitor", d: "Not just page views. It tracks where they hesitate, what they go back to, whether they approach the Buy button, how long they look at the price before leaving. 39 signals per session." },
              { n: "3", t: "You get a diagnosis in plain English", d: "No charts to interpret. No dashboards to learn. Grunt tells you: \"Here's what's wrong with this page, here's how many visitors it affected, here's what to do about it.\"" },
              { n: "4", t: "Grunt fixes it for you", d: "This is the part other tools don't do. Grunt writes the actual fix — better product copy, repositioned elements, value callouts — and deploys it to your live store. Takes about 12 seconds. One-click rollback if you don't like it." },
            ].map((step, i) => (
              <div key={i} style={{ display: "flex", gap: 18, padding: "22px 0", borderBottom: i < 3 ? `1px solid ${BD}` : "none" }}>
                <div style={{ width: 34, height: 34, borderRadius: 10, background: BG2, border: `1px solid ${BD}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, color: MUTED, flexShrink: 0 }}>{step.n}</div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: DARK, marginBottom: 4 }}>{step.t}</div>
                  <div style={{ fontSize: 14, color: BODY, lineHeight: 1.65 }}>{step.d}</div>
                </div>
              </div>
            ))}
          </div>
        </F>

        {/* ━━━ WHO IT'S FOR ━━━ */}
        <F delay={60}>
          <div style={{ padding: "32px 28px", borderRadius: 18, background: BG2, border: `1px solid ${BD}`, marginBottom: 48 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 16 }}>
              THIS IS FOR YOU IF
            </div>
            {[
              "You have a store and people visit but don't buy",
              "You've changed your prices, photos, or descriptions and nothing changed",
              "You're spending money on ads and the clicks aren't turning into sales",
              "You look at your analytics and have no idea what to do next",
              "You've been told to \"optimize your conversion rate\" but you don't know where to start",
            ].map((line, i) => (
              <div key={i} style={{ display: "flex", gap: 10, padding: "10px 0", borderBottom: i < 4 ? `1px solid ${BD}` : "none", alignItems: "flex-start" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ marginTop: 3, flexShrink: 0 }}><path d="M3 8l4 4 6-7" stroke={O} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span style={{ fontSize: 14, color: "#555", lineHeight: 1.55 }}>{line}</span>
              </div>
            ))}
          </div>
        </F>

        {/* ━━━ THE COST OF GUESSING ━━━ */}
        <F delay={60}>
          <div style={{ marginBottom: 48 }}>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, fontWeight: 400, color: DARK, marginBottom: 16 }}>
              The cost of not knowing.
            </h3>
            <p style={{ fontSize: 15, color: BODY, lineHeight: 1.75, marginBottom: 16 }}>
              Every day you don't know why visitors aren't buying, you're making changes based on hunches. Maybe you lower the price when the real problem is your product description. Maybe you change your photos when the real problem is that the Buy button isn't visible when people are ready to click.
            </p>
            <p style={{ fontSize: 15, color: BODY, lineHeight: 1.75, marginBottom: 16 }}>
              You end up spending time, money, and energy on the wrong things. And the frustrating part? The answer was there the whole time — in how your visitors actually behaved. You just couldn't see it.
            </p>
            <p style={{ fontSize: 16, color: DARK, fontWeight: 500 }}>
              Now you can.
            </p>
          </div>
        </F>

        {/* ━━━ CTA ━━━ */}
        <F delay={60}>
          <div style={{ textAlign: "center", padding: "48px 0 36px", borderTop: `1px solid ${BD}` }}>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 38, fontWeight: 400, lineHeight: 1.2, marginBottom: 12 }}>
              Find out what's going wrong.
              <br /><span style={{ fontStyle: "italic", color: "#B0B8C4" }}>For free.</span>
            </h2>
            <p style={{ fontSize: 16, color: BODY, marginBottom: 32, lineHeight: 1.6, maxWidth: 460, margin: "0 auto 32px" }}>
              Install in 30 seconds. First diagnosis is free. Works whether you have 5 visitors a day or 5,000. If Grunt doesn't find anything useful — uninstall in one click.
            </p>
            <Btn>Try Grunt Free</Btn>
            <div style={{ marginTop: 16, display: "flex", justifyContent: "center", gap: 20 }}>
              {["30 second install", "No credit card", "Shopify App Store"].map(t => (
                <span key={t} style={{ fontSize: 12, color: MUTED }}>✓ {t}</span>
              ))}
            </div>
          </div>
        </F>

        <F delay={60}>
          <div style={{ padding: "28px 24px", borderRadius: 16, background: BG2, border: `1px solid ${BD}`, marginBottom: 56, textAlign: "center" }}>
            <p style={{ fontSize: 14, fontWeight: 500, color: DARK, marginBottom: 4 }}>Not ready to install?</p>
            <p style={{ fontSize: 13, color: MUTED, marginBottom: 14 }}>Drop your store URL. We'll show you what Grunt finds. Free. No strings.</p>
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
