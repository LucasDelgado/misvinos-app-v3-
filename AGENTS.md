# OpenCode Agent Guidelines for misvinos-app (Vinofy)

## App Overview
PWA en Next.js 15 llamada **Vinofy** — gestión de colección personal de vinos con autenticación, CRUD, multimedia y exportación.

---

## Repository Structure
```
/
├── app/                          # Next.js 15 App Router
│   ├── layout.tsx                # Root layout (ThemeProvider, AuthProvider, AppProvider, Header, Footer, Toaster)
│   ├── page.tsx                  # Login page (ruta pública)
│   ├── loading.tsx               # Loading global
│   ├── globals.css               # Tailwind + CSS variables + View Transitions
│   ├── manifest.ts               # PWA manifest dinámico
│   ├── privacidad/page.tsx       # Política de privacidad
│   ├── tyc/page.tsx              # Términos y condiciones
│   └── dashboard/
│       ├── page.tsx              # Dashboard principal (estadísticas, tabs, búsqueda, contenido)
│       ├── loading.tsx           # Skeleton loading del dashboard
│       ├── add-wine/page.tsx     # Formulario de creación de vinos
│       └── wine/[id]/
│           ├── page.tsx          # Detalle del vino (ver/editar/eliminar)
│           ├── editModal.tsx     # Modal de edición
│           └── loading.tsx       # Skeleton loading del detalle
├── components/
│   ├── ui/                       # shadcn/ui components + custom variants (purple btn, rock badge, success/warning/info/purple toasts)
│   ├── login-form.tsx            # Login con OAuth (Google, Twitter)
│   ├── theme-provider.tsx        # next-themes wrapper
│   ├── theme-toggle.tsx          # Dark/light mode toggle
│   ├── pwa-install-prompt.tsx    # PWA install (Android beforeinstallprompt / iOS instructions)
│   ├── pwa-update-prompt.tsx     # Service worker update detection
│   ├── header/
│   │   ├── index.tsx             # Navbar fija con logo, avatar, menú desplegable (config, export, logout)
│   │   └── configModal.tsx       # Preferencias: stats default, tipo vino default, vista grid/list
│   ├── footer/index.tsx          # Footer con links a TYC, privacidad, crédito
│   ├── boxCollection/index.tsx   # Tarjetas de estadísticas (total, tintos, blancos, promedio, top 3, peores)
│   ├── wineTab/
│   │   ├── index.tsx             # Tabs de navegación por categoría de vino
│   │   ├── categoryEditModal.tsx # Modal crear/editar categorías (nombre, color, icono)
│   │   └── categoryDeleteModal.tsx # Confirmación eliminar categoría
│   ├── searchRow/index.tsx       # Buscador + toggle grid/list + botón agregar (desktop)
│   ├── wineContent/
│   │   ├── index.tsx             # Renderiza vinos filtrados en grid o list agrupados por categoría
│   │   ├── wineCard.tsx          # Card para vista grid
│   │   └── wineTableRow.tsx      # Fila para vista tabla
│   └── audioBox/index.tsx        # Grabador de audio (max 4 min, play, delete)
├── context/
│   ├── AuthContext.tsx           # Auth con Supabase SSR, route protection (públicas: /, /tyc, /privacidad)
│   └── AppContext.tsx            # Estado global: preferencias (localStorage), vinos, búsqueda, categorías
├── hook/
│   ├── useWineHandleCUD.tsx      # Lógica de cámara, upload de imagen, submit crear/actualizar vino
│   └── useWineHandlesFunc.tsx    # Handlers de rating, agregar/quitar cepas, cepa personalizada
├── lib/
│   ├── excel-export.ts           # Exporta vinos a XLSX con columnas formateadas
│   ├── svg.tsx                   # SVG del logo (copa de vino rotada)
│   └── utils.ts                  # cn() (clsx+twMerge), slugify() (URL-friendly)
├── repository/
│   └── sql.ts                    # Capa de acceso a Supabase (auth, wines CRUD, storage uploads, signed URLs)
├── types/
│   └── wine.ts                   # WineEntity, CreateWineRequest, Wine, WINE_TYPES constante, toDomain/toEntity
├── public/                       # Favicons, PWA icons, service worker (sw.js), logo, profile-default
├── package.json
├── next.config.mjs / next.config.ts
├── tailwind.config.js
├── tsconfig.json
├── postcss.config.mjs
├── eslint.config.mjs
└── components.json               # shadcn/ui config
```

---

## Essential Commands
- `npm run dev` — Start dev server with Turbopack
- `npm run build` — Build for production
- `npm run start` — Start production server
- `npm run lint` — Run ESLint

---

