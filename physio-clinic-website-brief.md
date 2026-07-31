# Physiotherapy Clinic — Website Build Brief

**Concept:** Movement is the medicine
**Stack:** React + Vite + Tailwind + Framer Motion
**Deliverable:** Single-page marketing site with booking form

---

## 1. Core idea

Physio isn't a product, it's a **change over time**. The site's central motion metaphor is *range of motion itself* — things start restricted and open up as the visitor scrolls. Every transition should feel like a joint loosening, not like a web animation.

**Guiding rule:** nothing bounces, nothing snaps.

| Property | Value |
|---|---|
| Duration | 400–700ms |
| Easing | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Stagger interval | 60ms |
| Feel | Patient, controlled, deliberate |

Physio is patient work; the site should move like a good therapist does.

---

## 2. Design system

### Palette

| Token | Hex | Use |
|---|---|---|
| `bg` | `#F7F9F8` | Page background — warm off-white, not clinical white |
| `surface` | `#FFFFFF` | Cards, form fields |
| `ink` | `#14261F` | Body and heading text — deep green-black |
| `primary` | `#1F7A5C` | Recovery green — joints, active states, key numbers |
| `accent` | `#E8A87C` | Warm terracotta — CTAs, stage labels |
| `muted` | `#6B7F76` | Captions, eyebrows, secondary text |

Avoid the default medical blue + stethoscope-icon look. Green and terracotta on warm off-white reads as *care* rather than *hospital*.

### Typography

- **Display:** Fraunces or Instrument Serif — human, not corporate-medical
- **Body:** Inter, 17px base, 1.7 line-height
- **Data/captions:** Inter, uppercase, letter-spacing `0.15em`, 13px

### Layout

- Spacing on an 8px scale
- Section padding: 96px desktop / 56px mobile
- Radius: 16px on cards, 999px on buttons
- Max content width: 1200px

---

## 3. Page structure

### 3.1 Hero — "Movement is the medicine"

Split layout. Left: headline plus primary CTA (**Book an assessment**). Right: a line-art SVG figure.

On load, the figure's limb draws itself in via `stroke-dashoffset` over ~1.2s. Subtle, sets the tone immediately.

### 3.2 Range of Motion — the signature section

The piece that carries the whole concept. A pinned section where scroll progress drives a knee (or shoulder) angle from **20° → 140°**. A degree counter ticks up alongside it, and three captions cross-fade at thresholds:

| Scroll progress | Caption |
|---|---|
| 0–33% | **Week 1** — restricted, painful, guarded |
| 33–66% | **Week 4** — controlled loading, strength returning |
| 66–100% | **Week 8** — full function, back to your life |

The visitor is literally scrolling someone through recovery. Full code in section 4.

### 3.3 Conditions we treat

Grid of cards: Sports injury, Back & neck, Post-surgical rehab, Neuro, Geriatric, Pediatric.

- **Hover:** card lifts 4px, icon rotates 6°, a thin accent line sweeps left-to-right underneath
- **Entry:** grid staggers in on viewport entry at 60ms intervals

### 3.4 Our process — 4 steps

Vertical timeline: **Assess → Diagnose → Treat → Strengthen**.

A connecting line draws downward as you scroll (`scaleY` tied to scroll progress), and each step's dot fills in when the line reaches it. Numbered markers are appropriate here — this is a real sequence, and the order carries information.

### 3.5 Outcomes

A draggable before/after comparison slider on a posture photo. If real photos aren't available, substitute an animated stat bar:

> avg. **62%** pain reduction in 6 weeks

Numbers animate once, on entry. Never loop.

### 3.6 Therapist profiles

Grayscale photo → color on hover (300ms). A cheap effect, but it reads as "we bring things back to life," which is on-message.

### 3.7 Testimonials + Booking

Testimonials presented as journey cards with a "Week 9" tag. Booking form limited to four fields:

1. Name
2. Phone
3. Condition (dropdown)
4. Preferred time

Button label: **Book an assessment**. Success toast: **Booked**. Keep the verb consistent through the whole flow.

---

## 4. Signature section — working code

