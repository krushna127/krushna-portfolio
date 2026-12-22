import { GraduationCap, School } from 'lucide-react'
import { EDUCATION } from '@/lib/data'
import { Reveal, SectionHeading } from './motion'

export function Education() {
  return (
    <section id="education" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <SectionHeading eyebrow="Academics" title="Education" />

        <ol className="relative grid gap-6 md:grid-cols-2">
          <span
            aria-hidden="true"
            className="absolute top-7 right-0 left-0 hidden h-px bg-gradient-to-r from-primary via-cyan to-transparent md:block"
          />
          {EDUCATION.map((edu, i) => {
            const Icon = i === 0 ? GraduationCap : School
            return (
              <li key={edu.degree} className="relative">
                <Reveal delay={i * 0.12} className="flex h-full flex-col gap-5">
                  <span className="relative z-10 flex size-14 items-center justify-center rounded-2xl border border-primary/40 bg-surface text-primary shadow-[0_0_30px_-6px_rgb(139_92_246/0.6)]">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <div className="glass flex flex-1 flex-col gap-3 rounded-2xl p-6 transition-colors hover:border-primary/40">
                    <span className="w-fit rounded-full bg-cyan/10 px-3 py-1 text-xs font-medium text-cyan">
                      {edu.period}
                    </span>
                    <h3 className="text-balance text-lg font-semibold text-foreground md:text-xl">{edu.degree}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{edu.school}</p>
                    {edu.board && <p className="text-sm leading-relaxed text-muted-foreground">{edu.board}</p>}
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
