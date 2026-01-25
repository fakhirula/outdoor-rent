export interface Category {
  id: number;
  uuid?: string;
  name: string;
  description?: string;
}

export interface Brand {
  id: number;
  uuid: string;
  name: string;
  description?: string;
  logo?: string;
  website?: string;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface BankAccount {
  id: number;
  uuid: string;
  account_name: string;
  bank_name: string;
  account_number: string;
  is_active: boolean;
}

export interface User {
  id: number;
  uuid: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  role?: string;
}

export interface InventoryMovement {
  id: number;
  uuid: string;
  item_id: number;
  type: 'in' | 'out' | 'adjustment';
  quantity: number;
  notes?: string;
  created_at: string;
  item?: Item;
}

export interface Reservation {
  id: number;
  uuid: string;
  item_id: number;
  rental_id?: number;
  user_id: number;
  start_date: string;
  end_date: string;
  quantity: number;
  status: string;
  notes?: string;
  item?: Item;
  rental?: Rental;
  user?: User;
}

export interface Item {
  id: number;
  uuid: string;
  name: string;
  description?: string;
  status: string;
  rental_price_per_day: number;
  quantity_total: number;
  quantity_available: number;
  category?: Category;
  brand?: Brand;
}

export interface RentalItem {
  id: number;
  item_id: number;
  quantity: number;
  price_per_day: number;
  total_price: number;
  item?: Item;
}

export interface Coupon {
  id: number;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  description?: string;
  applicable_to?: string;
  applicable_id?: number;
  start_date: string;
  end_date: string;
  minimum_rental_days?: number;
  max_usage?: number;
  current_usage?: number;
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}

export interface RentalCoupon {
  id: number;
  coupon_id: number;
  discount_value: number;
  coupon?: Coupon;
}

export interface Bundle {
  id: number;
  uuid: string;
  name: string;
  description?: string;
  price_per_day: number;
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
  items?: BundleItem[];
}

export interface BundleItem {
  id: number;
  bundle_id: number;
  item_id: number;
  quantity: number;
  item?: Item;
}

export interface Rental {
  id: number;
  uuid: string;
  rental_code: string;
  user_id: number;
  rental_date: string;
  return_due_date: string;
  return_actual_date?: string;
  total_price: number;
  discount_total: number;
  grand_total: number;
  status: string;
  payment_status: string;
  deposit_status: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
  rentalItems?: RentalItem[];
  rentalCoupons?: RentalCoupon[];
}

export interface Payment {
  id: number;
  uuid: string;
  rental_id: number;
  bank_account_id?: number | null;
  method: string;
  amount_paid: number;
  payment_reference?: string | null;
  proof_of_payment?: string | null;
  status: string;
  paid_at?: string;
  created_at?: string;
  updated_at?: string;
  bank_account?: BankAccount | null;
}

export type LoginResponse = {
  success: boolean;
  message: string;
  token: string;
  user: { id: number; uuid?: string; name: string; email: string; role?: string };
};

export class ApiClient {
  private baseUrl: string;
  private token: string | null;

  constructor(baseUrl: string, token?: string | null) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
    this.token = token ?? null;
  }

  setBaseUrl(url: string) {
    this.baseUrl = url.replace(/\/$/, '');
  }

  setToken(token: string | null) {
    this.token = token;
  }

  private headers(extra: HeadersInit = {}): HeadersInit {
    const h: Record<string, string> = {
      'Accept': 'application/json',
      ...Object.fromEntries(Object.entries(extra)),
    };
    if (this.token) {
      h['Authorization'] = `Bearer ${this.token}`;
    }
    return h;
  }

  async login(email: string, password: string): Promise<LoginResponse> {
    const res = await fetch(`${this.baseUrl}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error(`Login failed: ${res.status}`);
    const data = await res.json();
    this.token = data.token;
    return data;
  }

  async me() {
    const res = await fetch(`${this.baseUrl}/me`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Me failed: ${res.status}`);
    return res.json();
  }

