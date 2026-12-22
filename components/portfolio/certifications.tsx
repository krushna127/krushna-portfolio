import { Award, CalendarDays, Loader } from 'lucide-react'
import { CERTIFICATIONS } from '@/lib/data'
import { Reveal, SectionHeading, TiltCard } from './motion'

export function Certifications() {
  return (
    <section id="certifications" className="relative scroll-mt-20 bg-surface/40 py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <SectionHeading eyebrow="Credentials" title="Certifications" />

        <ul className="grid gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, i) => (
            <li key={cert.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <TiltCard className="gradient-border h-full">
                  <div className="flex h-full flex-col gap-6 rounded-[calc(var(--radius)-1px)] bg-surface p-6">
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-cyan/15 text-cyan">
                        <Award className="size-6" aria-hidden="true" />
                      </span>
                      {cert.inProgress ? (
                        <span className="flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                          <Loader className="size-3.5" aria-hidden="true" />
                          In Progress
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <CalendarDays className="size-3.5" aria-hidden="true" />
                          {cert.date}
                        </span>
                      )}
                    </div>
                    <div className="mt-auto flex flex-col gap-2">
                      <h3 className="text-balance text-lg font-semibold text-foreground">{cert.title}</h3>
                      <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
