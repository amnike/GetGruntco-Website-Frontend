# Order Landing Page — Complete Design & Branding Guide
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

## 15. What NOT to Do

- Do not use `text-primary` / `bg-primary` (resolves to green — wrong for Order)
- Do not use purple/violet as accent (old "Build An App" palette)
- Do not use `rounded-lg` or `rounded-2xl` for cards — use `rounded-[20px]` or `rounded-[24px]`
- Do not use `font-serif` (Playfair Display) for headings on this page
- Do not add marquee scrolling, carousels, or looping animations in sections
- Do not use Stripe, WhatsApp, or developer-focused copy — this is a restaurant management SaaS page
- Do not show USD — all pricing is SAR
- Do not use `style={{ backgroundColor: ... }}` for anything except the exact cream `#f8f6f1` (inline style is acceptable for this one value since it's not a Tailwind preset)