  async getItemByUuid(uuid: string): Promise<{ success: boolean; data: Item }>{
    const res = await fetch(`${this.baseUrl}/items/uuid/${uuid}`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch item failed: ${res.status}`);
    return res.json();
  }

  async getItems(): Promise<{ success: boolean; data: Item[] }>{
    const res = await fetch(`${this.baseUrl}/items`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch items failed: ${res.status}`);
    return res.json();
  }

  async getCategories(): Promise<{ success: boolean; data: Category[] }>{
    const res = await fetch(`${this.baseUrl}/categories`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch categories failed: ${res.status}`);
    return res.json();
  }

  async createCategory(payload: { name: string; description?: string }): Promise<{ success: boolean; data: Category }>{
    const res = await fetch(`${this.baseUrl}/categories`, {
      method: 'POST',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Create category failed: ${res.status}`);
    return res.json();
  }

  async updateCategory(uuid: string, payload: { name?: string; description?: string }): Promise<{ success: boolean; data: Category }>{
    const res = await fetch(`${this.baseUrl}/categories/uuid/${uuid}`, {
      method: 'PUT',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Update category failed: ${res.status}`);
    return res.json();
  }

  async deleteCategory(uuid: string): Promise<{ success: boolean }>{
    const res = await fetch(`${this.baseUrl}/categories/uuid/${uuid}`, {
      method: 'DELETE',
      headers: this.headers(),
    });
    if (!res.ok) throw new Error(`Delete category failed: ${res.status}`);
    return res.json();
  }

  async getRentalByUuid(uuid: string): Promise<{ success: boolean; data: Rental }>{
    const res = await fetch(`${this.baseUrl}/rentals/uuid/${uuid}`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch rental failed: ${res.status}`);
    return res.json();
  }

  async createPayment(payload: {
    rental_uuid: string;
    bank_account_uuid?: string;
    method: string;
    amount_paid: number;
    payment_reference?: string;
    proof_of_payment?: File;
  }): Promise<{ success: boolean; data: Payment }>{
    const form = new FormData();
    form.set('rental_uuid', payload.rental_uuid);
    if (payload.bank_account_uuid) form.set('bank_account_uuid', payload.bank_account_uuid);
    form.set('method', payload.method);
    form.set('amount_paid', String(payload.amount_paid));
    if (payload.payment_reference) form.set('payment_reference', payload.payment_reference);
    if (payload.proof_of_payment) form.set('proof_of_payment', payload.proof_of_payment);

    const headers: HeadersInit = {
      'Accept': 'application/json',
    };
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const res = await fetch(`${this.baseUrl}/payments`, {
      method: 'POST',
      headers,
      body: form,
    });
    if (!res.ok) throw new Error(`Create payment failed: ${res.status}`);
    return res.json();
  }

  async createRental(payload: {
    rental_date: string;
    return_due_date: string;
    items: Array<{ item_uuid: string; quantity: number }>;
    coupon_code?: string;
    notes?: string;
  }): Promise<{ success: boolean; data: Rental }>{
    const res = await fetch(`${this.baseUrl}/rentals`, {
      method: 'POST',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Create rental failed: ${res.status}`);
    return res.json();
  }

  async getRentals(): Promise<{ success: boolean; data: Rental[] }>{
    const res = await fetch(`${this.baseUrl}/rentals`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch rentals failed: ${res.status}`);
    return res.json();
  }

  async getPayments(): Promise<{ success: boolean; data: Payment[] }>{
    const res = await fetch(`${this.baseUrl}/payments`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch payments failed: ${res.status}`);
    return res.json();
  }

  async getPaymentByUuid(uuid: string): Promise<{ success: boolean; data: Payment }>{
    const res = await fetch(`${this.baseUrl}/payments/uuid/${uuid}`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch payment failed: ${res.status}`);
    return res.json();
  }

  // CRUD for Items
  async createItem(payload: {
    name: string;
    description?: string;
    category_id?: number;
    rental_price_per_day: number;
    quantity_total: number;
    status: string;
  }): Promise<{ success: boolean; data: Item }>{
    const res = await fetch(`${this.baseUrl}/items`, {
      method: 'POST',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Create item failed: ${res.status}`);
    return res.json();
  }

  async updateItem(uuid: string, payload: {
    name?: string;
    description?: string;
    category_id?: number;
    rental_price_per_day?: number;
    quantity_total?: number;
    status?: string;
  }): Promise<{ success: boolean; data: Item }>{
    const res = await fetch(`${this.baseUrl}/items/uuid/${uuid}`, {
      method: 'PUT',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Update item failed: ${res.status}`);
    return res.json();
  }

  async deleteItem(uuid: string): Promise<{ success: boolean }>{
    const res = await fetch(`${this.baseUrl}/items/uuid/${uuid}`, {
      method: 'DELETE',
      headers: this.headers(),
    });
    if (!res.ok) throw new Error(`Delete item failed: ${res.status}`);
    return res.json();
  }

  // CRUD for Rentals
  async updateRental(uuid: string, payload: {
    status?: string;
    payment_status?: string;
    deposit_status?: string;
    notes?: string;
  }): Promise<{ success: boolean; data: Rental }>{
    const res = await fetch(`${this.baseUrl}/rentals/uuid/${uuid}`, {
      method: 'PUT',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Update rental failed: ${res.status}`);
    return res.json();
  }

  async deleteRental(uuid: string): Promise<{ success: boolean }>{
    const res = await fetch(`${this.baseUrl}/rentals/uuid/${uuid}`, {
      method: 'DELETE',
      headers: this.headers(),
    });
    if (!res.ok) throw new Error(`Delete rental failed: ${res.status}`);
    return res.json();
  }

  // CRUD for Payments
  async updatePayment(uuid: string, payload: {
    status?: string;
    payment_reference?: string;
  }): Promise<{ success: boolean; data: Payment }>{
    const res = await fetch(`${this.baseUrl}/payments/uuid/${uuid}`, {
      method: 'PUT',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Update payment failed: ${res.status}`);
    return res.json();
  }

  async deletePayment(uuid: string): Promise<{ success: boolean }>{
    const res = await fetch(`${this.baseUrl}/payments/uuid/${uuid}`, {
      method: 'DELETE',
      headers: this.headers(),
    });
    if (!res.ok) throw new Error(`Delete payment failed: ${res.status}`);
    return res.json();
  }

  // Bank Accounts
  async getBankAccounts(): Promise<{ success: boolean; data: BankAccount[] }>{
    const res = await fetch(`${this.baseUrl}/bank-accounts`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch bank accounts failed: ${res.status}`);
    return res.json();
  }

  async createBankAccount(payload: {
    account_name: string;
    bank_name: string;
    account_number: string;
    is_active: boolean;
  }): Promise<{ success: boolean; data: BankAccount }>{
    const res = await fetch(`${this.baseUrl}/bank-accounts`, {
      method: 'POST',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Create bank account failed: ${res.status}`);
    return res.json();
  }

  async updateBankAccount(uuid: string, payload: Partial<BankAccount>): Promise<{ success: boolean; data: BankAccount }>{
    const res = await fetch(`${this.baseUrl}/bank-accounts/uuid/${uuid}`, {
      method: 'PUT',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Update bank account failed: ${res.status}`);
    return res.json();
  }

  async deleteBankAccount(uuid: string): Promise<{ success: boolean }>{
    const res = await fetch(`${this.baseUrl}/bank-accounts/uuid/${uuid}`, {
      method: 'DELETE',
      headers: this.headers(),
    });
    if (!res.ok) throw new Error(`Delete bank account failed: ${res.status}`);
    return res.json();
  }

  // Users
  async getUsers(): Promise<{ success: boolean; data: User[] }>{
    const res = await fetch(`${this.baseUrl}/users`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch users failed: ${res.status}`);
    return res.json();
  }

  async getUserByUuid(uuid: string): Promise<{ success: boolean; data: User }>{
    const res = await fetch(`${this.baseUrl}/users/uuid/${uuid}`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch user failed: ${res.status}`);
    return res.json();
  }

  // Inventory Movements
  async getInventoryMovements(): Promise<{ success: boolean; data: InventoryMovement[] }>{
    const res = await fetch(`${this.baseUrl}/inventory-movements`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch inventory movements failed: ${res.status}`);
    return res.json();
  }

  async createInventoryMovement(payload: {
    item_uuid: string;
    type: 'in' | 'out' | 'adjustment';
    quantity: number;
    notes?: string;
  }): Promise<{ success: boolean; data: InventoryMovement }>{
    const res = await fetch(`${this.baseUrl}/inventory-movements`, {
      method: 'POST',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Create inventory movement failed: ${res.status}`);
    return res.json();
  }

  // Reservations
  async getReservations(): Promise<{ success: boolean; data: Reservation[] }>{
    const res = await fetch(`${this.baseUrl}/reservations`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch reservations failed: ${res.status}`);
    return res.json();
  }

  async createReservation(payload: {
    item_uuid: string;
    start_date: string;
    end_date: string;
    quantity: number;
    notes?: string;
  }): Promise<{ success: boolean; data: Reservation }>{
    const res = await fetch(`${this.baseUrl}/reservations`, {
      method: 'POST',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Create reservation failed: ${res.status}`);
    return res.json();
  }

  async updateReservation(uuid: string, payload: {
    status?: string;
    notes?: string;
  }): Promise<{ success: boolean; data: Reservation }>{
    const res = await fetch(`${this.baseUrl}/reservations/uuid/${uuid}`, {
      method: 'PUT',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Update reservation failed: ${res.status}`);
    return res.json();
  }

  async deleteReservation(uuid: string): Promise<{ success: boolean }>{
    const res = await fetch(`${this.baseUrl}/reservations/uuid/${uuid}`, {
      method: 'DELETE',
      headers: this.headers(),
    });
    if (!res.ok) throw new Error(`Delete reservation failed: ${res.status}`);
    return res.json();
  }

  // Coupons
  async getCoupons(): Promise<{ success: boolean; data: Coupon[] }>{
    const res = await fetch(`${this.baseUrl}/coupons`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch coupons failed: ${res.status}`);
    return res.json();
  }

  async getCouponById(id: number): Promise<{ success: boolean; data: Coupon }>{
    const res = await fetch(`${this.baseUrl}/coupons/${id}`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch coupon failed: ${res.status}`);
    return res.json();
  }

  async createCoupon(payload: {
    code: string;
    type: 'percentage' | 'fixed';
    value: number;
    description?: string;
    applicable_to?: string;
    applicable_id?: number;
    start_date: string;
    end_date: string;
    minimum_rental_days?: number;
    max_usage?: number;
    status?: 'active' | 'inactive';
  }): Promise<{ success: boolean; data: Coupon }>{
    const res = await fetch(`${this.baseUrl}/coupons`, {
      method: 'POST',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Create coupon failed: ${res.status}`);
    return res.json();
  }

  async updateCoupon(id: number, payload: Partial<{
    code: string;
    type: 'percentage' | 'fixed';
    value: number;
    description: string;
    applicable_to: string;
    applicable_id: number;
    start_date: string;
    end_date: string;
    minimum_rental_days: number;
    max_usage: number;
    status: 'active' | 'inactive';
  }>): Promise<{ success: boolean; data: Coupon }>{
    const res = await fetch(`${this.baseUrl}/coupons/${id}`, {
      method: 'PUT',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Update coupon failed: ${res.status}`);
    return res.json();
  }

  async deleteCoupon(id: number): Promise<{ success: boolean }>{
    const res = await fetch(`${this.baseUrl}/coupons/${id}`, {
      method: 'DELETE',
      headers: this.headers(),
    });
    if (!res.ok) throw new Error(`Delete coupon failed: ${res.status}`);
    return res.json();
  }

  async checkCoupon(code: string): Promise<{ success: boolean; data?: Coupon; message?: string }>{
    const res = await fetch(`${this.baseUrl}/coupons/check`, {
      method: 'POST',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ code }),
    });
    return res.json();
  }

  // Brands
  async getBrands(): Promise<{ success: boolean; data: Brand[] }>{
    const res = await fetch(`${this.baseUrl}/brands`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch brands failed: ${res.status}`);
    return res.json();
  }

  async getBrandByUuid(uuid: string): Promise<{ success: boolean; data: Brand }>{ 
    const res = await fetch(`${this.baseUrl}/brands/uuid/${uuid}`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch brand failed: ${res.status}`);
    return res.json();
  }

  async createBrand(payload: {
    name: string;
    description?: string;
    logo?: string;
    website?: string;
    is_active?: boolean;
  }): Promise<{ success: boolean; data: Brand }>{
    const res = await fetch(`${this.baseUrl}/brands`, {
      method: 'POST',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Create brand failed: ${res.status}`);
    return res.json();
  }

  async updateBrand(uuid: string, payload: {
    name?: string;
    description?: string;
    logo?: string;
    website?: string;
    is_active?: boolean;
  }): Promise<{ success: boolean; data: Brand }>{
    const res = await fetch(`${this.baseUrl}/brands/uuid/${uuid}`, {
      method: 'PUT',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Update brand failed: ${res.status}`);
    return res.json();
  }

  async deleteBrand(uuid: string): Promise<{ success: boolean }>{
    const res = await fetch(`${this.baseUrl}/brands/uuid/${uuid}`, {
      method: 'DELETE',
      headers: this.headers(),
    });
    if (!res.ok) throw new Error(`Delete brand failed: ${res.status}`);
    return res.json();
  }

  // Bundles
  async getBundles(): Promise<{ success: boolean; data: Bundle[] }>{
    const res = await fetch(`${this.baseUrl}/bundles`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch bundles failed: ${res.status}`);
    return res.json();
  }

  async getBundleByUuid(uuid: string): Promise<{ success: boolean; data: Bundle }>{
    const res = await fetch(`${this.baseUrl}/bundles/${uuid}`, { headers: this.headers() });
    if (!res.ok) throw new Error(`Fetch bundle failed: ${res.status}`);
    return res.json();
  }

  async createBundle(payload: {
    name: string;
    description?: string;
    price_per_day: number;
    status?: 'active' | 'inactive';
  }): Promise<{ success: boolean; data: Bundle }>{
    const res = await fetch(`${this.baseUrl}/bundles`, {
      method: 'POST',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Create bundle failed: ${res.status}`);
    return res.json();
  }

  async updateBundle(uuid: string, payload: {
    name?: string;
    description?: string;
    price_per_day?: number;
    status?: 'active' | 'inactive';
  }): Promise<{ success: boolean; data: Bundle }>{
    const res = await fetch(`${this.baseUrl}/bundles/${uuid}`, {
      method: 'PUT',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Update bundle failed: ${res.status}`);
    return res.json();
  }

  async deleteBundle(uuid: string): Promise<{ success: boolean }>{
    const res = await fetch(`${this.baseUrl}/bundles/${uuid}`, {
      method: 'DELETE',
      headers: this.headers(),
    });
    if (!res.ok) throw new Error(`Delete bundle failed: ${res.status}`);
    return res.json();
  }

  async addItemsToBundle(bundleUuid: string, items: Array<{ item_uuid: string; quantity: number }>): Promise<{ success: boolean }>{
    const res = await fetch(`${this.baseUrl}/bundles/${bundleUuid}/items`, {
      method: 'POST',
      headers: this.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ items }),
    });
    if (!res.ok) throw new Error(`Add items to bundle failed: ${res.status}`);
    return res.json();
  }

  async removeItemFromBundle(bundleUuid: string, itemId: number): Promise<{ success: boolean }>{
    const res = await fetch(`${this.baseUrl}/bundles/${bundleUuid}/items/${itemId}`, {
      method: 'DELETE',
      headers: this.headers(),
    });
    if (!res.ok) throw new Error(`Remove item from bundle failed: ${res.status}`);
    return res.json();
  }
}

export function loadToken(): string | null {
  return localStorage.getItem('token');
}

export function saveToken(token: string | null) {
  if (token) localStorage.setItem('token', token);
  else localStorage.removeItem('token');
}

// Base URL is provided via environment: BUN_PUBLIC_API_BASE_URL
