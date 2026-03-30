# 📚 ForestPro - Dokumentasi Lengkap

## 📋 Daftar Isi

1. [Gambaran Umum](#gambaran-umum)
2. [Tech Stack](#tech-stack)
3. [Struktur Project](#struktur-project)
4. [Codemap](#codemap)
5. [Komponen Utama](#komponen-utama)
6. [Hooks](#hooks)
7. [Library & Utilities](#library--utilities)
8. [Styling](#styling)
9. [Konfigurasi](#konfigurasi)
10. [Cara Menjalankan](#cara-menjalankan)
11. [Deployment](#deployment)

---

## 🌲 Gambaran Umum

**ForestPro** adalah website landing page untuk perusahaan yang bergerak di bidang **Sustainable Forest Management Solutions** di Indonesia. Website ini menampilkan:

- **Hero Section** dengan animasi 3D hutan interaktif menggunakan Three.js
- **About Section** yang menjelaskan visi, misi, dan komitmen perusahaan
- **Scope of Works** menampilkan peta area kerja di Indonesia
- **Corporate Values** menampilkan nilai-nilai perusahaan
- **Contact Form** untuk menghubungi tim ForestPro

### Target Audience
- Pemegang izin pengelolaan kawasan hutan
- Pemilik lahan (Forest and Other Land Uses)
- Pelaku usaha kehutanan di Indonesia

---

## 🛠 Tech Stack

### Framework & Runtime
| Teknologi | Versi | Deskripsi |
|-----------|-------|-----------|
| **Next.js** | 16.2.0 | React framework dengan App Router |
| **React** | 19.2.4 | UI Library |
| **TypeScript** | 5.7.3 | Type-safe JavaScript |

### Styling
| Teknologi | Versi | Deskripsi |
|-----------|-------|-----------|
| **Tailwind CSS** | 4.2.0 | Utility-first CSS framework |
| **tw-animate-css** | 1.3.3 | Animasi untuk Tailwind |

### UI Components
| Teknologi | Deskripsi |
|-----------|-----------|
| **shadcn/ui** | Component library berbasis Radix UI |
| **Radix UI** | Headless UI primitives |
| **Lucide React** | Icon library |

### 3D Graphics
| Teknologi | Versi | Deskripsi |
|-----------|-------|-----------|
| **Three.js** | 0.160.0 | 3D graphics library |

### Form & Validation
| Teknologi | Deskripsi |
|-----------|-----------|
| **React Hook Form** | Form management |
| **Zod** | Schema validation |

### Utilities
| Teknologi | Deskripsi |
|-----------|-----------|
| **clsx** | Conditional classnames |
| **tailwind-merge** | Merge Tailwind classes |
| **date-fns** | Date manipulation |
| **cmdk** | Command palette |

### Analytics
| Teknologi | Deskripsi |
|-----------|-----------|
| **Vercel Analytics** | Web analytics |

---

## 📁 Struktur Project

```
d:\FORESTPRO\web\
├── 📂 app/                    # Next.js App Router
│   ├── globals.css            # Global styles & CSS variables
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Homepage
│
├── 📂 components/             # React components
│   ├── 📂 ui/                 # shadcn/ui components (57 files)
│   ├── about-section.tsx      # Bagian About Us
│   ├── contact-section.tsx    # Form kontak
│   ├── data-widgets.tsx       # Scope of Works
│   ├── features-section.tsx   # Corporate Values
│   ├── header.tsx             # Navigation header
│   ├── hero-3d-scene.tsx      # Hero dengan 3D forest
│   └── theme-provider.tsx     # Theme context
│
├── 📂 hooks/                  # Custom React hooks
│   ├── use-mobile.ts          # Deteksi mobile device
│   └── use-toast.ts           # Toast notifications
│
├── 📂 lib/                    # Utility functions
│   ├── three-utils.ts         # Three.js forest scene
│   └── utils.ts               # Helper functions (cn)
│
├── 📂 styles/                 # Additional styles
│   └── globals.css            # Backup/alternative styles
│
├── 📂 public/                 # Static assets
│   ├── apple-icon.png         # Apple touch icon
│   ├── icon-dark-32x32.png    # Favicon (dark mode)
│   ├── icon-light-32x32.png   # Favicon (light mode)
│   ├── icon.svg               # SVG favicon
│   └── placeholder-*.{png,svg,jpg}  # Placeholder images
│
├── 📄 components.json         # shadcn/ui configuration
├── 📄 next.config.mjs         # Next.js configuration
├── 📄 package.json            # Dependencies
├── 📄 postcss.config.mjs      # PostCSS configuration
├── 📄 tsconfig.json           # TypeScript configuration
└── 📄 .gitignore              # Git ignore rules
```

---

## 🗺 Codemap

### Alur Aplikasi (Flow)

```
┌─────────────────────────────────────────────────────────────────┐
│                        app/layout.tsx                           │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  - Import fonts (Geist, Geist_Mono)                       │  │
│  │  - Setup metadata (title, description, icons)             │  │
│  │  - Vercel Analytics                                       │  │
│  └───────────────────────────────────────────────────────────┘  │
│                              │                                   │
│                              ▼                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                    app/page.tsx                            │  │
│  │  ┌─────────────────────────────────────────────────────┐  │  │
│  │  │  <Header />                                          │  │  │
│  │  │  <Hero3DScene />                                     │  │  │
│  │  │  <AboutSection />                                    │  │  │
│  │  │  <DataWidgets />                                     │  │  │
│  │  │  <FeaturesSection />                                 │  │  │
│  │  │  <ContactSection />                                  │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### Dependency Graph

```
app/page.tsx
    │
    ├── components/header.tsx
    │       └── (standalone, no dependencies)
    │
    ├── components/hero-3d-scene.tsx
    │       └── lib/three-utils.ts
    │               └── three (npm package)
    │
    ├── components/about-section.tsx
    │       └── (standalone, uses external images)
    │
    ├── components/data-widgets.tsx
    │       └── next/image
    │
    ├── components/features-section.tsx
    │       └── (standalone, uses external images)
    │
    └── components/contact-section.tsx
            ├── components/ui/button.tsx
            │       └── lib/utils.ts (cn function)
            └── components/ui/input.tsx
                    └── lib/utils.ts (cn function)
```

### UI Components Hierarchy

```
components/ui/
├── 🎨 Layout Components
│   ├── card.tsx
│   ├── separator.tsx
│   ├── aspect-ratio.tsx
│   └── resizable.tsx
│
├── 📝 Form Components
│   ├── input.tsx
│   ├── textarea.tsx
│   ├── button.tsx
│   ├── checkbox.tsx
│   ├── radio-group.tsx
│   ├── select.tsx
│   ├── slider.tsx
│   ├── switch.tsx
│   ├── form.tsx
│   ├── field.tsx
│   ├── input-group.tsx
│   ├── input-otp.tsx
│   └── label.tsx
│
├── 🧭 Navigation Components
│   ├── navigation-menu.tsx
│   ├── menubar.tsx
│   ├── breadcrumb.tsx
│   ├── tabs.tsx
│   └── pagination.tsx
│
├── 💬 Feedback Components
│   ├── alert.tsx
│   ├── alert-dialog.tsx
│   ├── toast.tsx
│   ├── toaster.tsx
│   ├── sonner.tsx
│   └── progress.tsx
│
├── 🪟 Overlay Components
│   ├── dialog.tsx
│   ├── drawer.tsx
│   ├── sheet.tsx
│   ├── popover.tsx
│   ├── hover-card.tsx
│   ├── tooltip.tsx
│   ├── dropdown-menu.tsx
│   └── context-menu.tsx
│
├── 📊 Data Display
│   ├── table.tsx
│   ├── avatar.tsx
│   ├── badge.tsx
│   ├── calendar.tsx
│   ├── carousel.tsx
│   ├── chart.tsx
│   └── empty.tsx
│
├── 🎛 Interactive Components
│   ├── accordion.tsx
│   ├── collapsible.tsx
│   ├── command.tsx
│   ├── toggle.tsx
│   ├── toggle-group.tsx
│   └── button-group.tsx
│
├── 📐 Utility Components
│   ├── scroll-area.tsx
│   ├── skeleton.tsx
│   ├── spinner.tsx
│   ├── kbd.tsx
│   └── item.tsx
│
└── 🏠 Layout System
    └── sidebar.tsx (21KB - komponen terbesar)
```

---

## 🧩 Komponen Utama

### 1. Header (`components/header.tsx`)

**Fungsi:** Navigation bar fixed di atas halaman

**Fitur:**
- Logo ForestPro dengan emoji 🌲
- Navigation links (Features, Impact, Contact)
- Sign In button (hidden di mobile)
- Backdrop blur effect

**Styling:**
- `fixed top-0` - Posisi fixed
- `bg-white/95 backdrop-blur-md` - Semi-transparent dengan blur
- `border-b border-border` - Border bawah

---

### 2. Hero3DScene (`components/hero-3d-scene.tsx`)

**Fungsi:** Hero section dengan animasi 3D hutan interaktif

**Fitur:**
- Canvas Three.js full-screen
- Overlay content dengan gradient
- Animasi scroll indicator
- CTA buttons (Get Started, Learn More)

**Dependency:**
- `lib/three-utils.ts` - Scene creation & animation

**Interaksi:**
- Mouse movement mengontrol kamera
- Auto-rotate setelah 5 detik idle
- Touch support untuk mobile

---

### 3. AboutSection (`components/about-section.tsx`)

**Fungsi:** Menampilkan informasi tentang perusahaan

**Konten:**
- Deskripsi perusahaan (dalam Bahasa Indonesia)
- Misi perusahaan
- Komitmen tim
- Visi perusahaan
- Solusi yang ditawarkan (3 kolom)

**Layout:**
- 2 kolom di desktop (gambar kiri, teks kanan)
- 1 kolom di mobile

**External Images:**
- Team photo dari Vercel Blob Storage
- Professional with map image

---

### 4. DataWidgets (`components/data-widgets.tsx`)

**Fungsi:** Menampilkan Scope of Works

**Konten:**
- Peta Indonesia dengan area hutan
- Services legend/infographic

**External Images:**
- Indonesia Forest Map
- Services diagram

---

### 5. FeaturesSection (`components/features-section.tsx`)

**Fungsi:** Menampilkan Corporate Values

**Konten:**
- Heading "Corporate Values"
- Infographic image dari Vercel Blob Storage

---

### 6. ContactSection (`components/contact-section.tsx`)

**Fungsi:** Form kontak untuk menghubungi tim

**State Management:**
```typescript
const [formState, setFormState] = useState({
  name: '',
  email: '',
  company: '',
  message: '',
});
const [submitted, setSubmitted] = useState(false);
const [loading, setLoading] = useState(false);
```

**Form Fields:**
- Full Name (required)
- Email Address (required)
- Organization (optional)
- Message (required)

**Contact Info:**
- Location: Jakarta, Indonesia
- Email: hello@forestpro.id
- Phone: +62 (XXX) XXX-XXXX

**UI Components Used:**
- `Button` dari `@/components/ui/button`
- `Input` dari `@/components/ui/input`

---

## 🪝 Hooks

### 1. useIsMobile (`hooks/use-mobile.ts`)

**Fungsi:** Deteksi apakah device adalah mobile

```typescript
const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = useState<boolean | undefined>(undefined);
  // ... listener untuk resize
  return !!isMobile;
}
```

**Penggunaan:**
```typescript
const isMobile = useIsMobile();
if (isMobile) {
  // render mobile view
}
```

---

### 2. useToast (`hooks/use-toast.ts`)

**Fungsi:** Toast notification system

**API:**
```typescript
const { toast, dismiss, toasts } = useToast();

// Menampilkan toast
toast({
  title: "Success",
  description: "Operation completed",
});

// Dismiss toast
dismiss(toastId);
```

**Konfigurasi:**
- `TOAST_LIMIT = 1` - Maksimal 1 toast
- `TOAST_REMOVE_DELAY = 1000000` - Delay sebelum auto-remove

**Actions:**
- `ADD_TOAST` - Tambah toast baru
- `UPDATE_TOAST` - Update toast existing
- `DISMISS_TOAST` - Dismiss toast
- `REMOVE_TOAST` - Remove toast dari state

---

## 📚 Library & Utilities

### 1. three-utils.ts (`lib/three-utils.ts`)

**Fungsi:** Membuat scene 3D hutan dengan Three.js

#### Fungsi Utama: `createForestScene(canvas)`

**Return:**
```typescript
{
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  renderer: THREE.WebGLRenderer,
  cleanup: () => void
}
```

**Komponen Scene:**

1. **Lighting**
   - Ambient Light (intensity: 0.6)
   - Directional Light dengan shadow (intensity: 0.8)

2. **Terrain**
   - PlaneGeometry 200x200 dengan 50x50 segments
   - Procedural height variation menggunakan sine wave
   - Warna: `#5a8c42` (hijau)

3. **Trees** (50 pohon)
   - Trunk: CylinderGeometry (warna: `#6d4c41`)
   - Foliage: ConeGeometry (warna: `#558b2f`)
   - Posisi random dalam radius 10-90

4. **Particles** (500 partikel)
   - Floating leaves/dust effect
   - Animasi jatuh ke bawah

**Interaksi:**
- Mouse/Touch move → Kontrol kamera
- Auto-rotate setelah 5 detik idle
- Responsive resize

#### Helper Functions:

```typescript
// Membuat satu pohon
function createTree(x: number, z: number): THREE.Group

// Generate posisi random untuk pohon
function generateTreePositions(count: number): {x: number, z: number}[]
```

---

### 2. utils.ts (`lib/utils.ts`)

**Fungsi:** Utility function untuk class names

```typescript
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

**Penggunaan:**
```typescript
cn("px-4 py-2", isActive && "bg-primary", className)
// Output: merged & deduplicated Tailwind classes
```

---

## 🎨 Styling

### CSS Variables (Light Mode)

```css
:root {
  --background: oklch(0.98 0.002 260);
  --foreground: oklch(0.15 0.02 260);
  --primary: oklch(0.35 0.08 140);        /* Hijau forest */
  --primary-foreground: oklch(0.98 0.002 260);
  --secondary: oklch(0.88 0.03 150);
  --accent: oklch(0.45 0.12 140);
  --muted: oklch(0.92 0.01 260);
  --border: oklch(0.92 0.01 260);
  --radius: 0.625rem;
}
```

### CSS Variables (Dark Mode)

```css
.dark {
  --background: oklch(0.12 0.01 260);
  --foreground: oklch(0.95 0.01 260);
  --primary: oklch(0.6 0.12 140);
  --accent: oklch(0.6 0.12 140);
  /* ... */
}
```

### Color Palette

| Variable | Light Mode | Dark Mode | Penggunaan |
|----------|------------|-----------|------------|
| `--primary` | Hijau gelap | Hijau terang | Buttons, links, accents |
| `--background` | Putih keabu | Hitam keabu | Page background |
| `--foreground` | Hitam | Putih | Text utama |
| `--muted` | Abu terang | Abu gelap | Secondary text |
| `--border` | Abu sangat terang | Abu gelap | Borders |

### Font Stack

```css
--font-sans: 'Geist', 'Geist Fallback';
--font-mono: 'Geist Mono', 'Geist Mono Fallback';
```

---

## ⚙️ Konfigurasi

### 1. next.config.mjs

```javascript
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,  // Skip TS errors saat build
  },
  images: {
    unoptimized: true,        // Disable image optimization
  },
}
```

### 2. tsconfig.json

**Highlights:**
- Target: ES6
- Module: ESNext dengan bundler resolution
- Strict mode: enabled
- Path alias: `@/*` → `./*`

### 3. components.json (shadcn/ui)

```json
{
  "style": "new-york",
  "rsc": true,              // React Server Components
  "tsx": true,
  "tailwind": {
    "css": "app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "iconLibrary": "lucide"
}
```

### 4. postcss.config.mjs

```javascript
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

---

## 🚀 Cara Menjalankan

### Prerequisites
- Node.js 18+ atau 20+
- pnpm (recommended) atau npm

### Installation

```bash
# Clone repository
cd d:\FORESTPRO\web

# Install dependencies
pnpm install
# atau
npm install
```

### Development

```bash
# Jalankan development server
pnpm dev
# atau
npm run dev

# Buka http://localhost:3000
```

### Build

```bash
# Build untuk production
pnpm build
# atau
npm run build

# Jalankan production server
pnpm start
# atau
npm start
```

### Linting

```bash
pnpm lint
# atau
npm run lint
```

---

## 🌐 Deployment

### Vercel (Recommended)

Project ini sudah dikonfigurasi untuk Vercel:
- Vercel Analytics sudah terintegrasi
- Images menggunakan Vercel Blob Storage

**Steps:**
1. Push ke GitHub
2. Connect repository ke Vercel
3. Deploy otomatis

### Environment Variables

Tidak ada environment variables yang diperlukan untuk basic deployment.

---

## 📝 Catatan untuk Pengembang Selanjutnya

### Yang Perlu Diperhatikan:

1. **TypeScript Errors Diabaikan**
   - `ignoreBuildErrors: true` di `next.config.mjs`
   - Sebaiknya fix TypeScript errors sebelum production

2. **External Images**
   - Beberapa gambar menggunakan Vercel Blob Storage
   - URL hardcoded di komponen

3. **Contact Form**
   - Belum ada backend integration
   - Hanya simulasi dengan setTimeout

4. **Three.js Performance**
   - 50 pohon dan 500 partikel
   - Mungkin perlu optimasi untuk device low-end

### Rekomendasi Improvement:

1. **Backend Integration**
   - Implementasi API untuk contact form
   - Database untuk menyimpan leads

2. **SEO**
   - Tambahkan meta tags lebih lengkap
   - Implementasi sitemap.xml

3. **Accessibility**
   - Tambahkan ARIA labels
   - Keyboard navigation

4. **Performance**
   - Lazy load Three.js scene
   - Optimize images dengan next/image

5. **Testing**
   - Unit tests untuk hooks
   - E2E tests dengan Playwright

---

## 📞 Kontak

**ForestPro**
- 📍 Jakarta, Indonesia
- 📧 hello@forestpro.id
- 📞 +62 (XXX) XXX-XXXX

---

*Dokumentasi ini dibuat pada: 28 Maret 2026*
*Versi: 0.1.0*
