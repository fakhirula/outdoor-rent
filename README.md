# 🏕️ CampHub Frontend

Modern React + TypeScript frontend for CampHub - Platform sewa perlengkapan outdoor terpercaya.

## 🚀 Tech Stack

- **Runtime**: Bun v1.3+
- **Framework**: React 19 + TypeScript
- **Routing**: React Router v6
- **Styling**: TailwindCSS 3.4 + DaisyUI 4.12
- **State**: React Context API (Auth)
- **API**: Fetch API with custom ApiClient
- **Build**: Bun bundler

## 📁 Project Structure

```
src/
├── api/                    # API client & services
│   ├── client.ts          # ApiClient class dengan 60+ methods
│   └── index.ts           # Barrel exports
├── assets/                # Static assets
│   ├── images/           # Logos, SVGs
│   ├── icons/            # Icon files
│   └── styles/           # CSS files
├── components/            # Reusable components
│   ├── Admin/            # Admin components
│   ├── Charts/           # Chart components
│   ├── Common/           # Common UI
│   ├── Sections/         # Landing sections
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Table.tsx
│   └── index.ts
├── hooks/                 # Custom React hooks
│   ├── useAuth.tsx       # Authentication hook
│   ├── env.ts            # Environment helper
│   └── index.ts
├── layouts/               # Page layouts
│   ├── MainLayout.tsx    # Public pages layout
│   ├── AdminLayout.tsx   # Admin dashboard layout
│   └── index.ts
├── lib/                   # Utilities & constants
│   ├── utils/            # Helper functions
│   ├── constants/        # App constants
│   ├── types/            # TypeScript types
│   └── index.ts
├── pages/                 # Route pages
│   ├── Admin/            # Admin pages (11 pages)
│   ├── Auth/             # Authentication
│   ├── Rentals/          # Rental management
│   ├── Home.tsx
│   ├── Landing.tsx
│   └── ...
├── routes/                # Route configuration
│   └── index.tsx         # Centralized routing
├── App.tsx                # Root component
├── main.tsx               # App entry point
└── index.html             # HTML shell
```

## 🔧 Environment Variables

Create `.env` file:

```bash
# Local Development
BUN_LOCAL_API_BASE_URL=http://localhost:8301/api/v1

# Production API
BUN_PUBLIC_API_BASE_URL=https://apistudio-akmalbc.karyakreasi.id/api/v1
```

## 📦 Installation

```bash
# Install dependencies
bun install

# Development dengan hot reload
bun run dev

# Build untuk production
bun run build

# Serve production build
bun run start
```

## 🛠️ Available Scripts

```bash
# Development
bun run dev              # Start dev server (http://localhost:3000)
bun run tw:watch         # Watch Tailwind CSS changes

# Build
bun run tw:build         # Build Tailwind CSS (minified)
bun run build            # Build production bundle → dist/

# Production
bun run start            # Serve production build
```

## 🗺️ Routes

### Public Routes
- `/` - Landing page
- `/produk` - Product catalog
- `/rental` - Rental info
- `/laundry` - Laundry service
- `/store` - Store locator
- `/articles` - Blog articles
- `/contact` - Contact page
- `/catalog` - Product catalog
- `/login` - Login page
- `/rentals` - My rentals list
- `/rentals/:uuid` - Rental detail

### Admin Routes (Protected)
- `/dashboard` - Admin dashboard
- `/dashboard/items` - Items management
- `/dashboard/categories` - Categories
- `/dashboard/brands` - Brands
- `/dashboard/rentals` - Rentals
- `/dashboard/payments` - Payments
- `/dashboard/reservations` - Reservations
- `/dashboard/bundles` - Product bundles
- `/dashboard/bank-accounts` - Bank accounts
- `/dashboard/inventory-movements` - Inventory
- `/dashboard/coupons` - Discount coupons

## 🔐 Authentication

Authentication menggunakan Laravel Sanctum JWT:

```typescript
// Login
const { login, token, user } = useAuth();
await login(email, password);

// Logout
const { logout } = useAuth();
logout();

// Check auth status
const { token, user } = useAuth();
if (token) {
  // User is authenticated
}
```

## 📡 API Client

```typescript
import { useAuth } from './hooks';

function MyComponent() {
  const { client } = useAuth();
  
  // Fetch data
  const items = await client.getItems();
  const rentals = await client.getRentals();
  
  // Create
  await client.createRental(payload);
  
  // Update
  await client.updateRental(uuid, payload);
  
  // Delete
  await client.deleteRental(uuid);
}
```

## 🎨 Styling

Menggunakan TailwindCSS + DaisyUI:

```tsx
// DaisyUI components
<button className="btn btn-primary">Click Me</button>
<input className="input input-bordered" />
<div className="card">...</div>

// Tailwind utilities
<div className="flex items-center gap-4">...</div>
```

Themes available: `white`, `dark`, `cupcake`

## 🚢 Deployment

### Vercel

1. Push ke GitHub
2. Import project di Vercel
3. Set environment variable:
   - `BUN_PUBLIC_API_BASE_URL` = `https://your-api.com/api/v1`
4. Deploy settings (auto-detected dari `vercel.json`):
   - Build: `bun run build`
   - Output: `dist`
   - Install: `bun install`

### Manual Build

```bash
# Build
bun run build

# Output di folder dist/
# Deploy dist/ ke hosting pilihan
```

## 📝 Features

✅ 11 Admin pages dengan full CRUD
✅ Protected routes dengan authentication
✅ Responsive design (mobile-first)
✅ Real-time form validation
✅ API error handling
✅ Loading states & skeletons
✅ Toast notifications
✅ Dark mode support
✅ SEO optimized
✅ Type-safe dengan TypeScript

## 🔗 API Endpoints

Terintegrasi dengan 60+ backend endpoints:
- Authentication (login, logout, me)
- Items (CRUD, search, filter)
- Categories, Brands, Bundles
- Rentals (create, update, status)
- Payments (create, upload proof)
- Reservations, Coupons
- Inventory movements
- Bank accounts
- Users management

## 📄 License

MIT License - See LICENSE file for details

## 👥 Authors

- **CampHub Team** - [GitHub](https://github.com/fakhirula/camphub)

---

Made with ❤️ using Bun + React + TailwindCSS
