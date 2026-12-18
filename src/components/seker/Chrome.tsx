import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { industries } from "@/content/industries";
import { LanguageFlag } from "./LanguageFlag";
import { LOCALES, LOCALE_NAMES, localizePath, type Locale } from "@/i18n/config";
import { useLocale } from "@/i18n/context";

// Shared treatment for the current page in the header: gold label plus a gold rule under it.
const NAV_RULE =
  "relative after:absolute after:-bottom-2 after:start-0 after:h-[2px] after:bg-gold after:content-[''] after:transition-[width] after:duration-300";

// The full menu shows once the header has room for every label on one line: from 1120 px in English ("lg" below),
// and a little later in the other languages, whose labels are longer. Below that, the phone menu is used.
type Bp = "lg" | "xl";
const SHOW_INLINE: Record<Bp, string> = { lg: "hidden whitespace-nowrap nav:inline-block", xl: "hidden whitespace-nowrap xl:inline-block" };
const SHOW_BLOCK: Record<Bp, string> = { lg: "hidden whitespace-nowrap nav:block", xl: "hidden whitespace-nowrap xl:block" };
const HIDE_FROM: Record<Bp, string> = { lg: "nav:hidden", xl: "xl:hidden" };
function useNavBp(): Bp {
  return useLocale() === "en" ? "lg" : "xl";
}

function navState(active: boolean) {
  return active
    ? "text-gold after:w-full"
    : "text-foreground/80 after:w-0 hover:text-gold hover:after:w-full";
}

function navLinkClass(active: boolean, bp: Bp) {
  return `${NAV_RULE} ${SHOW_INLINE[bp]} transition-colors ${navState(active)}`;
}

// TanStack Router merges these over the base props, so the active page gets the gold treatment.
const navActive = (bp: Bp) => ({ "aria-current": "page" as const, className: navLinkClass(true, bp) });
const navInactive = (bp: Bp) => ({ className: navLinkClass(false, bp) });

const loginBase = (bp: Bp) =>
  `${SHOW_INLINE[bp]} border border-gold/60 px-4 py-2 text-[10px] tracking-[0.22em] text-navy-deep nav:px-3 nav:tracking-[0.14em] xl:px-4 xl:tracking-[0.16em] transition-colors`;
const loginActive = (bp: Bp) => ({
  "aria-current": "page" as const,
  className: `${loginBase(bp)} bg-gold ring-2 ring-offset-2 ring-offset-navy ring-gold`,
});
const loginInactive = (bp: Bp) => ({ className: `${loginBase(bp)} bg-gold/90 hover:bg-gold` });

// Cyan point before MARKET WATCH: the page is updated every weekday.
const UPDATED_DOT = <span aria-hidden className="me-2 inline-block h-1.5 w-1.5 rounded-full bg-cyan align-middle" />;

function useCurrentPath() {
  return useRouterState({ select: (s) => s.location.pathname });
}

