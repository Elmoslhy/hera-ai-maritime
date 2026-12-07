import { useState } from "react";
import { Play } from "lucide-react";
import { useLocale } from "@/i18n/context";
import { getBrandFilm } from "@/content/brand-film";

/**
 * The company film. The video file is only requested once the visitor presses
 * play, so the page stays light for everyone who scrolls past it.
 */
export function BrandFilm() {
  const locale = useLocale();
  const film = getBrandFilm(locale);
  const [started, setStarted] = useState(false);

  return (
    <div className="mx-auto w-full max-w-[1100px]">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy-deep shadow-[0_40px_90px_-50px_rgba(0,0,0,0.95)]">
        <div className="relative aspect-video w-full">
          {started ? (
            <video
              key={film.src}
              src={film.src}
              poster={film.poster}
              controls
              autoPlay
              playsInline
              preload="metadata"
              aria-label={film.ariaLabel}
              className="h-full w-full bg-navy-deep object-cover"
            />
          ) : (
            <button
              type="button"
              onClick={() => setStarted(true)}
              aria-label={film.ariaLabel}
              className="group relative block h-full w-full cursor-pointer"
            >
              <img
                src={film.poster}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-navy-deep/60 transition-colors duration-300 group-hover:bg-navy-deep/35"
              />
              <span
                aria-hidden
                className="absolute inset-0 flex flex-col items-center justify-center gap-4 sm:gap-5"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-navy-deep shadow-[0_16px_44px_-12px_rgba(0,0,0,0.95)] ring-1 ring-gold/70 transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                  <Play className="ml-0.5 h-4 w-4 sm:ml-1 sm:h-7 sm:w-7" fill="currentColor" />
                </span>
                <span className="hidden rounded-full bg-navy-deep/85 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.28em] text-foreground sm:inline-block">
                  Watch the film · <span dir="ltr">{film.duration}</span>
                </span>
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
