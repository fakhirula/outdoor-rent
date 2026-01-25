import type { RouteObject } from 'react-router-dom';

// Lazy load pages
import Landing from '../pages/Landing';
import Home from '../pages/Home';
import Rental from '../pages/Rental';
import ItemDetail from '../pages/ItemDetail';
import Payment from '../pages/Payment';
import PaymentConfirmation from '../pages/PaymentConfirmation';
import Laundry from '../pages/Laundry';
import Store from '../pages/Store';
import Articles from '../pages/Articles';
import Contact from '../pages/Contact';
import Login from '../pages/Auth/Login';
import RentalsList from '../pages/Rentals/List';
import RentalDetail from '../pages/Rentals/Detail';
import Produk from '../pages/Produk';
import UserDashboard from '../pages/UserDashboard';
import History from '../pages/History';

// Admin pages
import { AdminDashboard } from '../pages/Admin/Dashboard';
import { AdminItemsPage } from '../pages/Admin/ItemsPage';
import { AdminRentalsPage } from '../pages/Admin/RentalsPage';
import { AdminPaymentsPage } from '../pages/Admin/PaymentsPage';
import { AdminCategoriesPage } from '../pages/Admin/CategoriesPage';
import { AdminReservationsPage } from '../pages/Admin/ReservationsPage';
import { AdminBrandsPage } from '../pages/Admin/BrandsPage';
import AdminBundlesPage from '../pages/Admin/BundlesPage';
import AdminBankAccountsPage from '../pages/Admin/BankAccountsPage';
import AdminInventoryMovementsPage from '../pages/Admin/InventoryMovementsPage';
import AdminCouponsPage from '../pages/Admin/CouponsPage';

export const publicRoutes: RouteObject[] = [
  { path: '/', element: <Landing /> },
  { path: '/produk', element: <Produk /> },
  { path: '/rental', element: <Rental /> },
  { path: '/items/:uuid', element: <ItemDetail /> },
  { path: '/payment/:uuid', element: <Payment /> },
  { path: '/payment/confirmation/:uuid', element: <PaymentConfirmation /> },
  { path: '/laundry', element: <Laundry /> },
  { path: '/store', element: <Store /> },
  { path: '/articles', element: <Articles /> },
  { path: '/contact', element: <Contact /> },
  { path: '/login', element: <Login /> },
  { path: '/rentals', element: <RentalsList /> },
  { path: '/rentals/:uuid', element: <RentalDetail /> },
  { path: '/user/riwayat', element: <History /> },
];

export const adminRoutes: RouteObject[] = [
  {
    path: '/dashboard',
    element: <AdminDashboard />,
  },
  {
    path: '/dashboard/items',
    element: <AdminItemsPage />,
  },
  {
    path: '/dashboard/rentals',
    element: <AdminRentalsPage />,
  },
  {
    path: '/dashboard/payments',
    element: <AdminPaymentsPage />,
  },
  {
    path: '/dashboard/categories',
    element: <AdminCategoriesPage />,
  },
  {
    path: '/dashboard/brands',
    element: <AdminBrandsPage />,
  },
  {
    path: '/dashboard/reservations',
    element: <AdminReservationsPage />,
  },
  {
    path: '/dashboard/bundles',
    element: <AdminBundlesPage />,
  },
  {
    path: '/dashboard/bank-accounts',
    element: <AdminBankAccountsPage />,
  },
  {
    path: '/dashboard/inventory-movements',
    element: <AdminInventoryMovementsPage />,
  },
  {
    path: '/dashboard/coupons',
    element: <AdminCouponsPage />,
  },
];
