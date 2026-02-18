import { useState, useEffect, useRef } from "react";

const DARK = "#1A1A1A";
const BODY = "#666";
const MUTED = "#94A3B8";
const BG = "#FFFFFF";
const BG2 = "#F8FAFC";
const BD = "#E8ECF1";
const O = "#E8983E";
const GREEN = "#22A06B";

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

function BeforeAfter() {
  const [phase, setPhase] = useState(0);
  const ref = useRef();
  const vis = useVis(ref);

  useEffect(() => {
    if (!vis) return;
    const t1 = setTimeout(() => setPhase(1), 800);
    const t2 = setTimeout(() => setPhase(2), 2200);
    const t3 = setTimeout(() => setPhase(3), 3800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [vis]);

  return (
    <div ref={ref}>
      {/* Before */}
      <div style={{
        padding: "22px 22px", borderRadius: 14, border: `1px solid ${BD}`, marginBottom: 12,
        opacity: phase >= 0 ? 1 : 0.3, transition: "all 0.5s ease",
      }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: MUTED, letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Before Grunt</div>
        <div style={{ fontSize: 15, color: "#555", lineHeight: 1.7 }}>
          47 visitors this week. 0 sales. You check Google Analytics — 78% bounce rate. You check Shopify — sessions are averaging 1 minute. You look at the numbers and think: <em style={{ color: MUTED }}>"Something's wrong but I have no idea what."</em>
        </div>
        <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
          <span style={{ padding: "4px 10px", borderRadius: 6, background: BG2, border: `1px solid ${BD}`, fontSize: 12, color: MUTED }}>Changed price ❌</span>
          <span style={{ padding: "4px 10px", borderRadius: 6, background: BG2, border: `1px solid ${BD}`, fontSize: 12, color: MUTED }}>New photos ❌</span>
          <span style={{ padding: "4px 10px", borderRadius: 6, background: BG2, border: `1px solid ${BD}`, fontSize: 12, color: MUTED }}>Ran a sale ❌</span>
        </div>
      </div>

      {/* Grunt diagnosis */}
      {phase >= 1 && (
        <div style={{
          padding: "22px 22px", borderRadius: 14, background: BG2, border: `1px solid ${BD}`, marginBottom: 12,
          animation: "fadeIn 0.5s ease",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
            <Mascot size={16} />
            <span style={{ fontSize: 11, fontWeight: 600, color: DARK, letterSpacing: 1, textTransform: "uppercase" }}>Grunt finds the problem</span>
          </div>
          <div style={{ fontSize: 15, color: "#444", lineHeight: 1.7 }}>
            "8 of your 47 visitors were genuinely interested. They read everything, went back to the price multiple times, and one even moved their cursor to Add to Cart. <strong style={{ color: DARK }}>Your product description doesn't sell the value at this price point.</strong> They want to buy — they're just not convinced."
          </div>
        </div>
      )}

      {/* Fix applied */}
      {phase >= 2 && (
        <div style={{
          padding: "22px 22px", borderRadius: 14, background: BG2, border: `1px solid ${BD}`, marginBottom: 12,
          animation: "fadeIn 0.5s ease",
        }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: O, letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Grunt applies the fix — 12 seconds</div>
          <div style={{ fontSize: 14, color: BODY, lineHeight: 1.7 }}>
            Rewrites product description to lead with value. Pulls strongest customer review quotes next to the price. Adds a size comparison visual. Deploys to your live store via Shopify API.
          </div>
        </div>
      )}

      {/* Result */}
      {phase >= 3 && (
        <div style={{
          padding: "22px 22px", borderRadius: 14, border: `1px solid ${BD}`, background: "#F0FFF5", borderColor: "#C6F0D5",
          animation: "fadeIn 0.5s ease",
        }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: GREEN, letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>After</div>
          <div style={{ fontSize: 15, color: "#333", lineHeight: 1.7 }}>
            Next week: 52 visitors. 4 sales. Same traffic source. Same product. Same price. The only thing that changed was what visitors saw when they landed on the page — because now the page actually sells the product.
          </div>
        </div>
      )}
    </div>
  );
}

export default function MakeMoreSales() {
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
          <a href="https://getgrunt.co" style={{ padding: "8px 20px", borderRadius: 8, background: DARK, color: "white", fontSize: 13, fontWeight: 600, textDecoration: "none", fontFamily: "var(--sans)" }}>Try FREE</a>
        </div>

        {/* ━━━ HERO — FIRST 5 SECONDS ━━━ */}
        <div style={{ textAlign: "center", padding: "72px 0 56px" }}>
          <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: 100, background: BG2, border: `1px solid ${BD}`, fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 24 }}>
            FOR E-COMMERCE STORES
          </div>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: 48, fontWeight: 400, lineHeight: 1.15, color: DARK }}>
            Make more sales
          </h1>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: 48, fontWeight: 400, lineHeight: 1.15, fontStyle: "italic", color: "#B0B8C4", marginBottom: 28 }}>
            from the traffic you already have.
          </h1>
          <p style={{ fontSize: 18, color: BODY, lineHeight: 1.65, maxWidth: 520, margin: "0 auto 40px" }}>
            You don't need more visitors. You need more of the visitors you already have to actually buy. Grunt figures out what's stopping them and fixes it — automatically.
          </p>
          <Btn>Get More Sales — Free</Btn>
        </div>

        <div style={{ height: 1, background: BD }} />

        {/* ━━━ THE REAL PROBLEM ━━━ */}
        <F>
          <div style={{ padding: "56px 0 40px" }}>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 32, fontWeight: 400, color: DARK, lineHeight: 1.25, marginBottom: 20 }}>
              You're not short on traffic.
              <br /><span style={{ fontStyle: "italic", color: "#B0B8C4" }}>You're short on answers.</span>
            </h2>
            <p style={{ fontSize: 16, color: BODY, lineHeight: 1.75, marginBottom: 16 }}>
              People are coming to your store. They're looking at your products. Some of them are spending real time on your pages. But they're leaving without buying — and you don't know what to fix because none of your tools tell you what's actually going wrong.
            </p>
            <p style={{ fontSize: 16, color: BODY, lineHeight: 1.75 }}>
              So you keep trying things. New photos. Lower prices. A sale. A different theme. And when nothing works, you think: <em>"Maybe I need more traffic."</em> You don't. You need to understand the traffic you have.
            </p>
          </div>
        </F>

        {/* ━━━ WHY CURRENT TOOLS CAN'T HELP YOU SELL MORE ━━━ */}
        <F delay={60}>
          <div style={{ padding: "32px 28px", borderRadius: 18, background: BG2, border: `1px solid ${BD}`, marginBottom: 48 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 20 }}>
              YOUR TOOLS COUNT THINGS. THEY DON'T FIX THINGS.
            </div>

            {[
              {
                name: "Google Analytics",
                problem: "It counts your visitors. It tells you how many left. It shows you percentages. But it can't tell you why someone who spent 4 minutes on your product page didn't buy. It can't tell you what would have changed their mind. It counts — it doesn't help you sell."
              },
              {
                name: "Shopify Analytics",
                problem: "It shows you your conversion rate — say, 1.2%. Great. Now what? Which products have the problem? What part of the page is causing it? What should you change? It gives you the score. It doesn't give you the play."
              },
              {
                name: "Heatmaps (Hotjar, Lucky Orange, etc.)",
                problem: "They show you colored blobs and session recordings. To find a pattern, you'd need to watch 50+ recordings and take notes. Nobody does that. And even if you did — a heatmap can't tell you why someone hesitated. It just shows you where they clicked."
              },
            ].map((tool, i) => (
              <div key={i} style={{ padding: "18px 0", borderBottom: i < 2 ? `1px solid ${BD}` : "none" }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: DARK, marginBottom: 6 }}>{tool.name}</div>
                <div style={{ fontSize: 14, color: BODY, lineHeight: 1.65 }}>{tool.problem}</div>
              </div>
            ))}

            <div style={{ marginTop: 18, padding: "16px 18px", borderRadius: 10, background: BG, border: `1px solid ${BD}`, textAlign: "center" }}>
              <p style={{ fontSize: 14, color: DARK, fontWeight: 500 }}>
                These tools were built to measure your store. Not to grow it.
              </p>
            </div>
          </div>
        </F>

        {/* ━━━ GRUNT: BUILT TO HELP YOU SELL ━━━ */}
        <F delay={60}>
          <div style={{ textAlign: "center", padding: "0 0 40px" }}>
            <Mascot size={48} />
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 34, fontWeight: 400, color: DARK, marginTop: 16, marginBottom: 14, lineHeight: 1.25 }}>
              Grunt was built to
              <br /><span style={{ fontStyle: "italic", color: "#B0B8C4" }}>help you sell more.</span>
            </h2>
            <p style={{ fontSize: 16, color: BODY, lineHeight: 1.7, maxWidth: 500, margin: "0 auto" }}>
              It doesn't just watch your visitors — it understands them. It sees the exact moment they decided not to buy, figures out why, and then fixes the problem on your store. Automatically.
            </p>
          </div>
        </F>

        {/* ━━━ THE BEFORE/AFTER STORY ━━━ */}
        <F delay={60}>
          <div style={{ marginBottom: 48 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 20 }}>
              WHAT THIS LOOKS LIKE IN REAL LIFE
            </div>
            <BeforeAfter />
          </div>
        </F>

        {/* ━━━ THE 3 THINGS GRUNT DOES ━━━ */}
        <F delay={60}>
          <div style={{ marginBottom: 48, borderTop: `1px solid ${BD}`, paddingTop: 48 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 20 }}>
              THREE THINGS. THAT'S IT.
            </div>
            {[
              {
                n: "1",
                t: "Finds the problem",
                d: "Grunt watches how every visitor behaves — where they pause, what they go back to, whether they approach the Buy button, how they interact with the price. Then it connects the dots across all visitors and identifies the specific thing that's stopping people from buying on each page."
              },
              {
                n: "2",
                t: "Explains it in words you understand",
                d: "Not \"your bounce rate is 78%.\" Instead: \"Visitors on your hoodie page are interested in the product but don't see enough value at this price. They're reading reviews looking for justification and not finding it.\" Now you know exactly what's wrong."
              },
              {
                n: "3",
                t: "Fixes it on your store",
                d: "Grunt has AI that writes the actual fix — new product copy, repositioned reviews, stronger value callouts — and deploys it to your live Shopify store. Takes about 12 seconds. You can undo it with one click if you don't like it. No developer needed. No freelancer. No waiting."
              },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 18, padding: "24px 0", borderBottom: i < 2 ? `1px solid ${BD}` : "none" }}>
                <div style={{ width: 34, height: 34, borderRadius: 10, background: BG2, border: `1px solid ${BD}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, color: MUTED, flexShrink: 0 }}>{item.n}</div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: DARK, marginBottom: 4 }}>{item.t}</div>
                  <div style={{ fontSize: 14, color: BODY, lineHeight: 1.7 }}>{item.d}</div>
                </div>
              </div>
            ))}
          </div>
        </F>

        {/* ━━━ THE MATH (NON-SCARY VERSION) ━━━ */}
        <F delay={60}>
          <div style={{ padding: "28px 28px", borderRadius: 18, background: BG2, border: `1px solid ${BD}`, marginBottom: 48 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 16 }}>
              SIMPLE MATH
            </div>
            <p style={{ fontSize: 16, color: "#444", lineHeight: 1.8, marginBottom: 16 }}>
              Say you get 50 visitors a week. Right now, maybe 1 of them buys.
            </p>
            <p style={{ fontSize: 16, color: "#444", lineHeight: 1.8, marginBottom: 16 }}>
              That doesn't mean the other 49 hated your product. Some of them were just browsing. But some of them — maybe 5 or 10 — were genuinely interested. They read your page. They looked at the price. They thought about it.
            </p>
            <p style={{ fontSize: 16, color: DARK, lineHeight: 1.8, fontWeight: 500, marginBottom: 16 }}>
              If you could turn just one more of those into a sale every week — that's double your sales. Same traffic. Same ads. Same product.
            </p>
            <p style={{ fontSize: 15, color: BODY, lineHeight: 1.8 }}>
              That's what Grunt does. It finds the visitors who almost bought, figures out what stopped them, and fixes the thing that would have gotten them over the line.
            </p>
          </div>
        </F>

        {/* ━━━ THIS ISN'T FOR BIG STORES ONLY ━━━ */}
        <F delay={60}>
          <div style={{ marginBottom: 48 }}>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, fontWeight: 400, color: DARK, marginBottom: 16 }}>
              This works at any size.
            </h3>
            <div style={{ display: "grid", gap: 10 }}>
              {[
                { stage: "Just launched, no sales yet?", answer: "Perfect. Grunt will help you understand why your first visitors aren't converting — so you're not guessing from day one." },
                { stage: "A few sales but can't grow?", answer: "Grunt will find the specific thing that's capping your growth. Not a vague suggestion — the exact problem on the exact page." },
                { stage: "Spending on ads but not making it back?", answer: "Your ads might be fine. The problem might be what happens after the click. Grunt shows you what visitors do on your store and why they're not converting." },
              ].map((item, i) => (
                <div key={i} style={{ padding: "18px 20px", borderRadius: 14, border: `1px solid ${BD}`, background: BG }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: DARK, marginBottom: 4 }}>{item.stage}</div>
                  <div style={{ fontSize: 14, color: BODY, lineHeight: 1.6 }}>{item.answer}</div>
                </div>
              ))}
            </div>
          </div>
        </F>

        {/* ━━━ VS ALTERNATIVES ━━━ */}
        <F delay={60}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 48 }}>
            <div style={{ padding: "20px 16px", borderRadius: 14, border: `1px solid ${BD}`, textAlign: "center" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: MUTED, marginBottom: 8 }}>Hire someone</div>
              <div style={{ fontFamily: "var(--serif)", fontSize: 22, color: DARK }}>$1,500+</div>
              <div style={{ fontSize: 12, color: MUTED, marginTop: 4 }}>Weeks. They guess too.</div>
            </div>
            <div style={{ padding: "20px 16px", borderRadius: 14, border: `1px solid ${BD}`, textAlign: "center" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: MUTED, marginBottom: 8 }}>More ad spend</div>
              <div style={{ fontFamily: "var(--serif)", fontSize: 22, color: DARK }}>$$$</div>
              <div style={{ fontSize: 12, color: MUTED, marginTop: 4 }}>More traffic, same problem.</div>
            </div>
            <div style={{ padding: "20px 16px", borderRadius: 14, background: BG2, border: `1px solid ${BD}`, textAlign: "center" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 4, marginBottom: 8 }}>
                <Mascot size={13} />
                <span style={{ fontSize: 13, fontWeight: 600, color: DARK }}>Grunt</span>
              </div>
              <div style={{ fontFamily: "var(--serif)", fontSize: 22, color: DARK }}>Free</div>
              <div style={{ fontSize: 12, color: BODY, marginTop: 4 }}>Minutes. Based on evidence.</div>
            </div>
          </div>
        </F>

        {/* ━━━ CTA ━━━ */}
        <F delay={60}>
          <div style={{ textAlign: "center", padding: "48px 0 36px", borderTop: `1px solid ${BD}` }}>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 38, fontWeight: 400, lineHeight: 1.2, marginBottom: 12 }}>
              Get more sales.
              <br /><span style={{ fontStyle: "italic", color: "#B0B8C4" }}>Without spending more on ads.</span>
            </h2>
            <p style={{ fontSize: 16, color: BODY, marginBottom: 32, lineHeight: 1.6, maxWidth: 480, margin: "0 auto 32px" }}>
              Install Grunt in 30 seconds. It starts watching your visitors immediately. Your first diagnosis is free. Works whether you get 5 visitors a day or 5,000.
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
            <p style={{ fontSize: 14, fontWeight: 500, color: DARK, marginBottom: 4 }}>Want to see what Grunt finds before you install?</p>
            <p style={{ fontSize: 13, color: MUTED, marginBottom: 14 }}>Drop your store URL. We'll take a look. Free.</p>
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
