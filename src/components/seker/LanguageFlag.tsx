import { AE, DE, FR, GB, LU } from "country-flag-icons/react/3x2";
import type { Locale } from "@/i18n/config";

// One flag per language, so the choice of country is changed in a single place.
const FLAGS: Record<Locale, typeof GB> = { en: GB, fr: FR, de: DE, lb: LU, ar: AE };

export function LanguageFlag({ locale, className = "h-3.5 w-[21px]" }: { locale: Locale; className?: string }) {
  const Flag = FLAGS[locale];
  return <Flag aria-hidden className={`shrink-0 rounded-[2px] ring-1 ring-white/15 ${className}`} />;
}
