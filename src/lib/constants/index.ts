// Application constants

export const API_BASE_URL = process.env.BUN_PUBLIC_API_BASE_URL || 'http://localhost:8301/api/v1';

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const;

export const RENTAL_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  ONGOING: 'ongoing',
  RETURNED: 'returned',
  LATE: 'late',
  CANCELLED: 'cancelled',
} as const;

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  FAILED: 'failed',
} as const;

export const ITEM_STATUS = {
  AVAILABLE: 'available',
  UNAVAILABLE: 'unavailable',
  MAINTENANCE: 'maintenance',
} as const;

export const RESERVATION_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
  EXPIRED: 'expired',
} as const;

export const COUPON_TYPE = {
  PERCENTAGE: 'percentage',
  FIXED: 'fixed',
} as const;

export const INVENTORY_MOVEMENT_TYPE = {
  IN: 'in',
  OUT: 'out',
  ADJUSTMENT: 'adjustment',
} as const;

export const ROUTES = {
  PUBLIC: {
    HOME: '/',
    PRODUK: '/produk',
    RENTAL: '/rental',
    LAUNDRY: '/laundry',
    STORE: '/store',
    ARTICLES: '/articles',
    CONTACT: '/contact',
    LOGIN: '/login',
    RENTALS: '/rentals',
  },
  ADMIN: {
    DASHBOARD: '/dashboard',
    ITEMS: '/dashboard/items',
    CATEGORIES: '/dashboard/categories',
    BRANDS: '/dashboard/brands',
    RENTALS: '/dashboard/rentals',
    PAYMENTS: '/dashboard/payments',
    RESERVATIONS: '/dashboard/reservations',
    BUNDLES: '/dashboard/bundles',
    BANK_ACCOUNTS: '/dashboard/bank-accounts',
    COUPONS: '/dashboard/coupons',
    INVENTORY_MOVEMENTS: '/dashboard/inventory-movements',
  },
} as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
} as const;

export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 6,
  MAX_NAME_LENGTH: 255,
  MAX_DESCRIPTION_LENGTH: 1000,
} as const;
