# ITL Design System — Industrial Platform Concept V3

Source: Stitch project "ITL Homepage Concept" (ID: 7374391790042689306), screen "ITL - Industrial Platform Concept V3"

---

## Design Philosophy

**"The Kinetic Architect"** — Industrial Editorial aesthetic. Clean, brutalist, engineering-forward.

- Zero border-radius everywhere (0px absolute rule)
- No 1px decorative borders — use background tonal shifts for separation
- No soft shadows — use hard color blocks
- Spacing-driven layout (generous whitespace)
- Intentional asymmetry; diagonal motifs at low opacity for depth
- Industrial Red is the only accent — never mixed with other bright colors

---

## Color Tokens

| Token | Hex | Usage |
|---|---|---|
| `primary` | `#ad1500` | Brand identity |
| `primary-container` / red accent | `#D32F16` | CTAs, borders, active states, table headers |
| `background` / `surface` | `#f9f9f9` | Page background, white sections |
| `on-background` / `on-surface` | `#1a1c1c` | Primary text, dark sections |
| `surface-container-low` | `#f3f3f4` | Card/form backgrounds |
| `surface-container` | `#eeeeee` | Table row dividers |
| `surface-container-highest` | `#e2e2e2` | Disabled/subtle backgrounds |
| `secondary` | `#5e5e5e` | Body text, labels |
| `dark-bg` | `#1A1C1C` | Dark sections (metrics strip, header dark mode, footer, hero right col) |

---

## Typography

| Role | Font | Notes |
|---|---|---|
| Headlines | Inter 900 | All-caps, tracking-tighter |
| Body | Inter 400–700 | Sentence case |
| Labels / technical | Work Sans 400–600 | All-caps, tracking-widest |

