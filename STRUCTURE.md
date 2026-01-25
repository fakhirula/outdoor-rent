# Frontend Structure Documentation

## Folder Organization

```
src/
├── main.tsx              # Entry point
├── App.tsx              # Root component
├── assets/              # Static files
│   ├── images/         # Images, logos, icons
│   ├── styles/         # Global CSS & Tailwind
│   └── icons/          # SVG icons
├── api/                # API client & services
│   ├── client.ts      # ApiClient class
│   └── index.ts       # Exports
├── hooks/              # Custom React hooks
│   ├── useAuth.tsx    # Authentication hook
│   ├── env.ts         # Environment config
│   └── index.ts       # Exports
├── lib/               # Utilities & constants
│   ├── utils/        # Helper functions
│   ├── constants/    # App constants
│   ├── types/        # TypeScript types
│   └── index.ts      # Exports
├── layouts/          # Page layouts
│   ├── MainLayout.tsx       # Main layout (with header/footer)
│   ├── AdminLayout.tsx      # Admin layout (sidebar)
│   └── index.ts             # Exports
├── routes/           # Route configuration
│   └── index.tsx     # Public & admin routes
├── pages/            # Page components
│   ├── Landing.tsx
│   ├── Home.tsx
│   ├── Admin/       # Admin pages
│   │   ├── Dashboard.tsx
│   │   ├── ItemsPage.tsx
│   │   ├── BrandPage.tsx
│   │   └── ...
│   ├── Auth/        # Auth pages
│   │   └── Login.tsx
│   ├── Rentals/     # Rental pages
│   │   ├── List.tsx
│   │   └── Detail.tsx
│   └── ...
└── components/      # Reusable components
    ├── Header.tsx
    ├── Footer.tsx
    ├── Table.tsx
    ├── StatsCard.tsx
    ├── Charts/
    ├── Admin/
    ├── Common/
    ├── Sections/
    └── index.ts
```

## Key Files

### Entry Points
- **main.tsx** - React app entry point (replaces index.ts)
- **App.tsx** - Root component with routing

### Configuration
- **lib/constants/index.ts** - App constants & routes
- **hooks/env.ts** - Environment variables
- **api/client.ts** - API client

### Utilities
- **lib/utils/index.ts** - Helper functions
- **lib/types/index.ts** - TypeScript types

## Imports Best Practices

### API Client
```typescript
import { ApiClient, loadToken } from '@/api';
import { getApiBaseUrl } from '@/hooks';
```

### Hooks
```typescript
import { useAuth } from '@/hooks';
```

### Utilities
```typescript
import { formatCurrency, classNames } from '@/lib';
```

### Constants
```typescript
import { ROUTES, RENTAL_STATUS } from '@/lib';
```

### Layouts
```typescript
import { MainLayout, AdminLayout } from '@/layouts';
```

## Import Aliases (Future)

To simplify imports, add this to tsconfig.json:
```json
{
  "compilerOptions": {
    "baseUrl": "./src",
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

Then imports become:
```typescript
import { ApiClient } from '@/api';
import { ROUTES } from '@/lib';
```

## No Longer Used

The following files are deprecated and should not be used:
- ❌ APITester.tsx - Use /debug route instead
- ❌ frontend.tsx - Use main.tsx instead
- ❌ index.ts (old) - Use main.tsx instead
- ❌ lib/ (old folder) - Moved to hooks/
