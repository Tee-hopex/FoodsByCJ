import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '@/components/ui/Logo';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const transparent = isHome && !scrolled;

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        transparent ? 'bg-transparent' : 'bg-cream/95 backdrop-blur-sm shadow-sm'
      }`}
    >
      <div className="container-custom flex items-center justify-between h-16 md:h-20">
        {/* Wordmark */}
        <Link to="/" className="flex items-center group">
          <Logo className="h-9 md:h-11" variant={transparent ? 'light' : 'dark'} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `font-body text-sm font-medium tracking-wide transition-colors duration-200 relative pb-1 ${
                  transparent
                    ? `text-cream/90 hover:text-cream ${isActive ? 'after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-gold after:rounded-full' : ''}`
                    : `hover:text-ember ${isActive ? 'text-ember after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-ember after:rounded-full' : 'text-charcoal/70'}`
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <Link to="/booking" className="hidden sm:inline-flex btn-primary py-2.5 px-5 text-xs md:text-sm">
            Book Now
          </Link>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className={`md:hidden p-2 rounded-full transition-colors ${
              transparent ? 'text-cream hover:bg-cream/10' : 'text-charcoal hover:bg-charcoal/5'
            }`}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-cream border-t border-cream-dark"
          >
            <nav className="container-custom flex flex-col py-4 gap-1">
              {navLinks.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl font-body font-medium text-sm transition-colors ${
                      isActive
                        ? 'bg-ember/10 text-ember'
                        : 'text-charcoal/70 hover:bg-charcoal/5 hover:text-charcoal'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <Link to="/booking" className="mx-4 mt-2 btn-primary py-3 text-sm justify-center">
                Book Now
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