**Import:**
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&family=Work+Sans:wght@400;500;600&display=swap" rel="stylesheet"/>
```

---

## Utilities

```css
.diagonal-accent {
  background: linear-gradient(45deg, transparent 48%, #D32F16 48%, #D32F16 52%, transparent 52%);
  background-size: 60px 60px;
}
.technical-label {
  font-family: 'Work Sans', sans-serif;
}
```

---

## Layout — Section by Section

### 1. Header (TopAppBar)
- `bg-white border-b-4 border-[#D32F16] fixed top-0 z-50 px-10 py-6`
- Logo: `text-[#D32F16] font-black text-3xl tracking-tighter`
- Nav: Network (active — red underline), Rail, Road, Air, Maritime, Logistics
  - Active: `text-[#D32F16] border-b-4 border-[#D32F16] pb-1 font-black uppercase tracking-tighter text-sm`
  - Inactive: `text-[#1A1C1C] font-medium hover:bg-[#D32F16] hover:text-white uppercase tracking-tighter text-sm px-2`
- Buttons: `TRACKING` (dark bg, red hover) + `GET QUOTE` (red bg, dark hover)

### 2. Hero
- `grid grid-cols-1 lg:grid-cols-12 min-h-[870px]`
- **Left (7 cols):** `bg-white p-10 lg:p-20 flex flex-col justify-center relative overflow-hidden`
  - Diagonal accent decoration top-right corner (opacity-20)
  - Headline: `font-black text-6xl md:text-8xl text-[#1A1C1C] leading-[0.9] uppercase tracking-tighter`
    - "KINETIC" (black) + `<br/>` + `<span class="text-[#D32F16]">PRECISION.</span>`
  - Subtext: Work Sans, `text-xl text-secondary max-w-xl mb-12 uppercase tracking-wide`
  - **Quote form:** `bg-surface-container-low p-8 border-l-8 border-[#D32F16]`
    - 3-col grid: Origin (location_on icon), Destination (flag icon), Cargo Type (select)
    - Labels: Work Sans, `text-xs font-bold uppercase tracking-widest text-secondary`
    - Inputs: `bg-white p-4 flex items-center gap-3`, no border
    - Submit: `w-full mt-6 bg-[#D32F16] text-white py-5 font-black uppercase text-xl tracking-tighter`
- **Right (5 cols):** `bg-[#1A1C1C] relative min-h-[400px]`
  - Background image: `absolute inset-0 w-full h-full object-cover grayscale opacity-60 mix-blend-luminosity`
  - Glass overlay card (bottom): `bg-white/10 backdrop-blur-md p-6 border-l-4 border-[#D32F16] text-white`
    - Label: Work Sans, red, `text-xs font-bold uppercase tracking-widest`
    - Text: `text-2xl font-black uppercase tracking-tighter`

### 3. Metrics Strip
- `bg-[#1A1C1C] py-12 px-10 border-y-4 border-[#D32F16]`
- `max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12`
- Numbers: `text-5xl font-black tracking-tighter` — alternating `text-[#D32F16]` and `text-white`
- Labels: Work Sans, `text-xs text-white/60 uppercase tracking-widest mt-2`
- Data: 120+ Active Countries / 99.9% Reliability Rating / 4.2M TEU Annual Vol. / 24/7 NOC Operations

### 4. Services Grid
- `py-24 px-10 bg-white`
- Header row: heading left + `[ SCALABLE ARCHITECTURE ]` right
  - Label above heading: Work Sans, `text-sm font-bold uppercase tracking-[0.3em] text-[#D32F16]`
  - Heading: `text-6xl font-black uppercase tracking-tighter leading-none text-[#1A1C1C]`
- Cards: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1`
  - Card: `group bg-surface-container-low p-10 hover:bg-[#1A1C1C] transition-colors duration-200`
  - Icon: Material Symbol, `text-4xl text-[#D32F16] group-hover:text-white mb-8`
  - Title: `text-3xl font-black uppercase tracking-tighter mb-4 group-hover:text-white`
  - Description: Work Sans, `text-sm text-secondary group-hover:text-white/70 mb-8 leading-relaxed`
  - Link: `inline-flex items-center gap-2 font-['Work_Sans'] text-xs font-bold uppercase tracking-widest text-[#D32F16] border-b-2 border-[#D32F16] pb-1`

| Card | Icon | Title | Description |
|---|---|---|---|
| 1 | `train` | Rail Container Transportation | Cross-continental heavy-load corridors connecting major industrial hubs with zero-latency scheduling. |
| 2 | `local_shipping` | Road Logistics & Drayage | Precision last-mile delivery and regional hauling utilizing the industry's most modern fleet assets. |
| 3 | `flight_takeoff` | International Air Freight | Priority cargo solutions for time-critical assets. Global reach with Tier-1 carrier priority. |

### 5. Process Section (ITL Manifest Flow)
- `py-24 px-10 bg-surface-container-low`
- Heading: `text-5xl font-black uppercase tracking-tighter mb-12 text-[#1A1C1C]`
- Steps: same 3 steps (Digital Integration / Algorithmic Routing / Kinetic Execution)
  - Step number: `text-4xl font-black text-[#D32F16] opacity-30 group-hover:opacity-100 transition-opacity`
  - Title: `text-2xl font-black uppercase tracking-tighter mb-2`
  - Desc: Work Sans, `text-sm text-secondary leading-relaxed uppercase tracking-tight`
- Right image: `bg-white p-2`, grayscale warehouse image
  - Red border overlay: `border-[16px] border-[#D32F16] -m-4 pointer-events-none opacity-50`
  - "TRANSFORMING THE MARKET" label: `absolute -bottom-8 -right-8 bg-[#D32F16] text-white p-12 font-black text-4xl uppercase tracking-tighter leading-none`

### 6. Live Freight Manifest
- `py-24 px-10 bg-white`
- Header row: heading left + "SYSTEM ONLINE" pulsing dot right
  - Dot: `w-2 h-2 bg-[#D32F16] animate-pulse rounded-full`
- Table: `w-full text-left border-collapse`
- `<thead>`: `bg-[#D32F16] text-white` — Work Sans, `text-[10px] font-bold uppercase tracking-[0.2em]`
- Columns: Route ID | Origin | Destination | Transit Time | Reliability Index | Action
- Row hover: `hover:bg-surface-container-low`
- Route ID: `font-bold text-[#1A1C1C]`
- Reliability Index: `text-[#D32F16]`
- Action: `RESERVE SLOT` button, `text-[#D32F16] font-bold border-b-2 border-[#D32F16]`

| Route ID | Origin | Destination | Transit Time | Reliability Index |
|---|---|---|---|---|
| ITL-992-RAIL | Shanghai Terminal | Duisburg Hub | 14 Days | 98.4% |
| ITL-104-AIR | Frankfurt Intl | JFK New York | 12 Hours | 99.1% |
| ITL-441-SEA | Port of Busan | Rotterdam Europort | 28 Days | 96.8% |

### 7. CTA Section
- `bg-[#D32F16] py-32 px-10 relative overflow-hidden`
- diagonal-accent overlay at `opacity-10`
- Headline: `text-white text-6xl md:text-9xl font-black uppercase tracking-tighter leading-none mb-12 text-center`
  - "DEPLOY\nYOUR FREIGHT."
- Buttons:
  - "START QUOTING": `bg-white text-[#1A1C1C] py-6 px-10 font-black uppercase tracking-tighter text-2xl hover:bg-[#1A1C1C] hover:text-white`
  - "CONSULT ANALYST": `border-4 border-white text-white py-6 px-10 font-black uppercase tracking-tighter text-2xl hover:bg-white hover:text-[#D32F16]`

### 8. Footer
- `bg-[#1A1C1C] border-t-8 border-[#D32F16] grid grid-cols-1 md:grid-cols-2 px-10 py-16 gap-12`
- Left: logo (`text-white font-black text-2xl`), description (Work Sans, gray, `text-xs uppercase tracking-widest`), copyright
- Right: 2-col grid — "Network" column + "Legal" column
  - Link hover: `hover:text-[#D32F16] transition-colors`

---

## Material Symbols

```html
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
```

Usage: `<span class="material-symbols-outlined">icon_name</span>`

Icons used: `location_on`, `flag`, `train`, `local_shipping`, `flight_takeoff`, `arrow_forward`
