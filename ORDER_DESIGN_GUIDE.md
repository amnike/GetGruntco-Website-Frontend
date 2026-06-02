# Order Landing Page — Complete Design & Branding Guide
> Sections: Colors · Typography · Spacing · Components · Border Radius · Shadows · Icons · Animation · Section Blueprints · Nav/Footer · Page Wrapper · SEO · Responsive · **Visual Weight & Cleanliness** · What NOT to Do
> Route: `/build-app` | Stack: React 18 + TypeScript + Tailwind CSS + shadcn/ui

---

## 1. Brand Identity

### Product Name
- Platform: **Grunt** (the parent AI platform)
- This page's product: **Order** (restaurant & store management)
- Tagline: *"One plan is all you need to manage everything effortlessly and grow with confidence."*

### Voice & Tone
- Direct, confident, no fluff
- Short declarative sentences: *"One plan. All channels. Grow with confidence."*
- No exclamation marks in headings. Reserve them for CTAs only if needed.
- Use "you/your" — speak to the business owner
- Currency is **SAR** (Saudi Riyal) — never USD on this page

---

## 2. Color Palette

All colors are applied via Tailwind utility classes. Never use custom `style={}` for color unless matching exact brand hex.

### Primary Brand Colors
| Role | Tailwind Class | Hex | Usage |
|---|---|---|---|
| **Brand Cream** (page bg) | `bg-[#f8f6f1]` | `#f8f6f1` | Hero bg, alternating section bg, FAQ bg |
| **Brand Orange** (accent) | `text-orange-500` / `bg-orange-500` | `#f97316` | Headings accent, icons, CTA bg, check icons, badge text |
| **Orange hover** | `bg-orange-600` | `#ea6d0e` | CTA button hover state |
| **Dark Orange (icon bg)** | `bg-orange-50` | `#fff7ed` | Feature card icon backgrounds |
| **Gray-900 (primary text)** | `text-gray-900` | `#111827` | H1, H2, card titles, body bold |
| **Gray-600 (body text)** | `text-gray-600` | `#4b5563` | Hero subtitle |
| **Gray-500 (secondary text)** | `text-gray-500` | `#6b7280` | Section subtitles, body copy, FAQ answers |
| **Gray-400 (muted)** | `text-gray-400` | `#9ca3af` | Small labels, footnotes, pricing sub-text |
| **White** | `bg-white` | `#ffffff` | Alternating section bg, card surfaces |
| **Near-black CTA** | `bg-[#111111]` / `bg-gray-900` | `#111111` / `#111827` | Final dark CTA section bg, primary dark buttons |

### Contextual UI Colors (used in mockup cards only)
| Role | Tailwind Class |
|---|---|
| Emerald (positive, growth) | `bg-emerald-500`, `text-emerald-500` |
| Blue (channel: app orders) | `bg-blue-500` |
| Violet (channel: QR) | `bg-violet-500` |
| Blue tint (bg) | `bg-blue-50`, `border-blue-100` |

