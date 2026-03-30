# 🗺️ ForestPro - Codemap
DAFTAR ISI:
Visual project structure (ASCII art)
Component dependency graph
Package dependencies diagram
Page sections flow (wireframe)
Three.js scene architecture
UI components map
File size overview
State management diagram
Quick reference table

## 📊 Visual Project Structure

```
d:\FORESTPRO\web\
│
├── 📱 APP (Next.js App Router)
│   │
│   ├── layout.tsx ─────────────────────────────────────────────────┐
│   │   │                                                           │
│   │   ├── Metadata: title, description, icons                    │
│   │   ├── Fonts: Geist, Geist_Mono                               │
│   │   ├── Import: globals.css                                     │
│   │   └── Analytics: @vercel/analytics                           │
│   │                                                               │
│   ├── page.tsx ◄──────────────────────────────────────────────────┘
│   │   │
│   │   ├── <Header />
│   │   ├── <Hero3DScene />
│   │   ├── <AboutSection />
│   │   ├── <DataWidgets />
│   │   ├── <FeaturesSection />
│   │   └── <ContactSection />
│   │
│   └── globals.css
│       ├── Tailwind imports
│       ├── CSS Variables (light/dark)
│       └── Theme configuration
│
├── 🧩 COMPONENTS
│   │
│   ├── header.tsx
│   │   └── Fixed navigation bar dengan logo & links
│   │
│   ├── hero-3d-scene.tsx ──────────► lib/three-utils.ts
│   │   └── 3D forest scene dengan Three.js
│   │
│   ├── about-section.tsx
│   │   └── Company info, vision, mission (Bahasa Indonesia)
│   │
│   ├── data-widgets.tsx
│   │   └── Scope of Works dengan peta Indonesia
│   │
│   ├── features-section.tsx
│   │   └── Corporate Values infographic
│   │
│   ├── contact-section.tsx ────────► ui/button.tsx
│   │   │                    ────────► ui/input.tsx
│   │   └── Contact form dengan state management
│   │
│   ├── theme-provider.tsx
│   │   └── Theme context wrapper
│   │
│   └── 📂 ui/ (57 shadcn/ui components)
│       ├── button.tsx ─────────────► lib/utils.ts (cn)
│       ├── input.tsx ──────────────► lib/utils.ts (cn)
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── toast.tsx
│       ├── form.tsx
│       └── ... (52 more components)
│
├── 🪝 HOOKS
│   │
│   ├── use-mobile.ts
│   │   └── Deteksi mobile device (breakpoint: 768px)
│   │
│   └── use-toast.ts
│       └── Toast notification system dengan reducer
│
├── 📚 LIB
│   │
│   ├── three-utils.ts
│   │   ├── createForestScene()
│   │   │   ├── Scene setup
│   │   │   ├── Lighting (ambient + directional)
│   │   │   ├── Terrain (procedural)
│   │   │   ├── Trees (50x)
│   │   │   ├── Particles (500x)
│   │   │   └── Animation loop
│   │   ├── createTree()
│   │   └── generateTreePositions()
│   │
│   └── utils.ts
│       └── cn() - Tailwind class merger
│
├── 🎨 STYLES
│   └── globals.css (backup/alternative)
│
└── 📂 PUBLIC (static assets)
    ├── icon.svg
    ├── icon-light-32x32.png
    ├── icon-dark-32x32.png
    ├── apple-icon.png
    └── placeholder-*.{png,svg,jpg}
```

---

## 🔗 Component Dependencies

