import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, MapPin, Menu, X, Phone, Search, User, LogIn } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND_INFO } from '../data/content';

const GlobalSearchModal = lazy(() =>
  import('./GlobalSearchModal').then((m) => ({ default: m.GlobalSearchModal }))
);

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/rate-list', label: 'Rate List' },
  { to: '/suburbs', label: 'Suburbs' },
  { to: '/about', label: 'Our Story' },
  { to: '/recipes', label: 'Recipes' },
  { to: '/blog', label: 'Journal' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const { region, setRegion, cartCount, wishlist, profile, isAuthenticated } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Exact Logo Green (#018340) Full-Width Utility Bar */}
      <div className="bg-[#018340] text-white text-xs py-2 relative z-40">
        <div className="w-full px-4 sm:px-6 lg:px-10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#E5F5EC]">
              <MapPin className="w-3.5 h-3.5 text-white" />
              Milled in Bayswater, VIC · {BRAND_INFO.capacity}
            </span>
            <a
              href={`tel:${BRAND_INFO.phonePrimary.replace(/\s+/g, '')}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3" />
              {BRAND_INFO.phonePrimary}
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[#E5F5EC] hidden sm:inline">Delivering to:</span>
            <div className="inline-flex rounded-md bg-[#006B34] p-0.5 border border-[#00A14E]">
              {BRAND_INFO.regions.map((r) => (
                <button
                  key={r}
                  onClick={() => setRegion(r)}
                  className={`px-2.5 py-0.5 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                    region === r
                      ? 'bg-white text-[#018340]'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Crisp Clean White Main Navigation Bar (Full-Width, Single Line) */}
      <header
        className={`sticky top-0 z-40 w-full bg-white border-b border-[#DCEBE2] transition-shadow duration-200 ${
          scrolled ? 'shadow-md' : 'shadow-none'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 h-18 flex items-center justify-between gap-4">
          {/* Official Aus Pure Foods Logo on Crisp White */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center shrink-0"
          >
            <img
              src="/images/brand/logo.png"
              alt="Aus Pure Foods"
              className="h-12 w-auto object-contain"
            />
          </Link>

          {/* Clean Corporate Inline Links with Crisp #018340 Active Underline */}
          <nav className="hidden xl:flex items-center gap-1 2xl:gap-2 shrink-0">
            {NAV_LINKS.map((link) => {
              const active =
                link.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.to);
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={`relative px-3 2xl:px-3.5 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#018340]'
                      : 'text-[#111C16] hover:text-[#018340]'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <motion.span
                      layoutId="clean-nav-underline"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-[#018340]"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Utility Actions (Clean, Structured, Zero Wrap) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="p-2.5 rounded-lg bg-[#F2FAF5] hover:bg-[#E5F5EC] border border-[#CFEAD9] text-[#018340] transition-colors cursor-pointer shrink-0"
            >
              <Search className="w-4 h-4" />
            </button>

            {isAuthenticated ? (
              <Link
                to="/account"
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold bg-[#F2FAF5] border border-[#CFEAD9] text-[#111C16] hover:border-[#018340] transition-colors whitespace-nowrap shrink-0"
              >
                <User className="w-3.5 h-3.5 text-[#018340] shrink-0" />
                <span>{profile.name.split(' ')[0]}</span>
                <span className="px-1.5 py-0.5 rounded bg-[#018340] text-white text-[10px]">
                  {profile.loyaltyPoints} PTS
                </span>
              </Link>
            ) : (
              <div className="hidden md:flex items-center gap-1.5 shrink-0">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-[#CFEAD9] text-[#111C16] hover:border-[#018340] hover:text-[#018340] transition-colors whitespace-nowrap shrink-0"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#018340]" />
                  <span>Sign In</span>
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#E5F5EC] hover:bg-[#00A14E] text-[#018340] hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  Sign Up
                </Link>
              </div>
            )}

            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg text-xs font-semibold border border-[#018340] text-[#018340] hover:bg-[#F2FAF5] transition-colors whitespace-nowrap shrink-0"
            >
              Get a Quote
            </Link>

            <Link
              to="/cart"
              aria-label="Open cart page"
              className="relative inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#018340] hover:bg-[#00A14E] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Cart</span>
              {wishlist.length > 0 && cartCount === 0 && (
                <span className="inline-flex items-center justify-center min-w-[18px] h-4.5 px-1 rounded bg-white/20 text-white text-[10px] font-bold">
                  {wishlist.length}♡
                </span>
              )}
              {cartCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded bg-white text-[#018340] text-xs font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="xl:hidden p-2 rounded-lg border border-[#CFEAD9] text-[#111C16] hover:bg-[#F2FAF5] cursor-pointer shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Clean Responsive Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="xl:hidden overflow-hidden bg-white border-t border-[#DCEBE2]"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      `px-4 py-2.5 rounded-lg text-sm font-semibold ${
                        isActive
                          ? 'bg-[#E5F5EC] text-[#018340]'
                          : 'text-[#111C16] hover:bg-[#F2FAF5]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <div className="pt-3 mt-2 border-t border-[#DCEBE2] flex flex-wrap gap-2">
                  {isAuthenticated ? (
                    <Link
                      to="/account"
                      className="flex-1 text-center px-4 py-2.5 rounded-lg bg-[#018340] text-white text-xs font-bold"
                    >
                      Portal ({profile.name.split(' ')[0]} · {profile.loyaltyPoints} PTS)
                    </Link>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        className="flex-1 text-center px-4 py-2.5 rounded-lg border border-[#CFEAD9] text-[#111C16] text-xs font-bold"
                      >
                        Sign In
                      </Link>
                      <Link
                        to="/signup"
                        className="flex-1 text-center px-4 py-2.5 rounded-lg bg-[#018340] text-white text-xs font-bold"
                      >
                        Create Account
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {searchOpen && (
        <Suspense fallback={null}>
          <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </>
  );
};
