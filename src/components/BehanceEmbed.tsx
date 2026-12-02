import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, RefreshCw } from 'lucide-react';

interface BehanceEmbedProps {
  embedUrl?: string;
  projectUrl?: string;
  title?: string;
  showHeader?: boolean;
  onViewDetail?: () => void;
}

export function BehanceEmbed({
  embedUrl = 'https://www.behance.net/embed/project/254347349?ilo0=1',
  projectUrl = 'https://www.behance.net/gallery/254347349',
  title = 'Kushal Kalnad — Behance Featured Project',
  showHeader = true,
  onViewDetail,
}: BehanceEmbedProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [showFallbackNotice, setShowFallbackNotice] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    setIsLoaded(false);
    setHasError(false);
    setShowFallbackNotice(false);

    const timer = window.setTimeout(() => {
      setShowFallbackNotice(true);
    }, 6500);

    return () => window.clearTimeout(timer);
  }, [embedUrl, reloadKey]);

  const handleRetry = () => {
    setReloadKey((prev) => prev + 1);
  };

  return (
    <div className="w-full border border-[#DAD9D4] bg-[#ECEBE5]">
      {showHeader && (
        <div className="flex flex-col gap-3 border-b border-[#DAD9D4] bg-[#F5F4F0] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-xs font-semibold tracking-[0.16em] text-[#171717]">
              FEATURED PROJECT
            </span>
            <span aria-hidden="true" className="text-[#777777]">
              /
            </span>
            <span className="text-xs text-[#6E6D68] tabular-nums">
              BEHANCE ID 254347349
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {onViewDetail && (
              <button
                type="button"
                onClick={onViewDetail}
                className="editorial-link cursor-pointer text-xs font-semibold tracking-[0.12em] text-[#171717] transition-colors hover:text-[#6E6D68] whitespace-nowrap"
              >
                CASE STUDY OVERVIEW
              </button>
            )}
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#C7FF45] px-4 py-2 text-xs font-semibold tracking-[0.08em] text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#F5F4F0] whitespace-nowrap"
            >
              <span>View My Work on Behance</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <div className="relative p-3 sm:p-6 lg:p-10">
        {/* Corner editorial registration marks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t border-l border-[#171717]/30 sm:top-4 sm:left-4"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-2 h-3 w-3 border-t border-r border-[#171717]/30 sm:top-4 sm:right-4"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b border-l border-[#171717]/30 sm:bottom-4 sm:left-4"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-2 bottom-2 h-3 w-3 border-r border-b border-[#171717]/30 sm:right-4 sm:bottom-4"
        />

        {hasError ? (
          <div className="flex min-h-[340px] flex-col items-center justify-center border border-[#DAD9D4] bg-[#F5F4F0] px-6 py-12 text-center sm:min-h-[440px]">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#6E6D68]">
              BEHANCE EMBED UNAVAILABLE
            </p>
            <h3 className="mt-3 font-editorial text-2xl text-[#171717] sm:text-3xl">
              View the full project directly on Behance.
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#6E6D68]">
              Your browser or network privacy settings prevented the embedded Behance viewer from loading.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#171717] px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#F5F4F0] transition-colors hover:bg-[#C7FF45] hover:text-[#171717]"
              >
                <span>OPEN ON BEHANCE</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex cursor-pointer items-center gap-2 border border-[#171717] px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#F5F4F0]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>RETRY EMBED</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="relative mx-auto w-full max-w-[960px] bg-[#171717]">
            {!isLoaded && (
              <div className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-[#E4E2DC] px-6 text-center">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#6E6D68]">
                  LOADING OFFICIAL BEHANCE PROJECT
                </p>
                {showFallbackNotice && (
                  <div className="mt-4">
                    <a
                      href={projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[#171717] bg-[#F5F4F0] px-4 py-2 text-xs font-semibold tracking-[0.08em] text-[#171717] transition-colors hover:bg-[#C7FF45]"
                    >
                      <span>Open directly on Behance</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            )}

            {/* Official Behance Project Embed — exact URL preserved, responsive fluid width */}
            <iframe
              key={reloadKey}
              src={embedUrl}
              title={title}
              height={316}
              width={404}
              allowFullScreen
              loading="lazy"
              frameBorder={0}
              allow="clipboard-write"
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => setIsLoaded(true)}
              onError={() => setHasError(true)}
              className="relative z-10 block h-[340px] w-full border-0 bg-transparent sm:h-[440px] md:h-[520px] lg:h-[580px]"
            />
          </div>
        )}

        <div className="mx-auto mt-4 flex max-w-[960px] flex-col gap-2 text-xs text-[#6E6D68] sm:flex-row sm:items-center sm:justify-between">
          <span>Interactive Behance presentation · Scroll or expand fullscreen inside the viewer</span>
          <a
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#171717] underline decoration-[#DAD9D4] underline-offset-4 transition-colors hover:decoration-[#171717]"
          >
            <span>behance.net/gallery/254347349</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
