import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'WORK', sectionId: 'work' },
  { label: 'ABOUT', sectionId: 'about' },
  { label: 'EXPERIENCE', sectionId: 'experience' },
  { label: 'CONTACT', sectionId: 'contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const handleSectionNav = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const handleBrandClick = () => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#DAD9D4] bg-[#F5F4F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-5 py-4 sm:px-8 lg:px-12">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          onClick={handleBrandClick}
          className="font-sans text-sm font-bold tracking-[0.14em] text-[#171717] whitespace-nowrap shrink-0 transition-opacity hover:opacity-75"
        >
          {PORTFOLIO_PROFILE.brandMark}
        </Link>

        {/* Zone 2: Single-line Text Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleSectionNav(item.sectionId)}
              className="editorial-link cursor-pointer text-xs font-semibold tracking-[0.14em] text-[#171717] whitespace-nowrap shrink-0"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Availability Indicator + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSectionNav('contact')}
            className="hidden cursor-pointer items-center gap-2.5 border border-[#DAD9D4] bg-[#F5F4F0] px-3.5 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#C7FF45] whitespace-nowrap shrink-0 lg:inline-flex"
          >
            <motion.span
              aria-hidden="true"
              className="h-2 w-2 bg-[#171717] ring-2 ring-[#C7FF45]"
              animate={shouldReduceMotion ? undefined : { opacity: [1, 0.35, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span>{PORTFOLIO_PROFILE.availabilityLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#DAD9D4] text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#F5F4F0] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#DAD9D4] bg-[#F5F4F0] px-5 py-6 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.sectionId}
                  type="button"
                  onClick={() => handleSectionNav(item.sectionId)}
                  className="flex min-h-[44px] cursor-pointer items-center justify-between border-b border-[#DAD9D4]/60 py-3 text-left text-sm font-semibold tracking-[0.14em] text-[#171717]"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-[#777777]">
                    ↗
                  </span>
                </button>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => handleSectionNav('contact')}
              className="mt-5 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2.5 bg-[#C7FF45] px-4 py-3 text-xs font-semibold tracking-[0.12em] text-[#171717]"
            >
              <span aria-hidden="true" className="h-2 w-2 bg-[#171717]" />
              <span>{PORTFOLIO_PROFILE.availabilityLabel}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
