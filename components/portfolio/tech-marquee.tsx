import { SKILL_GROUPS } from '@/lib/data'

const ITEMS = SKILL_GROUPS.flatMap((g) => g.items)

export function TechMarquee() {
  return (
    <section aria-label="Technologies I work with" className="relative border-y border-border bg-surface/50 py-5">
      <ul className="sr-only">
        {ITEMS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div
        aria-hidden="true"
        className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="marquee-track flex shrink-0 items-center gap-10 pr-10 [animation:marquee_40s_linear_infinite]">
            {ITEMS.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center gap-10 whitespace-nowrap font-heading text-lg font-medium text-muted-foreground"
              >
                {item}
                <span className="size-1.5 rounded-full bg-primary/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