```
┌─────────────────────────────────────────────────────────────────────────┐
│                              page.tsx                                    │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
        ┌───────────────────────────┼───────────────────────────┐
        │                           │                           │
        ▼                           ▼                           ▼
┌───────────────┐         ┌─────────────────┐         ┌─────────────────┐
│    Header     │         │   Hero3DScene   │         │  AboutSection   │
│  (standalone) │         │                 │         │  (standalone)   │
└───────────────┘         └────────┬────────┘         └─────────────────┘
                                   │
                                   ▼
                          ┌─────────────────┐
                          │  three-utils.ts │
                          │                 │
                          │  ┌───────────┐  │
                          │  │  Three.js │  │
                          │  └───────────┘  │
                          └─────────────────┘

        ┌───────────────────────────┼───────────────────────────┐
        │                           │                           │
        ▼                           ▼                           ▼
┌───────────────┐         ┌─────────────────┐         ┌─────────────────┐
│  DataWidgets  │         │ FeaturesSection │         │ ContactSection  │
│  (standalone) │         │  (standalone)   │         │                 │
└───────────────┘         └─────────────────┘         └────────┬────────┘
                                                               │
                                              ┌────────────────┼────────────────┐
                                              │                │                │
                                              ▼                ▼                ▼
                                       ┌──────────┐     ┌──────────┐     ┌──────────┐
                                       │  Button  │     │  Input   │     │  utils   │
                                       │   (ui)   │     │   (ui)   │     │   (cn)   │
                                       └──────────┘     └──────────┘     └──────────┘
```

---

## 📦 Package Dependencies

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           FORESTPRO WEB                                  │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
    ┌───────────────────────────────┼───────────────────────────────────┐
    │                               │                                   │
    ▼                               ▼                                   ▼
┌─────────┐                   ┌───────────┐                      ┌───────────┐
│ Next.js │                   │   React   │                      │ Three.js  │
│ 16.2.0  │                   │  19.2.4   │                      │  0.160.0  │
└─────────┘                   └───────────┘                      └───────────┘
    │                               │
    │                               │
    ▼                               ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                              STYLING                                     │
