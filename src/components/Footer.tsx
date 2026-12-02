import { ArrowUp } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

export function Footer() {
  const shouldReduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="border-t border-[#DAD9D4] bg-[#F5F4F0]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#171717]">
            {PORTFOLIO_PROFILE.footer.copyright}
          </p>
          <span aria-hidden="true" className="hidden text-[#DAD9D4] sm:inline">
            /
          </span>
          <p className="text-xs tracking-[0.14em] text-[#6E6D68]">
            {PORTFOLIO_PROFILE.footer.tagline}
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex min-h-[40px] w-fit cursor-pointer items-center gap-2 border border-[#DAD9D4] px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#C7FF45] whitespace-nowrap"
        >
          <span>BACK TO TOP</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
