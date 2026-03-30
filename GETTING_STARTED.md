# 🚀 ForestPro - Panduan Memulai dari Nol

Dokumentasi ini menjelaskan langkah-langkah untuk membuat project ForestPro dari awal hingga menjadi seperti saat ini.

---

## 📋 Daftar Isi

1. [Persiapan Environment](#1-persiapan-environment)
2. [Inisialisasi Project Next.js](#2-inisialisasi-project-nextjs)
3. [Setup Tailwind CSS v4](#3-setup-tailwind-css-v4)
4. [Setup shadcn/ui](#4-setup-shadcnui)
5. [Konfigurasi Theme & Styling](#5-konfigurasi-theme--styling)
6. [Membuat Struktur Folder](#6-membuat-struktur-folder)
7. [Setup Three.js](#7-setup-threejs)
8. [Membuat Komponen](#8-membuat-komponen)
9. [Integrasi Vercel Analytics](#9-integrasi-vercel-analytics)
10. [Testing & Deployment](#10-testing--deployment)

---

## 1. Persiapan Environment

### Prerequisites

Pastikan sudah terinstall:

```bash
# Cek Node.js (minimal v18)
node --version

# Cek pnpm (recommended) atau npm
pnpm --version
# atau
npm --version
```

### Install Node.js

Download dari [nodejs.org](https://nodejs.org/) atau gunakan nvm:

```bash
# Windows (dengan nvm-windows)
nvm install 20
nvm use 20

# macOS/Linux
nvm install 20
nvm use 20
```

### Install pnpm (Recommended)

```bash
npm install -g pnpm
```

---

## 2. Inisialisasi Project Next.js

### Buat Project Baru

```bash
# Buat folder project
mkdir FORESTPRO
cd FORESTPRO

# Inisialisasi Next.js dengan create-next-app
pnpm create next-app@latest web

# Pilih opsi berikut:
# ✔ Would you like to use TypeScript? Yes
# ✔ Would you like to use ESLint? Yes
# ✔ Would you like to use Tailwind CSS? Yes
# ✔ Would you like your code inside a `src/` directory? No
# ✔ Would you like to use App Router? Yes
# ✔ Would you like to use Turbopack for `next dev`? No
# ✔ Would you like to customize the import alias? Yes (@/*)
```

### Masuk ke Folder Web

```bash
cd web
```

### Struktur Awal

```
web/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## 3. Setup Tailwind CSS v4

### Update Dependencies

```bash
# Install Tailwind CSS v4
pnpm add tailwindcss@^4.2.0 @tailwindcss/postcss@^4.2.0

# Install tw-animate-css untuk animasi
pnpm add tw-animate-css
```

### Update postcss.config.mjs

```javascript
// postcss.config.mjs
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

### Hapus tailwind.config.ts

Di Tailwind v4, konfigurasi dilakukan di CSS:

```bash
# Hapus file config lama (jika ada)
del tailwind.config.ts
```

### Update app/globals.css

```css
@import 'tailwindcss';
@import 'tw-animate-css';

@custom-variant dark (&:is(.dark *));

:root {
  --background: oklch(0.98 0.002 260);
  --foreground: oklch(0.15 0.02 260);
  --primary: oklch(0.35 0.08 140);
  --primary-foreground: oklch(0.98 0.002 260);
  --secondary: oklch(0.88 0.03 150);
  --secondary-foreground: oklch(0.15 0.02 260);
  --muted: oklch(0.92 0.01 260);
  --muted-foreground: oklch(0.55 0.02 260);
  --accent: oklch(0.45 0.12 140);
  --accent-foreground: oklch(0.98 0.002 260);
  --destructive: oklch(0.577 0.245 27.325);
  --destructive-foreground: oklch(0.577 0.245 27.325);
  --border: oklch(0.92 0.01 260);
  --input: oklch(0.95 0.01 260);
  --ring: oklch(0.35 0.08 140);
  --radius: 0.625rem;
  /* ... tambahkan variabel lainnya */
}

.dark {
  --background: oklch(0.12 0.01 260);
  --foreground: oklch(0.95 0.01 260);
  /* ... variabel dark mode */
}

@theme inline {
  --font-sans: 'Geist', 'Geist Fallback';
  --font-mono: 'Geist Mono', 'Geist Mono Fallback';
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  /* ... mapping variabel ke Tailwind */
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}
```

---

## 4. Setup shadcn/ui

### Inisialisasi shadcn/ui

```bash
pnpm dlx shadcn@latest init

# Pilih opsi:
# ✔ Which style would you like to use? new-york
# ✔ Which color would you like to use as the base color? neutral
# ✔ Would you like to use CSS variables for theming? yes
```

### File components.json Terbentuk

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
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

### Install Komponen yang Dibutuhkan

```bash
# Install komponen satu per satu
pnpm dlx shadcn@latest add button
pnpm dlx shadcn@latest add input
pnpm dlx shadcn@latest add card
pnpm dlx shadcn@latest add toast
pnpm dlx shadcn@latest add dialog
pnpm dlx shadcn@latest add form
# ... dan komponen lainnya

# Atau install semua sekaligus
pnpm dlx shadcn@latest add accordion alert alert-dialog aspect-ratio avatar badge breadcrumb button calendar card carousel chart checkbox collapsible command context-menu dialog drawer dropdown-menu form hover-card input input-otp label menubar navigation-menu pagination popover progress radio-group resizable scroll-area select separator sheet sidebar skeleton slider sonner switch table tabs textarea toast toggle toggle-group tooltip
```

### Install Dependencies Tambahan

```bash
# Form & Validation
pnpm add react-hook-form @hookform/resolvers zod

# Utilities
pnpm add clsx tailwind-merge class-variance-authority

# Date
pnpm add date-fns react-day-picker

# Carousel
pnpm add embla-carousel-react

# Charts
pnpm add recharts

# Command palette
pnpm add cmdk

# Drawer
pnpm add vaul

# Sonner (toast alternative)
pnpm add sonner
```

---

## 5. Konfigurasi Theme & Styling

### Buat lib/utils.ts

```typescript
// lib/utils.ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### Pilih Warna Tema (Forest Green)

Untuk project ForestPro, kita menggunakan warna hijau hutan:

```css
/* Primary color: Forest Green */
--primary: oklch(0.35 0.08 140);  /* Light mode */
--primary: oklch(0.6 0.12 140);   /* Dark mode */

/* Accent: Lighter green */
--accent: oklch(0.45 0.12 140);
```

### Setup Fonts (Geist)

Di `app/layout.tsx`:

```typescript
import { Geist, Geist_Mono } from 'next/font/google'

const geist = Geist({ subsets: ["latin"] });
const geistMono = Geist_Mono({ subsets: ["latin"] });
```

---

## 6. Membuat Struktur Folder

### Buat Folder-folder

```bash
# Buat folder struktur
mkdir components
mkdir components\ui  # sudah dibuat oleh shadcn
mkdir hooks
mkdir lib
mkdir styles
mkdir public
```

### Struktur Akhir

```
web/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/           # shadcn components
│   ├── header.tsx
│   ├── hero-3d-scene.tsx
│   ├── about-section.tsx
│   ├── data-widgets.tsx
│   ├── features-section.tsx
│   ├── contact-section.tsx
│   └── theme-provider.tsx
├── hooks/
│   ├── use-mobile.ts
│   └── use-toast.ts
├── lib/
│   ├── three-utils.ts
│   └── utils.ts
├── styles/
│   └── globals.css
└── public/
    └── (icons & images)
```

---

## 7. Setup Three.js

### Install Three.js

```bash
pnpm add three
pnpm add -D @types/three
```

### Buat lib/three-utils.ts

```typescript
// lib/three-utils.ts
import * as THREE from 'three';

export const createForestScene = (canvas: HTMLCanvasElement) => {
  // 1. Setup Scene
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf5f5f0);
  scene.fog = new THREE.Fog(0xf5f5f0, 100, 200);

  // 2. Setup Camera
  const camera = new THREE.PerspectiveCamera(
    75,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    1000
  );
  camera.position.set(0, 15, 30);

  // 3. Setup Renderer
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.shadowMap.enabled = true;

  // 4. Add Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
  directionalLight.position.set(100, 100, 50);
  directionalLight.castShadow = true;
  scene.add(directionalLight);

  // 5. Create Terrain
  const terrainGeometry = new THREE.PlaneGeometry(200, 200, 50, 50);
  // ... procedural height modification
  const terrainMaterial = new THREE.MeshStandardMaterial({
    color: 0x5a8c42,
    roughness: 0.7,
  });
  const terrain = new THREE.Mesh(terrainGeometry, terrainMaterial);
  terrain.rotation.x = -Math.PI / 2;
  scene.add(terrain);

  // 6. Create Trees
  const trees = [];
  for (let i = 0; i < 50; i++) {
    const tree = createTree(/* random position */);
    trees.push(tree);
    scene.add(tree);
  }

  // 7. Create Particles
  const particles = createParticles(500);
  scene.add(particles);

  // 8. Animation Loop
  const animate = () => {
    requestAnimationFrame(animate);
    // Update camera, particles, trees
    renderer.render(scene, camera);
  };
  animate();

  // 9. Return cleanup function
  return {
    cleanup: () => {
      // Dispose geometries, materials, etc.
    }
  };
};

function createTree(x: number, z: number) {
  const tree = new THREE.Group();
  
  // Trunk
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(1, 1.5, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0x6d4c41 })
  );
  tree.add(trunk);
  
  // Foliage
  const foliage = new THREE.Mesh(
    new THREE.ConeGeometry(6, 12, 8),
    new THREE.MeshStandardMaterial({ color: 0x558b2f })
  );
  foliage.position.y = 12;
  tree.add(foliage);
  
  tree.position.set(x, 0, z);
  return tree;
}
```

---

## 8. Membuat Komponen

### 8.1 Header (components/header.tsx)

```typescript
export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold text-primary">🌲</div>
            <div className="text-xl font-bold">ForestPro</div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features">Features</a>
            <a href="#impact">Impact</a>
            <a href="#contact">Contact</a>
          </nav>

          {/* CTA */}
          <button className="px-6 py-2 rounded-lg bg-primary text-primary-foreground">
            Sign In
          </button>
        </div>
      </div>
    </header>
  );
}
```

### 8.2 Hero 3D Scene (components/hero-3d-scene.tsx)

```typescript
'use client';

import { useEffect, useRef } from 'react';
import { createForestScene } from '@/lib/three-utils';

export function Hero3DScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const { cleanup } = createForestScene(canvasRef.current);
    return cleanup;
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
      
      {/* Content overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white">
          ForestPro
        </h1>
        <p className="text-xl text-white/90 max-w-2xl mx-auto">
          Advanced technology for responsible forest stewardship
        </p>
        <div className="flex gap-4 pt-4">
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg">
            Get Started
          </button>
          <button className="px-8 py-3 bg-white/20 text-white rounded-lg">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
```

### 8.3 About Section (components/about-section.tsx)

```typescript
'use client';

export function AboutSection() {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          About Us
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div className="space-y-6">
            <img src="..." alt="Team" className="rounded-2xl shadow-lg" />
            <img src="..." alt="Professional" className="rounded-2xl shadow-lg" />
          </div>
          
          {/* Content */}
          <div className="space-y-8">
            <p className="text-lg text-muted-foreground">
              ForestPro hadir sebagai mitra strategis...
            </p>
            
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-2xl font-bold">Misi Kami</h3>
              <p>...</p>
            </div>
            
            <div className="bg-primary/5 rounded-lg p-6">
              <h3 className="text-xl font-bold">Visi Kami</h3>
              <p>...</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

### 8.4 Data Widgets (components/data-widgets.tsx)

```typescript
'use client';

export function DataWidgets() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-center">
          Scope of Works
        </h2>
        
        <div className="space-y-8">
          <img src="..." alt="Indonesia Forest Map" className="rounded-lg" />
          <img src="..." alt="Services" className="rounded-lg" />
        </div>
      </div>
    </section>
  );
}
```

### 8.5 Features Section (components/features-section.tsx)

```typescript
'use client';

export function FeaturesSection() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">Corporate Values</h2>
        <p className="text-lg text-muted-foreground mb-16">
          Our commitment to transparency, integrity, and sustainable innovation
        </p>
        
        <img src="..." alt="Corporate Values" className="rounded-lg shadow-lg" />
      </div>
    </section>
  );
}
```

### 8.6 Contact Section (components/contact-section.tsx)

```typescript
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulasi submit
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setFormState({ name: '', email: '', company: '', message: '' });
    }, 500);
  };

  return (
    <section className="py-24 px-4 bg-primary/5">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-center">Get in Touch</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input name="name" placeholder="Your name" required />
            <Input name="email" type="email" placeholder="Email" required />
          </div>
          <Input name="company" placeholder="Organization" />
          <textarea name="message" placeholder="Message" rows={6} required />
          
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? 'Sending...' : 'Send Message'}
          </Button>
        </form>
        
        {/* Contact Info */}
        <div className="mt-8 grid grid-cols-3 gap-6 text-center">
          <div>📍 Jakarta, Indonesia</div>
          <div>📧 hello@forestpro.id</div>
          <div>📞 +62 (XXX) XXX-XXXX</div>
        </div>
      </div>
    </section>
  );
}
```

### 8.7 Hooks (hooks/use-mobile.ts)

```typescript
import * as React from 'react'

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener('change', onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  return !!isMobile
}
```

---

## 9. Integrasi Vercel Analytics

### Install Package

```bash
pnpm add @vercel/analytics
```

### Update app/layout.tsx

```typescript
import { Analytics } from '@vercel/analytics/next'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

---

## 10. Testing & Deployment

### Jalankan Development Server

```bash
pnpm dev
```

Buka http://localhost:3000

### Build untuk Production

```bash
pnpm build
```

### Konfigurasi next.config.mjs

```javascript
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,  // Sementara, sebaiknya fix errors
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
```

### Deploy ke Vercel

1. Push ke GitHub repository
2. Connect repository ke Vercel
3. Deploy otomatis

```bash
# Atau deploy manual dengan Vercel CLI
pnpm add -g vercel
vercel
```

---

## 📝 Checklist Progress

- [x] Setup Next.js 16 dengan App Router
- [x] Setup Tailwind CSS v4
- [x] Setup shadcn/ui dengan style new-york
- [x] Konfigurasi tema warna hijau hutan
- [x] Setup Three.js untuk 3D scene
- [x] Buat Header component
- [x] Buat Hero 3D Scene dengan animasi hutan
- [x] Buat About Section (Bahasa Indonesia)
- [x] Buat Data Widgets / Scope of Works
- [x] Buat Features / Corporate Values
- [x] Buat Contact Form
- [x] Integrasi Vercel Analytics
- [x] Setup favicon (light/dark mode)
- [x] Responsive design
- [x] Deploy ke Vercel

---

## 🔧 Troubleshooting

### Error: Module not found

```bash
# Reinstall dependencies
rm -rf node_modules
rm pnpm-lock.yaml
pnpm install
```

### Three.js tidak render

- Pastikan canvas ref sudah terpasang
- Cek console untuk error WebGL
- Pastikan `'use client'` ada di komponen

### Tailwind classes tidak bekerja

- Cek import di globals.css
- Pastikan postcss.config.mjs benar
- Restart dev server

### shadcn/ui component error

```bash
# Reinstall component
pnpm dlx shadcn@latest add [component-name] --overwrite
```

---

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Three.js Documentation](https://threejs.org/docs)
- [Radix UI](https://www.radix-ui.com)
- [Lucide Icons](https://lucide.dev)

---

*Panduan ini dibuat pada: 28 Maret 2026*
*Untuk project ForestPro v0.1.0*
