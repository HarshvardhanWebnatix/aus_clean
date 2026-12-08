import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/ToastContainer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { CinemaCurtainLoader } from './components/CinemaCurtainLoader';
import { LocationGateModal } from './components/LocationGateModal';

// Code-split every route & non-critical modal so initial load fetches only what is needed
const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage }))
);
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const RecipesPage = lazy(() =>
  import('./pages/RecipesPage').then((m) => ({ default: m.RecipesPage }))
);
const BlogPage = lazy(() =>
  import('./pages/BlogPage').then((m) => ({ default: m.BlogPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const CartPage = lazy(() =>
  import('./pages/CartPage').then((m) => ({ default: m.CartPage }))
);
const CheckoutPage = lazy(() =>
  import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const RateListPage = lazy(() =>
  import('./pages/RateListPage').then((m) => ({ default: m.RateListPage }))
);
const AccountPage = lazy(() =>
  import('./pages/AccountPage').then((m) => ({ default: m.AccountPage }))
);
const AuthPage = lazy(() =>
  import('./pages/AuthPage').then((m) => ({ default: m.AuthPage }))
);
const SuburbsPage = lazy(() =>
  import('./pages/SuburbsPage').then((m) => ({ default: m.SuburbsPage }))
);
const QuickViewModal = lazy(() =>
  import('./components/QuickViewModal').then((m) => ({ default: m.QuickViewModal }))
);

const LazyQuickView: React.FC = () => {
  const { quickViewProduct } = useStore();
  if (!quickViewProduct) return null;
  return (
    <Suspense fallback={null}>
      <QuickViewModal />
    </Suspense>
  );
};

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

const RouteFallback: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-[#F8FBF9]">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 rounded-full border-2 border-[#CFEAD9]/40 border-t-[#018340] animate-spin" />
      <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#018340]">
        Loading Page...
      </span>
    </div>
  </div>
);

const RouteContent: React.FC<{ onMounted: () => void }> = ({ onMounted }) => {
  const location = useLocation();

  useEffect(() => {
    onMounted();
  }, [onMounted]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:slug" element={<ProductDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/recipes" element={<RecipesPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/rate-list" element={<RateListPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/login" element={<AuthPage initialMode="login" />} />
        <Route path="/signup" element={<AuthPage initialMode="signup" />} />
        <Route path="/auth" element={<AuthPage initialMode="login" />} />
        <Route path="/suburbs" element={<SuburbsPage />} />
        <Route path="/delivery-suburbs" element={<SuburbsPage />} />
      </Routes>
    </AnimatePresence>
  );
};

export function App() {
  const [routeReady, setRouteReady] = useState(false);
  const [curtainOpened, setCurtainOpened] = useState(false);
  const [locationSelected, setLocationSelected] = useState(false);

  return (
    <StoreProvider>
      <BrowserRouter>
        <CinemaCurtainLoader
          routeReady={routeReady}
          onCurtainOpened={() => setCurtainOpened(true)}
        />
        <LocationGateModal
          open={curtainOpened && !locationSelected}
          onComplete={() => setLocationSelected(true)}
        />
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#F8FBF9] text-[#111C16]">
          <Navbar />
          <LazyQuickView />
          <ToastContainer />
          <WhatsAppFloat />
          <main className="flex-1">
            <Suspense fallback={<RouteFallback />}>
              <RouteContent onMounted={() => setRouteReady(true)} />
            </Suspense>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
