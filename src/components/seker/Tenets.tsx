import { coreValues, tenets } from "@/content/tenets";

/** Five numbered tenet cards. `cardClass` lets each page keep its own card style. */
export function TenetCards({ cardClass }: { cardClass: string }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tenets.map((t, i) => (
        <li key={t.title} className={`h-full p-6 ${cardClass}`}>
          <span className="font-mono text-xs tracking-[0.22em] text-gold">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="text-balance mt-3 text-xl font-light text-foreground">{t.title}</h3>
          <p className="text-pretty mt-3 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Six core values: a 3 x 2 grid of tiles, or one compact row on wide screens. */
export function CoreValueTiles({ cardClass, compact = false }: { cardClass: string; compact?: boolean }) {
  return (
    <ul className={compact ? "grid gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
      {coreValues.map((v) => (
        <li key={v.title} className={`h-full ${compact ? "p-4" : "p-5"} ${cardClass}`}>
          <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-gold">{v.title}</h3>
          <p className={`text-pretty mt-2 leading-relaxed text-muted-foreground ${compact ? "text-xs" : "text-sm"}`}>{v.text}</p>
        </li>
      ))}
    </ul>
  );
}
