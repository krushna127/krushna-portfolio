import {
  BarChart3,
  Binary,
  BookOpen,
  BrainCircuit,
  Braces,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileSpreadsheet,
  GitBranch,
  Grid3x3,
  Layers,
  LineChart,
  Network,
  NotebookPen,
  PieChart,
  ScanSearch,
  Server,
  Sigma,
  Sparkles,
  Table2,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { SKILL_GROUPS } from '@/lib/data'
import { Reveal, SectionHeading, TiltCard } from './motion'

const GROUP_ICONS: Record<string, LucideIcon> = {
  code: Code2,
  library: Layers,
  wrench: Wrench,
  brain: BrainCircuit,
}

const SKILL_ICONS: Record<string, LucideIcon> = {
  Python: Braces,
  SQL: Database,
  'C++': Cpu,
  Java: Coffee,
  Pandas: Table2,
  NumPy: Grid3x3,
  Seaborn: LineChart,
  'Scikit-learn': Sigma,
  TensorFlow: Network,
  'Jupyter Notebook': NotebookPen,
  Git: GitBranch,
  'Power BI': BarChart3,
  Excel: FileSpreadsheet,
  Tableau: PieChart,
  FastAPI: Zap,
  'Data Preprocessing': Binary,
  'Exploratory Data Analysis': ScanSearch,
  'Machine Learning': Sparkles,
  'API Development': Server,
}

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 bg-surface/40 py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <SectionHeading
          eyebrow="Toolkit"
          title="Technical Skills"
          description="The languages, libraries and tools I use to clean data, explore it, model it and serve it."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, gi) => {
            const GroupIcon = GROUP_ICONS[group.icon] ?? BookOpen
            return (
              <Reveal key={group.title} delay={gi * 0.08}>
                <TiltCard max={5} className="glass h-full rounded-2xl">
                  <div className="flex h-full flex-col gap-6 p-6 md:p-7">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold text-foreground">{group.title}</h3>
                      <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                        <GroupIcon className="size-5" aria-hidden="true" />
                      </span>
                    </div>
                    <ul className="flex flex-wrap gap-2.5">
                      {group.items.map((skill) => {
                        const Icon = SKILL_ICONS[skill] ?? Code2
                        return (
                          <li
                            key={skill}
                            className="flex items-center gap-2 rounded-xl border border-border bg-background/60 px-3.5 py-2 text-sm text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/50 hover:shadow-[0_0_20px_-6px_rgb(34_211_238/0.6)]"
                          >
                            <Icon className="size-4 text-cyan" aria-hidden="true" />
                            {skill}
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