function IndustriesMenu() {
  const [open, setOpen] = useState(false);
  const path = useCurrentPath();
  const onIndustry = path.startsWith("/industries");
  const bp = useNavBp();
  return (
    <div className={`relative ${SHOW_BLOCK[bp]}`} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1 transition-colors ${NAV_RULE} ${navState(onIndustry || open)}`}
      >
        INDUSTRIES <ChevronDown className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3">
          <div className="rounded-lg border border-white/10 bg-navy/90 p-2 backdrop-blur">
            <a href="/#industries" onClick={() => setOpen(false)} className="block rounded-md px-3 py-3 text-[10px] uppercase tracking-[0.18em] text-gold transition-colors hover:bg-white/5">All industries</a>
            {industries.map((i) => {
              const active = path === `/industries/${i.slug}`;
              return (
              <Link
                key={i.slug}
                to="/industries/$slug"
                params={{ slug: i.slug }}
                onClick={() => setOpen(false)}
                className={`block rounded-md px-3 py-3 transition-colors hover:bg-white/5 ${active ? "bg-white/5" : ""}`}
              >
                <span className={`block text-[10px] uppercase tracking-[0.18em] ${active ? "text-gold" : "text-foreground"}`}>{i.navName}</span>
                <span className="mt-1 block font-sans text-xs normal-case tracking-normal text-muted-foreground">{i.description}</span>
              </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

const HERA_ITEMS = [
  { to: "/intelligence" as const, label: "HERA AI overview" },
  { to: "/market-watch" as const, label: "HERA Market Watch" },
  { to: "/current" as const, label: "HERA Current" },
];

function HeraMenu() {
  const [open, setOpen] = useState(false);
  const path = useCurrentPath();
  const onHera = HERA_ITEMS.some((item) => path === item.to);
  const bp = useNavBp();
  return (
    <div
      className={`relative ${SHOW_BLOCK[bp]}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}
    >
      <Link
        to="/intelligence"
        aria-expanded={open}
        aria-current={path === "/intelligence" ? "page" : undefined}
        onClick={() => setOpen(false)}
        className={`flex items-center gap-1 transition-colors ${NAV_RULE} ${navState(onHera || open)}`}
      >
        HERA AI <ChevronDown className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </Link>
      {open && (
        <div className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-3">
          <div className="rounded-lg border border-white/10 bg-navy/90 p-2 backdrop-blur">
            {HERA_ITEMS.map((item) => {
              const active = path === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-3 py-3 text-[10px] uppercase tracking-[0.18em] transition-colors hover:bg-white/5 ${active ? "bg-white/5 text-gold" : "text-foreground"}`}
                >
                  {item.to === "/market-watch" && UPDATED_DOT}
                  {item.to === "/intelligence" ? item.label : <span translate="no">{item.label}</span>}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

const COMPANY_ITEMS = [
  { to: "/company" as const, label: "About Seker" },
  { to: "/principles" as const, label: "Our Principles" },
  { to: "/glossary" as const, label: "Glossary" },
];

function CompanyMenu() {
  const [open, setOpen] = useState(false);
  const path = useCurrentPath();
  const onCompany = COMPANY_ITEMS.some((i) => path === i.to);
  const bp = useNavBp();
  return (
    <div
      className={`relative ${SHOW_BLOCK[bp]}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}
    >
      <Link
        to="/company"
        aria-expanded={open}
        aria-current={path === "/company" ? "page" : undefined}
        onClick={() => setOpen(false)}
        className={`flex items-center gap-1 transition-colors ${NAV_RULE} ${navState(onCompany || open)}`}
      >
        COMPANY <ChevronDown className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </Link>
      {open && (
        <div className="absolute left-1/2 top-full w-56 -translate-x-1/2 pt-3">
          <div className="rounded-lg border border-white/10 bg-navy/90 p-2 backdrop-blur">
            {COMPANY_ITEMS.map((item) => {
              const active = path === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-3 py-3 text-[10px] uppercase tracking-[0.18em] transition-colors hover:bg-white/5 ${active ? "bg-white/5 text-gold" : "text-foreground"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// Address of the page being viewed, in another language. Plain links, so the page reloads with that language's wording.
function useLanguageLinks(): { locale: Locale; name: string; href: string }[] {
  const target = useRouterState({ select: (s) => s.location.pathname + s.location.searchStr + s.location.hash.replace(/^(?=.)/, "#") });
  return LOCALES.map((locale) => ({ locale, name: LOCALE_NAMES[locale], href: localizePath(target, locale) }));
}

function LanguageMenu() {
  const [open, setOpen] = useState(false);
  const current = useLocale();
  const links = useLanguageLinks();
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }} onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}>
      <button
        type="button"
        aria-label="Language"
        data-testid="language-menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="flex h-9 items-center gap-1.5 text-foreground/80 transition-colors hover:text-gold"
      >
        <LanguageFlag locale={current} />
        <span translate="no">{current.toUpperCase()}</span>
        <ChevronDown className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute end-0 top-full w-48 pt-3">
          <ul className="rounded-lg border border-white/10 bg-navy/90 p-2 backdrop-blur">
            {links.map((l) => (
              <li key={l.locale}>
                <a
                  href={l.href}
                  hrefLang={l.locale}
                  lang={l.locale}
                  dir="auto"
                  aria-current={l.locale === current ? "true" : undefined}
                  className={`flex items-center gap-3 rounded-md px-3 py-2.5 font-sans text-sm normal-case tracking-normal transition-colors hover:bg-white/5 ${l.locale === current ? "text-gold" : "text-foreground"}`}
                >
                  <LanguageFlag locale={l.locale} className="h-4 w-6" />
                  <span dir="auto">{l.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function MobileLanguages() {
  const current = useLocale();
  const links = useLanguageLinks();
  return (
    <>
      <p className="pt-8 font-mono text-[10px] tracking-[0.22em] text-gold">LANGUAGE</p>
      <ul className="mt-3 grid grid-cols-2 gap-2">
        {links.map((l) => (
          <li key={l.locale}>
            <a
              href={l.href}
              hrefLang={l.locale}
              lang={l.locale}
              aria-current={l.locale === current ? "true" : undefined}
              className={`flex items-center justify-center gap-2.5 border px-3 py-3 font-sans text-sm ${l.locale === current ? "border-gold text-gold" : "border-white/10 text-foreground/90"}`}
            >
              <LanguageFlag locale={l.locale} className="h-4 w-6" />
              {l.name}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-[1.5px] origin-left bg-gold"
    />
  );
}

function useUtcClock() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const tick = () => setTime(new Date().toISOString().slice(11, 19));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function Nav() {
  const utc = useUtcClock();
  const bp = useNavBp();
  const NAV_ACTIVE = navActive(bp);
  const NAV_INACTIVE = navInactive(bp);
  const LOGIN_ACTIVE = loginActive(bp);
  const LOGIN_INACTIVE = loginInactive(bp);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        scrolled ? "border-b border-white/5 bg-navy/85 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-6">
        <Link to="/" aria-label="SEKER — home" className="inline-flex shrink-0">
          <img src="/brand/seker-logo-white.png" alt="Seker Space" translate="no" width={1016} height={463} className="h-9 w-auto sm:h-11" />
        </Link>
        {/* From laptop width every label has to share one line, so gaps and letter spacing tighten a little there. */}
        <div className="flex items-center gap-4 font-mono text-[10px] tracking-[0.2em] sm:gap-6 nav:gap-3 nav:tracking-[0.12em] xl:gap-2.5">
          <span className={bp === "lg" ? "hidden whitespace-nowrap text-muted-foreground xl:inline" : "hidden"}>
            UTC <span className="text-foreground/80">{utc}</span>
          </span>
          <span className={`items-center gap-2 whitespace-nowrap text-cyan ${bp === "lg" ? "flex nav:hidden xl:flex" : "flex"}`}>
            <span className="blink-dot h-1.5 w-1.5 rounded-full bg-cyan" />
            LIVE
          </span>
          <HeraMenu />
          <Link to="/constellation" activeProps={NAV_ACTIVE} inactiveProps={NAV_INACTIVE}>
            SEKER-1 · SEKER-2
          </Link>
          <IndustriesMenu />
          <CompanyMenu />
          <Link to="/careers" activeProps={NAV_ACTIVE} inactiveProps={NAV_INACTIVE}>
            CAREERS
          </Link>
          <Link to="/newsroom" activeProps={NAV_ACTIVE} inactiveProps={NAV_INACTIVE}>
            NEWSROOM
          </Link>
          <LanguageMenu />
          <Link to="/access" activeProps={LOGIN_ACTIVE} inactiveProps={LOGIN_INACTIVE}>
            PLATFORM LOGIN
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);
  const close = () => setOpen(false);
  const path = useCurrentPath();
  const bp = useNavBp();
  const mobileItem = (active: boolean) =>
    `relative block border-b border-white/5 py-4 font-mono text-xs tracking-[0.2em] ${
      active
        ? "text-gold after:absolute after:-start-3 after:top-1/2 after:h-4 after:w-[2px] after:-translate-y-1/2 after:bg-gold after:content-['']"
        : "text-foreground/90 hover:text-gold"
    }`;
  return (
    <div className={HIDE_FROM[bp]}>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex h-9 w-9 items-center justify-center border border-gold/60 text-gold"
      >
        {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>
      {open && createPortal(
        <div className={`fixed inset-x-0 bottom-0 top-[68px] z-50 overflow-y-auto bg-navy-deep/95 px-6 pb-10 backdrop-blur-md ${HIDE_FROM[bp]}`}>
          <p className="mt-4 pt-6 font-mono text-[10px] tracking-[0.22em] text-gold">HERA AI</p>
          {HERA_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={close}
              activeProps={{ "aria-current": "page" }}
              className={`${mobileItem(path === item.to)} uppercase`}
            >
              {item.to === "/market-watch" && UPDATED_DOT}
              {item.to === "/intelligence" ? item.label : <span translate="no">{item.label}</span>}
            </Link>
          ))}
          <Link to="/constellation" onClick={close} activeProps={{ "aria-current": "page" }} className={mobileItem(path === "/constellation")}>SEKER-1 · SEKER-2</Link>
          <p className="pt-6 font-mono text-[10px] tracking-[0.22em] text-gold">INDUSTRIES</p>
          <a href="/#industries" onClick={close} className={mobileItem(false)}>ALL INDUSTRIES</a>
          {industries.map((i) => (
            <Link
              key={i.slug}
              to="/industries/$slug"
              params={{ slug: i.slug }}
              onClick={close}
              activeProps={{ "aria-current": "page" }}
              className={mobileItem(path === `/industries/${i.slug}`)}
            >
              {i.navName.toUpperCase()}
            </Link>
          ))}
          <p className="pt-8 font-mono text-[10px] tracking-[0.22em] text-gold">COMPANY</p>
          {COMPANY_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={close}
              activeProps={{ "aria-current": "page" }}
              className={mobileItem(path === item.to)}
            >
              {item.label.toUpperCase()}
            </Link>
          ))}
          <p className="pt-8 font-mono text-[10px] tracking-[0.22em] text-gold">SEKER</p>
          <Link to="/careers" onClick={close} activeProps={{ "aria-current": "page" }} className={mobileItem(path.startsWith("/careers"))}>CAREERS</Link>
          <Link to="/newsroom" onClick={close} activeProps={{ "aria-current": "page" }} className={mobileItem(path.startsWith("/newsroom"))}>NEWSROOM</Link>
          <MobileLanguages />
          <Link
            to="/access"
            onClick={close}
            activeProps={{ "aria-current": "page" }}
            className={`mt-8 block border border-gold/60 px-4 py-3 text-center font-mono text-xs tracking-[0.22em] text-navy-deep ${
              path === "/access" ? "bg-gold ring-1 ring-gold/50" : "bg-gold/90"
            }`}
          >
            PLATFORM LOGIN
          </Link>
        </div>,
        document.body,
      )}
    </div>
  );
}

const FOOTER_CONTACTS: [string, string][] = [
  ["Sales", "sales@seker-space.com"],
  ["Customer support", "support@seker-space.com"],
  ["Press", "pr@seker-space.com"],
  ["Careers", "hr@seker-space.com"],
  ["Invoices and payments", "finance@seker-space.com"],
  ["Legal", "legal@seker-space.com"],
  ["Privacy and data protection", "privacy@seker-space.com"],
  ["Security reports", "security@seker-space.com"],
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-navy-deep px-6 py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center">
        <Link to="/" aria-label="SEKER — home" className="inline-flex">
          <img src="/brand/seker-logo-white.png" alt="Seker Space" translate="no" width={1016} height={463} loading="lazy" className="h-14 w-auto" />
        </Link>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {industries.map((i) => (
            <Link key={i.slug} to="/industries/$slug" params={{ slug: i.slug }} className="font-mono text-xs tracking-[0.2em] text-foreground/60 hover:text-gold">
              {i.navName.toUpperCase()}
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          <Link to="/intelligence" className="font-mono text-xs tracking-[0.2em] text-foreground/80 hover:text-gold">
            HERA AI
          </Link>
          <Link to="/constellation" className="font-mono text-xs tracking-[0.2em] text-foreground/80 hover:text-gold">
            SEKER-1 · SEKER-2
          </Link>
          <Link to="/company" className="font-mono text-xs tracking-[0.2em] text-foreground/80 hover:text-gold">
            COMPANY
          </Link>
          <Link to="/principles" className="font-mono text-xs tracking-[0.2em] text-foreground/80 hover:text-gold">
            OUR PRINCIPLES
          </Link>
          <Link to="/glossary" className="font-mono text-xs tracking-[0.2em] text-foreground/80 hover:text-gold">
            GLOSSARY
          </Link>
          <Link to="/market-watch" className="font-mono text-xs tracking-[0.2em] text-foreground/80 hover:text-gold">
            HERA MARKET WATCH
          </Link>
          <Link to="/current" className="font-mono text-xs tracking-[0.2em] text-foreground/80 hover:text-gold">
            <span translate="no">HERA CURRENT</span>
          </Link>
          <Link to="/careers" className="font-mono text-xs tracking-[0.2em] text-foreground/80 hover:text-gold">
            CAREERS
          </Link>
          <Link to="/newsroom" className="font-mono text-xs tracking-[0.2em] text-foreground/80 hover:text-gold">
            NEWSROOM
          </Link>
        </div>
        <p className="max-w-xs font-mono text-[10px] leading-relaxed tracking-[0.18em] text-muted-foreground break-words sm:max-w-none">
          EU-DEVELOPED · EU-OWNED IP · EU-BASED OPERATIONS · EU DATA RESIDENCY
        </p>
        <p className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
          © 2026 SEKER SPACE INTELLIGENCE S.À R.L. · LUXEMBOURG · SEKER-SPACE.COM
        </p>
        <p className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
          Registered office: 68, avenue de la Liberté, L-1930 Luxembourg
        </p>
        <ul aria-label="Contact" className="flex flex-col items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
          {FOOTER_CONTACTS.map(([label, email]) => (
            <li key={email} className="break-words">
              {label}:{" "}
              <a href={`mailto:${email}`} className="hover:text-gold">{email}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}