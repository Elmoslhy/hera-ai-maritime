import { useState } from "react";
import { Play } from "lucide-react";

const FILM = "/film/seker-film.mp4";
const POSTER = "/film/seker-film-poster.jpg";
const DURATION = "3:00";
const ARIA_LABEL =
  "Play the SEKER film: three minutes on how HERA AI finds ships that do not want to be seen.";

/**
 * The company film. The video file is only requested once the visitor presses
 * play, so the page stays light for everyone who scrolls past it.
 */
export function BrandFilm() {
  const [started, setStarted] = useState(false);

  return (
    <div className="mx-auto w-full max-w-[1100px]">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy-deep shadow-[0_40px_90px_-50px_rgba(0,0,0,0.95)]">
        <div className="relative aspect-video w-full">
          {started ? (
            <video
              src={FILM}
              poster={POSTER}
              controls
              autoPlay
              playsInline
              preload="metadata"
              aria-label={ARIA_LABEL}
              className="h-full w-full bg-navy-deep object-cover"
            />
          ) : (
            <button
              type="button"
              onClick={() => setStarted(true)}
              aria-label={ARIA_LABEL}
              className="group relative block h-full w-full cursor-pointer"
            >
              <img
                src={POSTER}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-navy-deep/45 transition-colors duration-300 group-hover:bg-navy-deep/20"
              />
              <span
                aria-hidden
                className="absolute inset-0 flex flex-col items-center justify-center gap-5"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-gold/10 text-gold transition-all duration-300 group-hover:scale-105 group-hover:bg-gold group-hover:text-navy-deep">
                  <Play className="ml-0.5 h-6 w-6" fill="currentColor" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/85">
                  Watch the film · {DURATION}
                </span>
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
