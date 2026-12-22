'use client'

import dynamic from 'next/dynamic'
import { Component, useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, FileDown, MessageSquare } from 'lucide-react'
import { PROFILE, ROLES } from '@/lib/data'

const HeroScene = dynamic(() => import('./hero-scene'), {
  ssr: false,
  loading: () => <SceneFallback pulsing />,
})

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {}
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    // Skip software renderers: they're slow and often fail to create a real context.
    const opts = { failIfMajorPerformanceCaveat: true }
    const gl = (canvas.getContext('webgl2', opts) || canvas.getContext('webgl', opts)) as WebGLRenderingContext | null
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  } catch {
    return false
  }
}

function SceneFallback({ pulsing = false }: { pulsing?: boolean }) {
  return (
    <div className="relative flex size-full items-center justify-center" aria-hidden="true">
      <div className="absolute size-72 rounded-full border border-primary/25 md:size-96" />
      <div className="absolute size-52 rounded-full border border-dashed border-cyan/25 md:size-72" />
      <div className="absolute size-32 rounded-full border border-primary/30 md:size-44" />
      <div
        className={`size-20 rounded-full bg-primary/70 shadow-[0_0_80px_20px_rgb(139_92_246/0.45)] md:size-24 ${
          pulsing ? 'animate-pulse' : ''
        }`}
      />
    </div>
  )
}

function RotatingRole() {
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % ROLES.length), 2600)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="relative inline-flex h-[1.4em] items-center overflow-hidden align-bottom">
      <span className="sr-only">{ROLES.join(', ')}</span>
      <AnimatePresence mode="wait">
        <motion.span
          key={ROLES[index]}
          aria-hidden="true"
          initial={reduce ? { opacity: 0 } : { y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-cyan"
        >
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
      <span aria-hidden="true" className="ml-1 inline-block h-[1em] w-0.5 bg-cyan [animation:blink_1s_steps(1)_infinite]" />
    </span>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const [canRender3D, setCanRender3D] = useState<boolean | null>(null)

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px)').matches
    setCanRender3D(wide && !reduce && supportsWebGL())
  }, [reduce])

  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
  }

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-dvh items-center overflow-hidden bg-grid pt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgb(139_92_246/0.18),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-5 py-12 md:px-8 lg:grid-cols-[1.1fr_1fr] lg:py-0">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
          className="relative z-10 flex flex-col gap-5 xl:gap-6"
        >
          <motion.span
            variants={item}
            className="glass flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <span className="size-2 rounded-full bg-cyan shadow-[0_0_10px_2px_rgb(34_211_238/0.7)]" aria-hidden="true" />
            Open to internships and entry-level roles
          </motion.span>

          <motion.h1
            variants={item}
            className="text-balance text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl xl:text-7xl"
          >
            {"Hi, I'm "}
            <span className="bg-gradient-to-r from-primary to-cyan bg-clip-text text-transparent">Krushna Bhutare.</span>
          </motion.h1>

          <motion.p variants={item} className="font-heading text-xl font-medium text-foreground md:text-2xl">
            <RotatingRole />
          </motion.p>

          <motion.p variants={item} className="max-w-xl text-pretty leading-relaxed text-muted-foreground md:text-lg">
            I build intelligent, data-driven solutions by combining machine learning, data analysis and backend
            development. Passionate about solving real-world problems through technology and continuously exploring
            the future of AI.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="group flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[0_0_32px_-6px_rgb(139_92_246/0.8)] transition-transform hover:-translate-y-0.5"
            >
              Explore My Work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="glass flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-cyan/50"
            >
              <FileDown className="size-4" aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <MessageSquare className="size-4" aria-hidden="true" />
              {"Let's Connect"}
            </a>
          </motion.div>
        </motion.div>

        <div className="relative h-80 sm:h-96 lg:h-[600px]">
          {canRender3D === null ? <SceneFallback pulsing /> : canRender3D ? (
            <SceneBoundary fallback={<SceneFallback />}>
              <HeroScene />
            </SceneBoundary>
          ) : <SceneFallback />}
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground md:flex"
      >
        <span className="flex h-9 w-5 justify-center rounded-full border border-muted-foreground/50 pt-2">
          <span className="size-1 rounded-full bg-cyan [animation:scroll-dot_1.6s_ease-in-out_infinite]" />
        </span>
        Scroll
      </a>
    </section>
  )
}