### Do NOT use on this page
- `text-primary` / `bg-primary` (resolves to green `hsl(142,70%,49%)` — wrong for Order)
- Purple/violet as accent (that's the old "Build An App" palette — retired)
- Red as anything other than data indicators inside mockup cards

---

## 3. Typography

### Font Stack
| Type | Font | Import source |
|---|---|---|
| **Body / UI (default)** | System sans-serif (`font-sans`) | Tailwind default (`ui-sans-serif, system-ui, -apple-system, ...`) |
| **Display / decorative** | Playfair Display (`font-serif`) | Google Fonts — loaded in `client/index.html` |

> `font-serif` is available for decorative pull-quotes or brand moments. **All headings on the Order page use `font-bold` with the sans-serif stack**, not Playfair. Do not switch to serif for this page.

### Type Scale (Tailwind classes — use exactly)
| Element | Size class | Weight | Color | Notes |
|---|---|---|---|---|
| **H1 hero** | `text-4xl md:text-5xl lg:text-6xl` | `font-bold` | `text-gray-900` + accent span `text-orange-500` | `leading-tight tracking-tight` |
| **H2 section** | `text-3xl md:text-4xl` | `font-bold` | `text-gray-900` | `leading-tight tracking-tight` |
| **Section eyebrow** | `text-sm` | `font-semibold` | `text-orange-500` | `uppercase tracking-widest mb-4` |
| **Body large** | `text-lg md:text-xl` | `font-normal` | `text-gray-600` | Hero subtitle |
| **Body regular** | `text-lg` | `font-normal` | `text-gray-500` | Section body copy, `leading-relaxed` |
| **Card title** | base (`text-base`) | `font-semibold` | `text-gray-900` | Feature card, mockup labels |
| **Card body** | `text-sm` | `font-normal` | `text-gray-500` | Feature card description |
| **Label / badge** | `text-xs` | `font-medium` | varies | Pill badges, footnotes |
| **Price number** | `text-5xl sm:text-6xl` | `font-bold` | `text-gray-900` | Pricing section |
| **Price unit** | `text-lg` | `font-normal` | `text-gray-500` | "/ Month" |
| **Pricing footnote** | `text-sm` / `text-xs` | `font-normal` | `text-gray-400` | Annual price, add-ons |
| **Bullet text** | base | `font-normal` | `text-gray-600` | With CheckCircle2 icon |
| **FAQ question** | base | `font-medium` | `text-gray-900` | AccordionTrigger |
| **FAQ answer** | base | `font-normal` | `text-gray-500` | `leading-relaxed` |
| **CTA button text** | `text-base` | `font-semibold` | `text-white` or `text-gray-900` | |
| **Nav badge** | `text-xs` | `font-medium` | `text-white` on dark bg | `tracking-wide` |

---

## 4. Spacing & Layout

### Max Widths
| Context | Class |
|---|---|
| Hero, pricing (focused) | `max-w-4xl mx-auto` |
| Feature grid, 2-column sections | `max-w-5xl mx-auto` |
| FAQ, narrow CTA | `max-w-2xl mx-auto` |

### Section Vertical Padding
| Section type | Padding |
|---|---|
| Hero | `pt-32 pb-16` (accounts for fixed navbar) |
| Standard section | `py-20 sm:py-24` or `py-16 sm:py-24` |
| Large feature sections | `py-20 sm:py-28` |
| Final CTA | `py-20` |

### Section Horizontal Padding
Always: `px-4 sm:px-8` on every `<section>` — never more, never less.

### Grid Layouts
| Use case | Grid classes |
|---|---|
| Feature cards (18 items) | `grid sm:grid-cols-2 lg:grid-cols-3 gap-4` |
| 2-column text + visual | `grid lg:grid-cols-2 gap-12 items-center` |
| Button group (stacked → row) | `flex flex-col sm:flex-row gap-3 justify-center` |

### Section Alternation Pattern
Sections alternate backgrounds for visual rhythm:
```
Hero          → bg-[#f8f6f1]   (cream)
Pricing       → bg-white
Features      → bg-[#f8f6f1]   (cream)
Loyalty       → bg-white
Delivery      → bg-[#f8f6f1]   (cream)
Order Mgmt    → bg-white
Branch/Driver → bg-[#f8f6f1]   (cream)
FAQ           → bg-white
Final CTA     → bg-[#111111]   (near-black)
```

---

## 5. Components

### Buttons

#### Primary CTA (dark — most CTAs above the fold)
```jsx
<Button className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8 py-3 text-base">
  Subscribe Now
  <ArrowRight className="ml-2 h-4 w-4" />
</Button>
```

#### Primary CTA (orange — final dark section only)
```jsx
<Button className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8 py-3 text-base font-semibold">
  Subscribe Now
  <ArrowRight className="ml-2 h-4 w-4" />
</Button>
```

#### Secondary / Ghost (on light bg)
```jsx
<Button variant="outline" className="rounded-full px-8 py-3 text-base border-gray-300">
  Speak to an expert
</Button>
```

#### Secondary / Ghost (on dark bg — final CTA section)
```jsx
<Button variant="outline" className="rounded-full px-8 py-3 text-base border-white/20 text-white hover:bg-white/10 hover:text-white">
  Speak to an expert
</Button>
```

**Rules:**
- All buttons use `rounded-full` — no squared or `rounded-lg` buttons
- Icon always `ml-2 h-4 w-4` when present, placed after text
- Padding standard: `px-8 py-3` for full-size, `px-10` for emphasized hero CTA

### Badge / Eyebrow Pill
```jsx
<div className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-1.5 rounded-full text-xs font-medium tracking-wide shadow-sm">
  <Zap className="w-3 h-3 text-orange-400" />
  For Restaurants & Stores
</div>
```

### Feature Cards
```jsx
<div className="bg-white rounded-[20px] p-5 border border-gray-100 hover:shadow-md transition-shadow">
  <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center mb-3">
    <Icon className="w-5 h-5 text-orange-500" />
  </div>
  <p className="font-semibold text-gray-900 mb-1">{title}</p>
  <p className="text-sm text-gray-500">{desc}</p>
</div>
```

### Pricing Card
```jsx
<div className="bg-[#f8f6f1] rounded-[24px] p-8 sm:p-10 border border-gray-100">
  <div className="flex items-baseline justify-center gap-2 mb-2">
    <span className="text-5xl sm:text-6xl font-bold text-gray-900">250</span>
    <span className="text-lg text-gray-500">/ Month</span>
  </div>
  <p className="text-gray-400 text-sm mb-6">3,000 Paid annually</p>
  <p className="text-xs text-gray-400 mb-6">Additional branches: + SAR 600 / year</p>
  ...
</div>
```

### Mockup / Stat Cards (inside visual panels)
- Container: `bg-[#f8f6f1] rounded-[24px] p-8 border border-gray-100`
- Individual rows: `bg-white rounded-xl p-4 border border-gray-100`
- Progress bar track: `h-2 bg-gray-100 rounded-full overflow-hidden`
- Progress bar fill: `h-full bg-orange-500 rounded-full` (or emerald/blue for variant)

### Bullet / Checklist Items
```jsx
<ul className="space-y-3">
  <li className="flex gap-3 text-gray-600">
    <CheckCircle2 className="w-5 h-5 text-orange-500 flex-shrink-0" />
    <span>Feature text here</span>
  </li>
</ul>
```

### FAQ Accordion
```jsx
<AccordionItem
  className="bg-[#f8f6f1] border border-gray-100 rounded-[16px] px-6 overflow-hidden"
>
  <AccordionTrigger className="text-left font-medium text-gray-900 py-5 hover:no-underline">
    Question text
  </AccordionTrigger>
  <AccordionContent className="text-gray-500 pb-5 leading-relaxed">
    Answer text
  </AccordionContent>
</AccordionItem>
```

---

## 6. Border Radius Scale

| Element | Class |
|---|---|
| Section/large card | `rounded-[24px]` |
| Feature card | `rounded-[20px]` |
| FAQ item | `rounded-[16px]` |
| Icon container | `rounded-xl` (12px) |
| Progress bar | `rounded-full` |
| Buttons | `rounded-full` |
| Small inner row | `rounded-xl` |
| Pill badge | `rounded-full` |

---

## 7. Shadows & Borders

| Element | Shadow | Border |
|---|---|---|
| Feature cards | `hover:shadow-md transition-shadow` | `border border-gray-100` |
| Pricing card | none | `border border-gray-100` |
| Mockup panels | none | `border border-gray-100` |
| Inner mockup rows | none | `border border-gray-100` |
| Buttons | none (default) | outline buttons: `border-gray-300` |

---

## 8. Icons

- **Library:** `lucide-react` exclusively
- **Standard feature icon size:** `w-5 h-5` inside `w-10 h-10` container
- **Feature icon container:** `rounded-xl bg-orange-50` 
- **Feature icon color:** `text-orange-500`
- **Bullet/check icon:** `CheckCircle2` — `w-5 h-5 text-orange-500 flex-shrink-0`
- **CTA arrow:** `ArrowRight` — `ml-2 h-4 w-4`
- **Hero badge icon:** `Zap` — `w-3 h-3 text-orange-400`

Icons used on this page (all from lucide-react):
`Globe, Truck, Store, Headphones, Clock, Package, Star, QrCode, BarChart3, Ticket, MessageSquare, Bell, Palette, Smartphone, ClipboardList, MapPin, CreditCard, Users, ArrowRight, CheckCircle2, Zap`

---

## 9. Animation & Motion

### FadeIn Component (scroll-triggered)
Every major content block is wrapped in `<FadeIn>`. Copy this component exactly:

```tsx
function FadeIn({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`outline-none transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}
```

**Rules:**
- `threshold: 0.12` — triggers when 12% of element is visible
- `duration-700` — 700ms transition
- `translate-y-6` → `translate-y-0` (24px upward reveal)
- Fires once only (`obs.disconnect()` on trigger)
- `outline-none` prevents focus rings on the wrapper div

### No other animations on this page
- No marquees, no typewriter, no carousels, no looping CSS keyframes in page sections
- Hover transitions: `hover:shadow-md transition-shadow` on feature cards only

---

## 10. Section-by-Section Blueprint

### Section 1: Hero
- **Background:** `bg-[#f8f6f1]`
- **Padding:** `pt-32 pb-16 px-4 sm:px-8`
- **Max-width:** `max-w-4xl mx-auto text-center`
- **Structure:** Badge pill → H1 (black + orange accent span) → subtitle → button row → trust line
- **H1 accent pattern:** Second line of headline in `text-orange-500` via a `<span className="block text-orange-500">`
- **Trust line:** `text-sm text-gray-400` centered below buttons

### Section 2: Pricing
- **Background:** `bg-white`
- **Padding:** `py-20 sm:py-28 px-4 sm:px-8`
- **Max-width:** `max-w-2xl mx-auto text-center`
- **Eyebrow:** "Basic Plan" in `text-orange-500 uppercase tracking-widest text-sm font-semibold mb-4`
- **Price:** SAR not shown as symbol — write the number `250` in `text-5xl font-bold` then `/ Month` in `text-lg text-gray-500`
- **Annual note:** `text-gray-400 text-sm` — "3,000 Paid annually"
- **Add-on note:** `text-xs text-gray-400` — "Additional branches: + SAR 600 / year"
- **CTA:** dark button, `w-full sm:w-auto`
- **Mobile add-on footnote:** `text-xs text-gray-400 mt-4`

### Section 3: Features Grid
- **Background:** `bg-[#f8f6f1]`
- **Grid:** `sm:grid-cols-2 lg:grid-cols-3 gap-4`
- **Cards:** white background, orange icon + `rounded-[20px]`

### Sections 4–7: Two-column Feature Sections
Each follows this template:
```
Text side:
  H2 (3xl/4xl bold gray-900, leading-tight)
  Body paragraph (text-lg text-gray-500 leading-relaxed mb-6)
  Bullet list (CheckCircle2 orange, text-gray-600)

Visual side:
  Rounded card (#f8f6f1 or white bg, rounded-[24px] p-8)
  2–4 inner rows (bg-white/bg-gray-50 rounded-xl p-3/p-4)
```
- **Alternating order on mobile:** use `order-2 lg:order-1` / `order-1 lg:order-2` for visual-first on desktop layouts where text comes second

### Section 8: FAQ
- **Background:** `bg-white`
- **Each item background:** `bg-[#f8f6f1]` (cream cards on white section)
- **Accordion spacing:** `space-y-2`
- **Container:** shadcn `Accordion type="single" collapsible`

### Section 9: Final CTA
- **Background:** `bg-[#111111]` (near-black — hardcoded, not Tailwind `gray-900`)
- **H2:** `text-white`, 3xl/4xl
- **Subtitle:** `text-gray-400 text-lg mb-8`
- **Primary button:** `bg-orange-500 hover:bg-orange-600` (orange on dark — only place on page)
- **Secondary button:** ghost with `border-white/20 text-white hover:bg-white/10`
- **Footnote:** `text-xs text-gray-500 mt-6` — lists pricing add-ons

---

## 11. Navigation & Footer

Both are shared components — do not modify them for this page:
- `<Navbar />` from `@/components/navbar-general`
- `<FooterGeneral />` from `@/components/footer-general`
- Modal: `<SpeakToExpertModal onClose={() => setShowModal(false)} />` from `@/components/speak-to-expert-modal`

---

## 12. Page Wrapper

```jsx
<div className="min-h-screen overflow-x-hidden" dir="ltr">
```

- `dir="ltr"` is explicit — this page is always LTR even though the app supports Arabic RTL elsewhere
- `overflow-x-hidden` prevents horizontal scroll from animated elements

---

## 13. SEO Meta (useSEO hook)

```tsx
useSEO({
  title: "Order — Restaurant & Store Management Platform",
  description: "One plan to manage everything. Delivery, pickup, dine-in, loyalty, QR menus, and more — trusted by thousands of restaurants and stores.",
  path: "/build-app",
});
```

---

## 14. Responsive Breakpoints

Tailwind defaults (used throughout):
| Prefix | Min-width |
|---|---|
| `sm:` | 640px |
| `md:` | 768px |
| `lg:` | 1024px |

Key responsive patterns:
- Text sizes scale: `text-4xl md:text-5xl lg:text-6xl` (H1)
- Grids go: `1 col → sm: 2 col → lg: 3 col`
- Sections: single column stacked → `lg:grid-cols-2`
- Buttons: `flex-col sm:flex-row`
- Padding: `px-4 sm:px-8`

---

## 15. Anti-Bulkiness — The Compact Page Rules

This section documents the exact differences between the live Grunt page (compact, clean) and what the OpenCode Agent tends to produce (bulky, oversized). Every item here comes from a direct visual comparison.

---

### 15.0 The Root Problem

The agent defaults to "bigger = better". It upscales text, pads inputs, adds visible container boxes, and increases spacing between elements. The result looks like a puffed-up version of the real thing. The fix is to go **consistently smaller** at every level.

---

### 15.1 Hero Section — Exact Vertical Spacing

These gaps are tight on purpose. Do not increase them.

```
navbar (fixed, ~64px tall)
↓ pt-32 (128px top padding on hero section)

[badge pill]
↓ mb-6

[H1 — 2 lines]
↓ mb-6

[subtitle paragraph]
↓ mb-8

[button row]
↓ mb-8 (or just the natural section pb)

[trust line — small gray text]
↓ pb-16 (section bottom)
```

**Never use `mb-10` or `mb-12` between hero elements.** The live page uses `mb-6` heading → subtitle and `mb-8` subtitle → buttons. That's it.

---

### 15.2 Badge Pill — Keep It Small

```jsx
<div className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-1.5 rounded-full text-xs font-medium tracking-wide shadow-sm">
  <Zap className="w-3 h-3 text-orange-400" />
  For Restaurants & Stores
</div>
```

- `py-1.5` — NOT `py-2` or `py-2.5`
- `text-xs` — NOT `text-sm`
- Icon: `w-3 h-3` — NOT `w-4 h-4`
- `px-4` — NOT `px-5` or `px-6`

**Mistake the agent makes:** Uses `py-2 text-sm` which makes the pill look like a button.

---

### 15.3 Hero Buttons — Size & Gap

```jsx
<div className="flex flex-col sm:flex-row gap-3 justify-center">
  <Button className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8 py-3 text-base">
    Subscribe Now <ArrowRight className="ml-2 h-4 w-4" />
  </Button>
  <Button variant="outline" className="rounded-full px-8 py-3 text-base border-gray-300">
    Speak to an expert
  </Button>
</div>
```

- Gap between buttons: `gap-3` — NOT `gap-4`
- `px-8 py-3` — standard, don't upsize to `px-10 py-4`
- `text-base` on buttons — correct. The agent sometimes uses `text-lg`
- `rounded-full` on both buttons — but the submit modal button is `rounded-xl` (different context)

---

### 15.4 Logo Marquee — NO Visible Box

This is the clearest visual difference between the live page and the agent's version.

**✅ Correct — logos float directly on the background:**
```jsx
<div style={{ backgroundColor: "#f8f6f1" }} className="pb-12">
  <p className="text-xs text-gray-400 text-center mb-5 uppercase tracking-widest font-medium">
    Apps already built with Grunt
  </p>
  <div className="max-w-3xl mx-auto relative overflow-hidden rounded-2xl">
    {/* fade edges */}
    <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
      style={{ background: "linear-gradient(to right, #f8f6f1, transparent)" }} />
    <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
      style={{ background: "linear-gradient(to left, #f8f6f1, transparent)" }} />
    {/* scrolling logos */}
    <div className="app-marquee-track">...</div>
  </div>
</div>
```

**❌ What the agent does wrong:**
- Wraps logos in a `bg-white border border-gray-200 rounded-2xl` card → creates a visible white box
- Adds `shadow-sm` to the container → makes it even heavier
- Removes the gradient fade edges → logos hard-cut at the edges instead of fading out

**Rules:**
- No `bg-white` wrapper around the marquee
- No `border` on the marquee container
- No `shadow` on the marquee container
- Gradient fades on both sides are **required** for the soft fade effect
- Label text: `text-xs uppercase tracking-widest text-gray-400` — very muted, not a heading

---

### 15.5 Body Text — Never Upsize

| Element | ✅ Correct | ❌ Agent tends to use |
|---|---|---|
| Hero subtitle | `text-lg md:text-xl` | `text-xl md:text-2xl` |
| Section body | `text-lg text-gray-500` | `text-xl` or `text-base text-gray-700` |
| Card description | `text-sm text-gray-500` | `text-base text-gray-600` |
| Label above input | `text-xs font-medium` | `text-sm font-medium` |
| Trust/footnote line | `text-sm text-gray-400` | `text-base text-gray-500` |

The agent consistently goes one step up the type scale. Go one step **down** from whatever feels natural.

---

### 15.6 Section Headings — Weight Only, No Extra Size

```jsx
<h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-3">
  Everything you need.
</h2>
<p className="text-gray-500 text-lg">All included in your Basic Plan.</p>
```

- `mb-3` between H2 and subtitle — NOT `mb-4` or `mb-6`
- `mb-12` between the heading block and the content below it (grid, etc.)
- `text-3xl md:text-4xl` — the agent sometimes bumps this to `text-4xl md:text-5xl`

---

### 15.7 Internal Card Spacing — Stay Compact

Feature card internal layout:
```jsx
<div className="bg-white rounded-[20px] p-5 border border-gray-100">
  <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center mb-3">
    <Icon className="w-5 h-5 text-orange-500" />
  </div>
  <p className="font-semibold text-gray-900 mb-1">{title}</p>
  <p className="text-sm text-gray-500">{desc}</p>
</div>
```

| Element | ✅ Correct | ❌ Agent tends to use |
|---|---|---|
| Card padding | `p-5` | `p-6` or `p-8` |
| Icon container | `w-10 h-10 mb-3` | `w-12 h-12 mb-4` |
| Title → desc gap | `mb-1` | `mb-2` |
| Card grid gap | `gap-4` | `gap-6` |

---

### 15.8 Two-Column Section Gaps

```jsx
<div className="grid lg:grid-cols-2 gap-12 items-center">
```

`gap-12` — this is the exact gap. The agent uses `gap-16` or `gap-20` which makes the two columns float apart.

---

### 15.9 Overall Page "Density" Check

Before finishing any page, do a density audit:

1. **Badge pill** — should look like a small tag, not a button
2. **H1** — big and bold but not enormous. `text-4xl md:text-5xl lg:text-6xl` is the max
3. **Subtitle** — clearly subordinate to H1. `text-lg` max
4. **Button row** — buttons fit in one line on desktop. If they're wrapping, they're too big
5. **Logo section** — no visible container, just logos on the background
6. **Section headings** — `text-3xl md:text-4xl` max. Not the same size as H1
7. **Feature cards** — 3 per row on desktop, look grid-like not card-wall-like
8. **Bullet lists** — `space-y-3`, each line is one short sentence
9. **Visual panels** — inner rows are `p-3` or `p-4`, not `p-6`
10. **FAQ** — questions fit on one line on desktop. If wrapping, font is too big

---

## 16. Visual Weight & Layout Cleanliness

This is the most important section for getting the page to feel right. The Order page should feel **light, confident, and airy** — not dense, corporate, or heavy. Every decision below serves that goal.

---

### 15.1 Whitespace Is the Design

Generous vertical space is the single biggest reason the page doesn't feel clunky. Never compress sections to fit more content — use space to let each idea breathe.

| What | Rule |
|---|---|
| Between sections | `py-20 sm:py-24` minimum. Hero uses `pt-32` to clear the fixed navbar comfortably. |
| Between heading and body | Always `mb-4` or `mb-6` — never `mb-2` for large headings |
| Between body and CTA | `mb-8` minimum |
| Between bullet list items | `space-y-3` — not tighter |
| Between feature cards | `gap-4` — not `gap-2` or `gap-3` |
| Inside cards | `p-5` (feature cards) or `p-8` (visual panels) — never less |
| Inside FAQ items | `py-5` on trigger, `pb-5` on content |

**Rule:** If something looks tight, add space. Never remove space to fit more in.

---

### 15.2 Text Weight Hierarchy

The page uses only 3 font weights. Do not introduce others.

| Weight | Tailwind | Used for |
|---|---|---|
| **Bold** | `font-bold` | H1, H2 section headings only |
| **Semibold** | `font-semibold` | Card titles, button labels, eyebrow labels, stat labels |
| **Regular** (default) | `font-normal` | All body copy, bullets, FAQ answers, footnotes |
| **Medium** | `font-medium` | FAQ questions, badge pills |

**Rule:** Body copy is always `font-normal`. Never bold a paragraph or description text. The contrast between `font-bold` headings and `font-normal` body is what creates the clean editorial feel.

---

### 15.3 Color Restraint (The 3-Color Rule)

On any given section, use at most 3 colors:
1. The background (cream or white)
2. `text-gray-900` for headings / labels
3. `text-gray-500` or `text-gray-600` for body

Orange (`text-orange-500`) appears **only** as:
- The accent line in H1
- Icon fills
- CheckCircle2 bullets
- CTA button backgrounds
- Section eyebrow text

It never appears as body text, card backgrounds, or section backgrounds (except the `bg-orange-50` icon container tint).

**Rule:** If you're using orange in 4+ places on one section, you're overdoing it.

---

### 15.4 Card Weight — Keep Cards Light

Cards feel heavy when they have too much border, shadow, or padding variation. The rules:

- Feature cards: `border border-gray-100` (very faint, 1px) + no shadow at rest — `hover:shadow-md` only on hover
- Visual panel containers: `border border-gray-100` only — no shadow
- Inner rows inside visual panels: `border border-gray-100` — same treatment, never shadow
- Background colors inside cards: `bg-white` or `bg-gray-50` — never darker
- Do not stack multiple border colors on the same card

**Rule:** Cards should almost disappear into the page at rest. The content inside them is what matters.

---

### 15.5 Element Sizing — Don't Oversize

Everything has a "right" size. Bigger is not better here.

| Element | Max size | Why |
|---|---|---|
| Icon containers | `w-10 h-10` | Larger makes cards feel clunky |
| Icons inside containers | `w-5 h-5` | Proportional to the 40px container |
| Feature card padding | `p-5` | Enough breathing room, not wasteful |
| Pricing number | `text-5xl sm:text-6xl` | Large but not novelty-sized |
| Badge pill | `px-4 py-1.5 text-xs` | Compact — not a banner |
| CTA buttons | `px-8 py-3 text-base` | Substantial but not oversized |
| Progress bars in mockups | `h-2` | Thin = elegant |

---

### 15.6 Text Line Length

Never let paragraphs stretch full-width. Long lines break readability and make the page look cheap.

| Context | Max width |
|---|---|
| Hero subtitle | `max-w-2xl mx-auto` |
| Section body (centered) | `max-w-xl mx-auto` |
| Pricing section | `max-w-2xl mx-auto` |
| FAQ | `max-w-2xl mx-auto` |
| Two-column body text | Naturally constrained by `lg:grid-cols-2` — no extra cap needed |

---

### 15.7 Section Background Alternation = Visual Rhythm

The cream/white/cream/white pattern is not random — it signals a new topic to the reader without needing a divider line or border. Never use two adjacent sections with the same background. The only exception is the dark final CTA which acts as a hard stop.

```
cream → white → cream → white → cream → white → cream → white → near-black
```

Never add `border-t` or `divider` lines between sections. The background color change is the divider.

---

### 15.8 Two-Column Sections — Balance Rules

The `lg:grid-cols-2 gap-12` layout works because both columns feel equal weight. To preserve this:

- Text column: H2 + 1 paragraph + 4-item bullet list. No more.
- Visual column: 1 panel with 3–4 inner rows. No more.
- `gap-12` — never reduce this gap. The space between columns is part of the design.
- `items-center` — always vertically center the two columns

If the text column is getting too long, cut copy — don't shrink the visual column to compensate.

---

### 15.9 The "One Thing Per Section" Rule

Each section communicates exactly one idea:
- Pricing → how much it costs
- Features → the full list of what's included
- Loyalty → customer retention tools
- Delivery → delivery integration
- Order Mgmt → all the channels you can receive orders from
- Branch/Driver → the staff-facing apps
- FAQ → objections and questions
- CTA → convert

Never combine two pitches in one section. Never add a second H2 to a section. If you have more to say, make a new section.

---

## 16. Speak To Expert Modal — Exact Spec

This modal is the most commonly mis-built component. The agent's version was too large in every dimension. Use these exact values.

---

### Visual Diff: What Went Wrong

| Property | ❌ Agent's version | ✅ Correct |
|---|---|---|
| Title font size | ~`text-2xl` or larger | `text-xl` |
| Input padding | Tall, oversized | `px-3 py-2.5` |
| Input font size | `text-base` | `text-sm` |
| Option buttons | Large, `text-sm`+ | `text-xs`, compact |
| Name + Email layout | Stacked full-width | **Side-by-side** `grid-cols-2` |
| Submit button shape | `rounded-full` | `rounded-xl` |
| Submit button text size | `text-base` | `text-sm` |
| Max width | Too wide | `max-w-lg` (512px) |

---

### Modal Shell

```jsx
<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
  <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
  <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
```

- `max-w-lg` — 512px wide, never wider
- `rounded-2xl` — not `rounded-3xl`, not `rounded-xl`
- `p-4` on the outer wrapper = breathing room on small screens

---

### Modal Header (status bar)

```jsx
<div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100">
  <div className="flex items-center gap-2">
    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
    <span className="text-xs font-medium text-gray-500">
      {expertCount} expert{expertCount !== 1 ? "s" : ""} available to assist you
    </span>
  </div>
  <button className="text-gray-400 hover:text-gray-600 transition-colors">
    <X className="w-4 h-4" />
  </button>
</div>
```

- Status dot: `w-2 h-2 bg-emerald-400 animate-pulse` — small, not `w-3 h-3`
- Status text: `text-xs font-medium text-gray-500`
- Close icon: `w-4 h-4` — not `w-5 h-5`
- Header padding: `px-6 pt-5 pb-4` with `border-b border-gray-100`

---

### Form Body Padding

```jsx
<div className="px-6 py-6">
```

`px-6 py-6` — consistent all sides. Not `p-8`, not `px-8`.

---

### Title & Subtitle

```jsx
<h2 className="font-bold text-xl text-gray-900 mb-1">
  Let's get you set up right.
</h2>
<p className="text-sm text-gray-500 mb-6">
  A few quick questions so we can make the most of your time.
</p>
```

- Title: `text-xl font-bold` — **NOT** `text-2xl` or larger
- Subtitle: `text-sm text-gray-500 mb-6`
- Gap between title and subtitle: `mb-1` (tight intentionally)
- Gap after subtitle before fields: `mb-6`

---

### Field Gap

```jsx
<div className="flex flex-col gap-4">
```

`gap-4` between all field groups — not `gap-5` or `gap-6`.

---

### Name + Email Row — SIDE BY SIDE

```jsx
<div className="grid grid-cols-2 gap-3">
  <div>
    <label className="text-xs font-medium text-gray-600 block mb-1">Your name</label>
    <input
      placeholder="Nick"
      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
    />
  </div>
  <div>
    <label className="text-xs font-medium text-gray-600 block mb-1">Email</label>
    <input
      placeholder="nick@example.com"
      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
    />
  </div>
</div>
```

**Critical:** Name and Email are in a `grid grid-cols-2 gap-3` — they sit side-by-side. The agent stacked them full-width. Do not do that.

Input spec:
- `rounded-xl` (not `rounded-lg`, not `rounded-2xl`)
- `px-3 py-2.5` — not taller
- `text-sm` — not `text-base`
- `border border-gray-200`
- Focus: `focus:ring-2 focus:ring-gray-900 focus:border-transparent`

---

### Business Type Input (full width)

```jsx
<label className="text-xs font-medium text-gray-600 block mb-1">
  What kind of business do you run?
</label>
<input
  placeholder="e.g. dental clinic, clothing brand, real estate agency…"
  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
/>
```

Same input spec as above — `text-sm`, `py-2.5`, `rounded-xl`.

---

### Label Style (all labels)

```jsx
<label className="text-xs font-medium text-gray-600 block mb-1">
```

- Always `text-xs` — never `text-sm`
- `font-medium text-gray-600`
- `mb-1` before inputs, `mb-2` before button groups

---

### Website Option Buttons (3 across)

```jsx
<div className="grid grid-cols-3 gap-2">
  {["No", "Yes, outdated", "Yes, it's fine"].map(opt => (
    <button
      className="rounded-xl px-3 py-2.5 text-xs font-medium border border-gray-200 text-gray-600 hover:border-gray-400 transition-all"
    >
      {opt}
    </button>
  ))}
</div>
```

Selected state:
```jsx
className="rounded-xl px-3 py-2.5 text-xs font-medium border bg-gray-900 text-white border-gray-900"
```

Key values:
- `text-xs` — not `text-sm`
- `py-2.5` — not `py-3`
- `rounded-xl` — not `rounded-full`
- `gap-2` between buttons — not `gap-3`
- `grid-cols-3` — all 3 options in one row

---

### Goal Option Buttons (2×2 grid)

```jsx
<div className="grid grid-cols-2 gap-2">
  {["Get online", "Grow my sales", "Rebrand", "Launch something new"].map(opt => (
    <button
      className="rounded-xl px-3 py-2.5 text-xs font-medium border border-gray-200 text-gray-600 hover:border-gray-400 transition-all text-left"
    >
      {opt}
    </button>
  ))}
</div>
```

Same sizing as website buttons. `text-left` alignment.

---

### Submit Button

```jsx
<button className="w-full mt-6 rounded-xl py-3 text-sm font-semibold flex items-center justify-center gap-2 bg-gray-900 text-white hover:bg-gray-800 transition-all">
  Speak To Expert <ChevronRight className="w-4 h-4" />
</button>
```

- `rounded-xl` — **NOT** `rounded-full` (this is the most visible difference)
- `py-3` — not taller
- `text-sm font-semibold` — not `text-base`
- `mt-6` gap above it
- Icon: `ChevronRight w-4 h-4` — not `ArrowRight`
- Full width: `w-full`

---

### Error States

```jsx
{/* Input with error */}
className="... border-red-400 bg-red-50"

{/* Error message */}
<p className="text-[10px] text-red-500 mt-1">{error}</p>
```

- Error text: `text-[10px]` — smaller than anything else in the modal
- Error border: `border-red-400 bg-red-50`
- Button group error: `border-red-300` on unselected options

---

### Mobile Step Indicator (mobile only)

```jsx
<div className="flex items-center gap-1.5 mb-5">
  <div className="h-1.5 rounded-full w-6 bg-gray-900" />  {/* active */}
  <div className="h-1.5 rounded-full w-3 bg-gray-300" />  {/* inactive */}
</div>
```

- Active pill: `w-6 h-1.5 bg-gray-900`
- Inactive pill: `w-3 h-1.5 bg-gray-300`
- This only appears on mobile (`isMobile` flag, `< 640px`)
- On desktop: all fields show at once, no step indicator

---

### Full Size Summary

| Part | Key classes |
|---|---|
| Modal container | `max-w-lg rounded-2xl` |
| Header | `px-6 pt-5 pb-4 border-b border-gray-100` |
| Body | `px-6 py-6` |
| Title | `text-xl font-bold text-gray-900` |
| Subtitle | `text-sm text-gray-500` |
| Labels | `text-xs font-medium text-gray-600` |
| Inputs | `rounded-xl px-3 py-2.5 text-sm border-gray-200` |
| Name + Email | `grid grid-cols-2 gap-3` (side by side) |
| Option buttons | `rounded-xl px-3 py-2.5 text-xs` |
| Field groups | `gap-4` between them |
| Submit button | `rounded-xl py-3 text-sm font-semibold w-full` |
| Error text | `text-[10px] text-red-500` |

---

## 17. What NOT to Do

- Do not use `text-primary` / `bg-primary` (resolves to green — wrong for Order)
- Do not use purple/violet as accent (old "Build An App" palette)
- Do not use `rounded-lg` or `rounded-2xl` for cards — use `rounded-[20px]` or `rounded-[24px]`
- Do not use `font-serif` (Playfair Display) for headings on this page
- Do not add marquee scrolling, carousels, or looping animations in sections
- Do not use Stripe, WhatsApp, or developer-focused copy — this is a restaurant management SaaS page
- Do not show USD — all pricing is SAR
- Do not use `style={{ backgroundColor: ... }}` for anything except the exact cream `#f8f6f1` (inline style is acceptable for this one value since it's not a Tailwind preset)
