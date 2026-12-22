import { BadgeCheck, Briefcase, CalendarDays } from 'lucide-react'
import { EXPERIENCE } from '@/lib/data'
import { Reveal, SectionHeading } from './motion'

export function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <SectionHeading eyebrow="Where I've worked" title="Experience" />

        <ol className="relative flex flex-col gap-10 border-l border-border pl-8 md:ml-4 md:pl-12">
          {EXPERIENCE.map((job) => (
            <li key={job.role} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-6 -left-[calc(2rem+7px)] flex size-3.5 items-center justify-center rounded-full bg-primary shadow-[0_0_0_6px_rgb(139_92_246/0.15),0_0_20px_4px_rgb(139_92_246/0.5)] md:-left-[calc(3rem+7px)]"
              />
              <Reveal>
                <article className="gradient-border">
                  <div className="flex flex-col gap-6 rounded-[calc(var(--radius)-1px)] bg-surface p-6 md:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <span className="flex size-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                          <Briefcase className="size-5" aria-hidden="true" />
                        </span>
                        <div className="flex flex-col gap-1">
                          <h3 className="text-xl font-semibold text-foreground md:text-2xl">{job.role}</h3>
                          <p className="text-muted-foreground">{job.company}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-start gap-2 md:items-end">
                        <span className="flex items-center gap-1.5 rounded-full border border-cyan/40 bg-cyan/10 px-3 py-1 text-xs font-medium text-cyan">
                          <BadgeCheck className="size-3.5" aria-hidden="true" />
                          Internship
                        </span>
                        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                          <CalendarDays className="size-4" aria-hidden="true" />
                          {job.duration}
                        </span>
                      </div>
                    </div>
                    <ul className="grid gap-3 md:grid-cols-2">
                      {job.points.map((point, i) => (
                        <li key={point}>
                          <Reveal
                            delay={0.1 + i * 0.07}
                            className="flex h-full gap-3 rounded-xl border border-border bg-background/50 p-4 text-sm leading-relaxed text-muted-foreground"
                          >
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                            {point}
                          </Reveal>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
