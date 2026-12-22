import { BrainCircuit, Calendar, GraduationCap, Landmark, MapPin, UserRound } from 'lucide-react'
import { PROFILE } from '@/lib/data'
import { Reveal, SectionHeading, TiltCard } from './motion'

const PROFILE_ROWS = [
  { icon: UserRound, label: 'Name', value: PROFILE.fullName },
  { icon: MapPin, label: 'Location', value: PROFILE.location },
  { icon: GraduationCap, label: 'Education', value: 'B.E. Computer Engineering' },
  { icon: Landmark, label: 'University', value: 'SPPU' },
  { icon: Calendar, label: 'Graduation', value: '2027' },
  { icon: BrainCircuit, label: 'Focus', value: 'Data Science and AI' },
]

const PIPELINE = ['Raw data', 'Preprocessing', 'EDA', 'Modelling', 'API']

export function About() {
  return (
    <section id="about" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <SectionHeading eyebrow="Who I am" title="About Me" />

        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr]">
          <Reveal className="flex flex-col gap-5 text-pretty leading-relaxed text-muted-foreground md:text-lg">
            <p>
              {"I'm "}
              <span className="text-foreground">{PROFILE.fullName}</span>, a Computer Engineering student at MES Wadia
              College of Engineering, Pune, affiliated with Savitribai Phule Pune University.
            </p>
            <p>
              I am passionate about Data Science, Machine Learning, Python development and building intelligent
              applications. I have practical experience in data preprocessing, exploratory data analysis, predictive
              modelling and backend API development using FastAPI.
            </p>
            <p>
              I enjoy transforming raw data into meaningful insights and developing practical technology solutions. I
              am also exploring advanced AI concepts, including Large Language Models and retrieval-based systems.
            </p>

            <div className="glass mt-4 flex flex-col gap-4 rounded-2xl p-5">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-cyan">How I work with data</span>
              <ol className="flex flex-wrap items-center gap-2">
                {PIPELINE.map((step, i) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm text-foreground">
                      {step}
                    </span>
                    {i < PIPELINE.length - 1 && (
                      <span className="h-px w-4 bg-gradient-to-r from-primary to-cyan" aria-hidden="true" />
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <TiltCard className="gradient-border">
              <div className="flex flex-col gap-6 rounded-[calc(var(--radius)-1px)] bg-surface p-6 md:p-8">
                <div className="flex items-center gap-4">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-cyan font-heading text-xl font-bold text-primary-foreground">
                    KB
                  </div>
                  <div className="flex flex-col">
                    <span className="font-heading text-lg font-semibold text-foreground">Krushna Bhutare</span>
                    <span className="text-sm text-muted-foreground">Data Science and ML</span>
                  </div>
                </div>
                <dl className="flex flex-col divide-y divide-border">
                  {PROFILE_ROWS.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center justify-between gap-4 py-3">
                      <dt className="flex items-center gap-3 text-sm text-muted-foreground">
                        <Icon className="size-4 text-primary" aria-hidden="true" />
                        {label}
                      </dt>
                      <dd className="text-right text-sm font-medium text-foreground">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
