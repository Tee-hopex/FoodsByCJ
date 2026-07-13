import { Routes, Route, useLocation } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import Layout from '@/components/layout/Layout';
import AdminLayout from '@/components/admin/AdminLayout';
import AdminProtectedRoute from '@/components/admin/AdminProtectedRoute';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

// ── Public pages ──────────────────────────────────────────────────────────
const HomePage = lazy(() => import('@/pages/HomePage'));
const MenuPage = lazy(() => import('@/pages/MenuPage'));
const BookingPage = lazy(() => import('@/pages/BookingPage'));
const GalleryPage = lazy(() => import('@/pages/GalleryPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

// ── Admin pages ───────────────────────────────────────────────────────────
const AdminLoginPage = lazy(() => import('@/pages/admin/AdminLoginPage'));
const DashboardPage = lazy(() => import('@/pages/admin/DashboardPage'));
const AdminBookingsPage = lazy(() => import('@/pages/admin/BookingsPage'));
const AdminMenuPage = lazy(() => import('@/pages/admin/MenuPage'));
const AdminCategoriesPage = lazy(() => import('@/pages/admin/CategoriesPage'));
const AdminTestimonialsPage = lazy(() => import('@/pages/admin/TestimonialsPage'));
const AdminGalleryPage = lazy(() => import('@/pages/admin/GalleryPage'));
const AdminSettingsPage = lazy(() => import('@/pages/admin/SettingsPage'));

export default function App() {
  const location = useLocation();

  return (
    <Suspense fallback={<LoadingSpinner fullScreen />}>
      <Routes location={location} key={location.pathname}>
        {/* ── Public site ────────────────────────────────────────────── */}
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="menu" element={<MenuPage />} />
          <Route path="booking" element={<BookingPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* ── Admin panel ────────────────────────────────────────────── */}
        <Route path="admin">
          <Route path="login" element={<AdminLoginPage />} />
          <Route element={<AdminProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="bookings" element={<AdminBookingsPage />} />
              <Route path="menu" element={<AdminMenuPage />} />
              <Route path="categories" element={<AdminCategoriesPage />} />
              <Route path="testimonials" element={<AdminTestimonialsPage />} />
              <Route path="gallery" element={<AdminGalleryPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
}