```jsx
import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";

export default function RangeOfMotion() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const p = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  const angle = useTransform(p, [0, 1], [20, 140]);
  const degrees = useTransform(angle, (v) => `${Math.round(v)}°`);

  const stages = [
    { label: "Week 1", text: "Restricted, painful, guarded movement." },
    { label: "Week 4", text: "Controlled loading. Strength returning." },
    { label: "Week 8", text: "Full function. Back to your life." },
  ];

  return (
    <section ref={ref} className="relative h-[300vh] bg-[#F7F9F8]">
      <div className="sticky top-0 flex h-screen items-center justify-center gap-16 px-8">
        {/* Leg diagram */}
        <svg viewBox="0 0 200 240" className="h-[380px] w-auto">
          {/* thigh — fixed */}
          <line x1="40" y1="30" x2="40" y2="120"
                stroke="#14261F" strokeWidth="8" strokeLinecap="round" />
          {/* knee joint */}
          <circle cx="40" cy="120" r="9" fill="#1F7A5C" />
          {/* shin — rotates with scroll */}
          <motion.line
            x1="40" y1="120" x2="40" y2="215"
            stroke="#1F7A5C" strokeWidth="8" strokeLinecap="round"
            style={{ rotate: reduce ? 80 : angle, originX: "40px", originY: "120px" }}
          />
        </svg>

        {/* Readout */}
        <div className="max-w-sm">
          <motion.p className="font-serif text-7xl text-[#1F7A5C] tabular-nums">
            {degrees}
          </motion.p>
          <p className="mt-1 text-sm uppercase tracking-widest text-[#6B7F76]">
            Knee flexion
          </p>

          <div className="relative mt-10 h-32">
            {stages.map((s, i) => (
              <Stage key={s.label} stage={s} index={i} progress={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stage({ stage, index, progress }) {
  const start = index / 3;
  const opacity = useTransform(
    progress,
    [start - 0.08, start + 0.04, start + 0.29, start + 0.36],
    [0, 1, 1, 0]
  );

  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <p className="font-medium text-[#E8A87C]">{stage.label}</p>
      <p className="mt-2 font-serif text-2xl leading-snug text-[#14261F]">
        {stage.text}
      </p>
    </motion.div>
  );
}
```

**Note on the refactor:** the stage captions live in their own `Stage` component rather than calling `useTransform` inside a `.map()`. Hooks in a loop happen to work when the array length is constant, but it's fragile — extract it from the start.

---

## 5. Reusable entry animation

One variant, used across every section. Consistency of motion is what makes a site feel designed rather than decorated.

```jsx
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

<motion.div
  variants={rise}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.3 }}
>
```

---

## 6. Accessibility — non-negotiable for this audience

`useReducedMotion` is not optional here. A meaningful share of physio patients have vestibular issues, concussion recovery, or migraines, and scroll-jacked motion can genuinely make them unwell.

- [ ] Static fallback for **every** scroll-driven section
- [ ] `prefers-reduced-motion` respected globally
- [ ] Visible keyboard focus rings on all interactive elements
- [ ] Form inputs have real `<label>` elements, not placeholder-only
- [ ] Contrast ≥ 4.5:1 for body text (check `muted` on `bg`)
- [ ] Phone number is a `tel:` link — a patient in pain wants to call, not scroll
- [ ] Alt text on all therapist and outcome photos

---

## 7. Suggested file structure

```
src/
  components/
    Hero.jsx
    RangeOfMotion.jsx      # signature section
    Conditions.jsx
    Process.jsx
    Outcomes.jsx
    Therapists.jsx
    Testimonials.jsx
    BookingForm.jsx
    ui/
      Section.jsx          # shared padding + rise variant wrapper
      Card.jsx
  lib/
    motion.js              # rise variant, easing constants
  data/
    conditions.js
    therapists.js
    testimonials.js
  App.jsx
  index.css                # Tailwind + font imports + CSS vars
```

Keep content in `data/` as plain arrays so the clinic can hand you copy edits without touching components.

---

## 8. Build order

1. Tailwind config with the palette and type scale as design tokens
2. Static layout for all sections, no animation at all
3. Content pass — real copy from the clinic, real photos
4. `rise` variant applied globally
5. Range of Motion section (build last; it's the hardest and everything else should be stable first)
6. Booking form + `react-hook-form` validation
7. Reduced-motion pass and keyboard audit
8. Lighthouse: target 90+ on performance and accessibility
9. Deploy to Vercel

---

## 9. Content checklist for the clinic

Things to collect before build step 3:

- Clinic name, logo, tagline
- Full list of conditions treated
- Therapist names, credentials, specialisms, photos
- 3–5 patient testimonials (with written consent)
- Any real outcome statistics — these are far stronger than invented ones
- Clinic address, hours, phone, WhatsApp
- Booking system: do they use one already, or does the form email them?

---

## 10. Dependencies

```bash
npm create vite@latest physio-clinic -- --template react
cd physio-clinic
npm install framer-motion react-hook-form
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Framer Motion only — no GSAP, no Lenis, no AOS. One animation library keeps the bundle small and the code readable.