├─────────────────────────────────────────────────────────────────────────┤
│  Tailwind CSS 4.2.0  │  tw-animate-css 1.3.3  │  PostCSS 8.5           │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                            UI COMPONENTS                                 │
├─────────────────────────────────────────────────────────────────────────┤
│  @radix-ui/* (20+ packages)  │  lucide-react  │  cmdk  │  vaul         │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                             UTILITIES                                    │
├─────────────────────────────────────────────────────────────────────────┤
│  clsx  │  tailwind-merge  │  class-variance-authority  │  date-fns     │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                           FORM & VALIDATION                              │
├─────────────────────────────────────────────────────────────────────────┤
│  react-hook-form  │  @hookform/resolvers  │  zod                        │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 🎯 Page Sections Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                         HEADER (fixed)                              │ │
│  │  🌲 ForestPro    │    Features  │  Impact  │  Contact  │  Sign In  │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                      HERO 3D SCENE (100vh)                          │ │
│  │                                                                      │ │
│  │              ╔═══════════════════════════════════╗                  │ │
│  │              ║    Sustainable Forest Management   ║                  │ │
│  │              ║          ForestPro                 ║                  │ │
│  │              ║                                    ║                  │ │
│  │              ║  [Get Started]    [Learn More]     ║                  │ │
│  │              ╚═══════════════════════════════════╝                  │ │
│  │                                                                      │ │
│  │                    🌲🌲🌲 3D Forest Scene 🌲🌲🌲                      │ │
│  │                                                                      │ │
│  │                           ↓ (scroll)                                │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                      ABOUT SECTION (#about)                         │ │
│  │  ┌──────────────────┐  ┌────────────────────────────────────────┐  │ │
│  │  │                  │  │  Deskripsi Perusahaan                  │  │ │
│  │  │   Team Photo     │  │  ─────────────────────                 │  │ │
│  │  │                  │  │  Misi Kami                             │  │ │
│  │  │                  │  │  Komitmen Tim                          │  │ │
│  │  │   Professional   │  │  Visi Kami                             │  │ │
│  │  │   with Map       │  │                                        │  │ │
│  │  │                  │  │  ┌────────────────────────────────┐   │  │ │
│  │  └──────────────────┘  │  │         Solusi Kami            │   │  │ │
│  │                        │  └────────────────────────────────┘   │  │ │
│  │                        └────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                    DATA WIDGETS (#impact)                           │ │
│  │                      Scope of Works                                 │ │
│  │  ┌──────────────────────────────────────────────────────────────┐  │ │
│  │  │                  Indonesia Forest Map                         │  │ │
│  │  └──────────────────────────────────────────────────────────────┘  │ │
│  │  ┌──────────────────────────────────────────────────────────────┐  │ │
│  │  │                  Services Legend                              │  │ │
│  │  └──────────────────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                   FEATURES SECTION (#values)                        │ │
│  │                      Corporate Values                               │ │
│  │  ┌──────────────────────────────────────────────────────────────┐  │ │
│  │  │              Corporate Values Infographic                     │  │ │
│  │  │   Transparency │ Integrity │ Intelligence │ Innovation       │  │ │
│  │  └──────────────────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                   CONTACT SECTION (#contact)                        │ │
│  │                       Get in Touch                                  │ │
│  │  ┌──────────────────────────────────────────────────────────────┐  │ │
│  │  │  Full Name: [_______________]  Email: [_______________]      │  │ │
│  │  │  Organization: [_______________]                              │  │ │
│  │  │  Message:                                                     │  │ │
│  │  │  [                                                        ]   │  │ │
│  │  │  [                                                        ]   │  │ │
│  │  │                                                               │  │ │
│  │  │                    [  Send Message  ]                         │  │ │
│  │  │  ─────────────────────────────────────────────────────────   │  │ │
│  │  │  📍 Jakarta    │    📧 hello@forestpro.id    │    📞 +62...  │  │ │
│  │  └──────────────────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 🌳 Three.js Scene Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         THREE.JS SCENE                                   │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
        ┌───────────────────────────┼───────────────────────────┐
        │                           │                           │
        ▼                           ▼                           ▼
┌───────────────┐         ┌─────────────────┐         ┌─────────────────┐
│    CAMERA     │         │    LIGHTING     │         │    OBJECTS      │
│               │         │                 │         │                 │
│ Perspective   │         │ Ambient Light   │         │ Terrain         │
│ FOV: 75°      │         │ intensity: 0.6  │         │ 200x200 plane   │
│ Position:     │         │                 │         │ procedural      │
│ (0, 15, 30)   │         │ Directional     │         │ height          │
│               │         │ Light           │         │                 │
│ Controls:     │         │ intensity: 0.8  │         │ Trees (50x)     │
│ - Mouse move  │         │ shadows: on     │         │ trunk + foliage │
│ - Auto rotate │         │                 │         │                 │
└───────────────┘         └─────────────────┘         │ Particles       │
                                                      │ (500x)          │
                                                      │ floating leaves │
                                                      └─────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                         ANIMATION LOOP                                   │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  requestAnimationFrame() ──┐                                            │
│                            │                                            │
│  ┌─────────────────────────▼─────────────────────────────────────────┐  │
│  │                                                                    │  │
│  │  1. Camera Position Update                                         │  │
│  │     ├── Auto-rotate: sin/cos(time) * 40                           │  │
│  │     └── Mouse control: lerp to target position                    │  │
│  │                                                                    │  │
│  │  2. Particle Animation                                             │  │
│  │     └── Y position -= 0.1 (falling effect)                        │  │
│  │                                                                    │  │
│  │  3. Tree Animation                                                 │  │
│  │     └── rotation.z = sin(time + index) * 0.02 (sway)              │  │
│  │                                                                    │  │
│  │  4. Render                                                         │  │
│  │     └── renderer.render(scene, camera)                            │  │
│  │                                                                    │  │
│  └────────────────────────────────────────────────────────────────────┘  │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 🎨 UI Components Map

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        SHADCN/UI COMPONENTS                              │
│                         (components/ui/)                                 │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│   📝 FORMS      │  │   🧭 NAVIGATION │  │   💬 FEEDBACK   │
├─────────────────┤  ├─────────────────┤  ├─────────────────┤
│ • input         │  │ • navigation-   │  │ • alert         │
│ • textarea      │  │   menu          │  │ • alert-dialog  │
│ • button        │  │ • menubar       │  │ • toast         │
│ • checkbox      │  │ • breadcrumb    │  │ • toaster       │
│ • radio-group   │  │ • tabs          │  │ • sonner        │
│ • select        │  │ • pagination    │  │ • progress      │
│ • slider        │  │                 │  │                 │
│ • switch        │  │                 │  │                 │
│ • form          │  │                 │  │                 │
│ • field         │  │                 │  │                 │
│ • input-group   │  │                 │  │                 │
│ • input-otp     │  │                 │  │                 │
│ • label         │  │                 │  │                 │
└─────────────────┘  └─────────────────┘  └─────────────────┘

┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│   🪟 OVERLAYS   │  │   📊 DATA       │  │   🎛 INTERACTIVE│
├─────────────────┤  ├─────────────────┤  ├─────────────────┤
│ • dialog        │  │ • table         │  │ • accordion     │
│ • drawer        │  │ • avatar        │  │ • collapsible   │
│ • sheet         │  │ • badge         │  │ • command       │
│ • popover       │  │ • calendar      │  │ • toggle        │
│ • hover-card    │  │ • carousel      │  │ • toggle-group  │
│ • tooltip       │  │ • chart         │  │ • button-group  │
│ • dropdown-menu │  │ • empty         │  │                 │
│ • context-menu  │  │                 │  │                 │
└─────────────────┘  └─────────────────┘  └─────────────────┘

┌─────────────────┐  ┌─────────────────┐
│   🎨 LAYOUT     │  │   📐 UTILITY    │
├─────────────────┤  ├─────────────────┤
│ • card          │  │ • scroll-area   │
│ • separator     │  │ • skeleton      │
│ • aspect-ratio  │  │ • spinner       │
│ • resizable     │  │ • kbd           │
│ • sidebar ★     │  │ • item          │
│   (21KB)        │  │                 │
└─────────────────┘  └─────────────────┘
```

---

## 📋 File Size Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         FILE SIZE DISTRIBUTION                           │
└─────────────────────────────────────────────────────────────────────────┘

Large Files (>5KB):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
sidebar.tsx        ████████████████████████████████████████████  21.6 KB
chart.tsx          ████████████████████                           9.8 KB
three-utils.ts     ████████████████                               8.0 KB
dropdown-menu.tsx  █████████████████                              8.4 KB
context-menu.tsx   █████████████████                              8.3 KB
menubar.tsx        █████████████████                              8.4 KB
calendar.tsx       ███████████████                                7.7 KB
navigation-menu.tsx████████████████                               6.6 KB
select.tsx         ████████████                                   6.3 KB
field.tsx          ████████████                                   6.1 KB

Medium Files (2-5KB):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
carousel.tsx       ███████████                                    5.6 KB
about-section.tsx  ██████████                                     5.3 KB
input-group.tsx    ██████████                                     5.0 KB
contact-section.tsx██████████                                     5.0 KB
toast.tsx          █████████                                      4.9 KB
command.tsx        █████████                                      4.8 KB
globals.css (app)  █████████                                      4.5 KB
item.tsx           █████████                                      4.5 KB
globals.css (styles)████████                                      4.4 KB
drawer.tsx         ████████                                       4.3 KB
sheet.tsx          ████████                                       4.1 KB
dialog.tsx         ████████                                       4.0 KB
alert-dialog.tsx   ████████                                       3.9 KB
use-toast.ts       ████████                                       3.9 KB
form.tsx           ███████                                        3.8 KB
pagination.tsx     █████                                          2.7 KB
breadcrumb.tsx     █████                                          2.4 KB
hero-3d-scene.tsx  █████                                          2.3 KB
input-otp.tsx      █████                                          2.3 KB
empty.tsx          █████                                          2.4 KB
button-group.tsx   █████                                          2.2 KB
button.tsx         █████                                          2.1 KB
accordion.tsx      █████                                          2.1 KB
resizable.tsx      █████                                          2.0 KB
card.tsx           █████                                          2.0 KB
tabs.tsx           █████                                          2.0 KB
slider.tsx         █████                                          2.0 KB
table.tsx          █████                                          2.5 KB
toggle-group.tsx   █████                                          1.9 KB
tooltip.tsx        █████                                          1.9 KB
```

---

## 🔄 State Management

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         STATE MANAGEMENT                                 │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                      ContactSection State                                │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  formState: {                                                           │
│    name: string,                                                        │
│    email: string,                                                       │
│    company: string,                                                     │
│    message: string                                                      │
│  }                                                                      │
│                                                                          │
│  submitted: boolean  ──► Controls success message visibility            │
│  loading: boolean    ──► Controls button loading state                  │
│                                                                          │
│  Flow:                                                                  │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐          │
│  │  Input   │───►│ onChange │───►│ setState │───►│  Render  │          │
│  └──────────┘    └──────────┘    └──────────┘    └──────────┘          │
│                                                                          │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐          │
│  │  Submit  │───►│ loading  │───►│ timeout  │───►│ success  │          │
│  │  Form    │    │  true    │    │  500ms   │    │ message  │          │
│  └──────────┘    └──────────┘    └──────────┘    └──────────┘          │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                        Toast State (Reducer)                             │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  State: { toasts: ToasterToast[] }                                      │
│                                                                          │
│  Actions:                                                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │  ADD_TOAST  │  │UPDATE_TOAST │  │DISMISS_TOAST│  │REMOVE_TOAST │    │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘    │
│         │                │                │                │            │
│         ▼                ▼                ▼                ▼            │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                         REDUCER                                  │   │
│  │  ┌─────────────────────────────────────────────────────────┐    │   │
│  │  │ ADD: prepend toast, limit to TOAST_LIMIT (1)            │    │   │
│  │  │ UPDATE: map & merge toast by id                          │    │   │
│  │  │ DISMISS: set open=false, queue for removal               │    │   │
│  │  │ REMOVE: filter out toast by id                           │    │   │
│  │  └─────────────────────────────────────────────────────────┘    │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                     Hero3DScene State (Refs)                             │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  Internal State (in three-utils.ts):                                    │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ animationId: number       ──► requestAnimationFrame ID          │   │
│  │ mouseX: number            ──► Normalized mouse X (-1 to 1)      │   │
│  │ mouseY: number            ──► Normalized mouse Y (-1 to 1)      │   │
│  │ isAutoRotating: boolean   ──► Auto-rotate mode flag             │   │
│  │ lastInteractionTime: Date ──► Last user interaction timestamp   │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  Event Listeners:                                                       │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │ mousemove   │  │ touchmove   │  │ mouseup     │  │ resize      │    │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘    │
│         │                │                │                │            │
│         ▼                ▼                ▼                ▼            │
│  Update mouseX/Y   Update mouseX/Y   Check idle time   Update camera   │
│  Stop auto-rotate  Stop auto-rotate  Resume auto-rot   aspect ratio    │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 🎯 Quick Reference

### Import Aliases

```typescript
@/components  →  ./components
@/components/ui  →  ./components/ui
@/lib  →  ./lib
@/hooks  →  ./hooks
```

### Key Files to Modify

| Untuk mengubah... | Edit file... |
|-------------------|--------------|
| Warna tema | `app/globals.css` |
| Metadata SEO | `app/layout.tsx` |
| Konten halaman | `app/page.tsx` |
| Navigasi | `components/header.tsx` |
| Hero 3D | `lib/three-utils.ts` |
| Form kontak | `components/contact-section.tsx` |

### Scripts

```bash
pnpm dev      # Development server
pnpm build    # Production build
pnpm start    # Production server
pnpm lint     # ESLint
```

---

*Codemap dibuat pada: 28 Maret 2026*