## Development Workflow
1. Run `npm run dev` to start development
2. Edit files in `/app` for page changes
3. Add shared components to `/components`
4. Place reusable logic in `/hook` or `/lib`
5. Run `npm run lint` before committing

---

## Key Technologies

### Frontend
- **Next.js 15.2.4** — App Router, Turbopack
- **TypeScript** — strict mode
- **TailwindCSS 3.4** — with shadcn/ui components (New York style)
- **Framer Motion** — Animaciones en menú dropdown, collapsible stats, wine groups, delete modal
- **Lucide React** — Iconos
- **next-themes** — Dark/light mode
- **@vercel/analytics** — Analytics

### Backend / Data
- **Supabase** — Auth (SSR browser client), Database (Postgres, table `wines`), Storage (bucket `mis.vinos.bucket`)
  - Auth: OAuth (Google, Twitter), Magic Link (email OTP)
  - Storage: Imágenes y audios subidos con path `{userId}/{random}_{timestamp}.{ext}` (audios en `{userId}/audios/...`), signed URLs con 1 hora de expiración
  - Wines table columns: id, user_id, name, grapes (text[]), type, rating, description, image, region, vintage, price, winery, audio, date_added

### PWA
- **Manifest** dinámico via `manifest.ts`
- **Service Worker** en `/public/sw.js` con caché de rutas principales y SKIP_WAITING
- **Install prompt** (Android beforeinstallprompt + iOS con instrucciones)
- **Update prompt** (detección de SW update con postMessage)

---

## Architecture & Patterns

### Data Flow
```
Supabase (DB + Storage)
  → repository/sql.ts (functions CRUD, upload, signed URLs)
    → context/AppContext.tsx (refreshWines, estado global)
      → components (consumen vía useApp())
```

### Wine Entity System (types/wine.ts)
- `WineEntity` — Raw DB shape (image/audio son strings)
- `CreateWineRequest` — Form shape (image/audio son objetos con file/preview)
- `Wine` — Domain shape (image/audio son objetos con url/signedUrl)
- `toDomain(wineEntity)` — Convierte entity → domain
- `toEntity(wineRequest)` — Convierte request → create entity
- `WINE_TYPES` — Constante con 5 tipos: tinto, blanco, rosado, espumoso, dulce (cada uno con id, name, displayName, color, icon, grapes[])
- `AVAILABLE_GRAPES` — Flat array de todas las cepas disponibles

### Image Upload Limit
- **Código**: `hook/useWineHandleCUD.tsx:124` — límite de **2MB** (2 * 1024 * 1024)
- **UI**: `app/dashboard/add-wine/page.tsx:168` dice "MAX. 10MB" — hay una **discrepancia** entre el texto en UI y la validación real

### Custom Hooks Pattern
- `useWineHandleCUD(wine, setWine, mode)` — Lógica compartida de creación y actualización (cámara, upload de imagen, submit)
- `useWineHandlesFunc(wine, setWine)` — Handlers de rating, cepas (comunes a create y edit)

### Context Providers (anidados en layout.tsx)
1. `AuthProvider` — Session, route protection, signOut
2. `AppProvider` — Wines, search, preferences, categories
3. `ThemeProvider` — next-themes (class strategy, system default)

### Route Protection (AuthContext.tsx)
- Rutas públicas: `/`, `/tyc`, `/privacidad`
- Usuario autenticado en `/` → redirect a `/dashboard`
- Usuario no autenticado en ruta privada → redirect a `/`

### User Preferences (localStorage)
Persistidas en `localStorage.setItem("userPreferences")`:
- `statsOpen: boolean` — Estadísticas expandidas por defecto
- `wineType: string` — Tipo de vino activo (tinto, blanco, rosado, espumoso, dulce, todos)
- `viewMode: "grid" | "list"` — Vista por defecto

### Excel Export (lib/excel-export.ts)
Usa librería `xlsx` para exportar vinos con columnas en español. Nombres de archivo: `mis-vinos-{YYYY-MM-DD}.xlsx`.

### View Transitions (globals.css)
Implementa Cross-document View Transitions con animaciones slide-from-right / fade para navegación SPA-like.

---

## Code Conventions
- Use `@/*` path alias for imports (e.g., `@/components/Button`)
- Named exports for utilities (`/lib`), custom hooks (`/hook` with `use` prefix), components
- `"use client"` directive at top of client components
- Follow Next.js App Router conventions for layouts and pages
- shadcn/ui components use `cn()` utility from `@/lib/utils`
- All text in Spanish (UI labels, toasts, placeholders)

---

## Testing & Verification
No test framework configured. Verify changes by:
1. Visual inspection in dev server
2. Running linter: `npm run lint`
3. Checking build succeeds: `npm run build`
