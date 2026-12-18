'use client'

import React, { useEffect, useRef, useState } from 'react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

interface Line {
  type: 'input' | 'output'
  text: string
}

const FUN_FACTS = [
  "im an only child but i have a sister",
  "i broke my finger trying to do a backflip",
  "i got 9th place in a statewide competiton at Lockheed Martin",
  "i have the same birthday as Tom Brady",
  "i got 3rd place at a martial arts tournament",

]

const SANITY_MIN = 30
const SANITY_MAX = 100


const sanityStatus = (pct: number) => {
  if (pct > 70) return 'stable'
  if (pct > 45) return 'holding on'
  return 'send help'
}

const sanityBar = (pct: number) => {
  const filled = Math.round((pct / 100) * 10)
  return '█'.repeat(filled) + '░'.repeat(10 - filled)
}

const HELP_TEXT = [
  'available commands:',
  '',
  '  whoami        who is this guy?',
  '  projects      things I have built',
  '  experience    where I have worked',
  '  skills        languages & tools',
  '  contact       how to reach me',
  '  resume        open my resume (pdf)',
  '  funfact       something you did not need to know',
  '  sanity        run a diagnostic check',
  '  clear         wipe the screen',
]

const WELCOME: Line[] = [
  { type: 'output', text: 'alvin-cabe shell v2.0.26 — type `help` to get started' },
  { type: 'output', text: '' },
]

const Terminal = () => {
  const [lines, setLines] = useState<Line[]>(WELCOME)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [lines])

  const replaceLastLine = (text: string) => {
    setLines((prev) => {
      const next = [...prev]
      next[next.length - 1] = { type: 'output', text }
      return next
    })
  }

  const runSanityCheck = () => {
    setLines((prev) => [
      ...prev,
      { type: 'input', text: 'sanity' },
      { type: 'output', text: 'running diagnostics' },
    ])

    let tick = 0
    const interval = setInterval(() => {
      tick += 1
      replaceLastLine('running diagnostics' + '.'.repeat((tick % 3) + 1))
    }, 350)

    setTimeout(() => {
      clearInterval(interval)
      const pct = Math.floor(Math.random() * (SANITY_MAX - SANITY_MIN + 1)) + SANITY_MIN
      replaceLastLine(`sanity level: [${sanityBar(pct)}] ${pct}% — ${sanityStatus(pct)}`)
    }, 1300)
  }

  const run = (raw: string): string[] => {
    const cmd = raw.trim().toLowerCase()
    switch (cmd) {
      case 'help':
        return HELP_TEXT
      case 'whoami':
        return [
          'Alvin Cabe — CS @ University of Florida, EE minor.',
          'Backend, databases, system design. Not afraid of being',
          'lost — only of staying lost.',
        ]
      case 'about':
        return run('whoami')
      case 'projects':
        return [
          'Cadence        → Quest 3S app that speaks in your own cloned voice (Go, WebXR, FastAPI)',
          'ClearPath      → accessibility-first UF campus navigation (Go A* router, Supabase, Expo)',
          'TL;DR          → AI syllabus parser & course manager (Next.js, Supabase, Gemini)',
          'Taskmate       → social productivity app for students (Next.js, AWS, React)',
          'MovieMatcher   → movie recs from your favorites (Flask, C++)',
          '',
          'scroll up or visit /projects for the full list',
        ]
      case 'experience':
        return [
          'Datadog         SWE Intern      incoming, Summer 2027 (Manhattan, NY)',
          'IBM             FDE Intern      hybrid RAG agents for IBM Z, OpenShift + EKS + Jenkins',
          'UF ACM          Tech Lead       owned the backend, led team of 7, sub-100ms Postgres',
          'Debate Central  SWE Intern      FastAPI + Clerk JWT, Postgres RLS + RBAC',
          'Prepify AI      SWE Intern      adaptive learning, n8n pipelines',
        ]
      case 'skills':
        return [
          'languages : Python, C++, JS/TS, SQL, C, Java',
          'frameworks: React, Next.js, Node.js, Flask, Django, Tailwind, Jenkins, Cloudflare',
          'cloud/db  : AWS (S3, DynamoDB, EC2), Kubernetes (OpenShift, EKS), Supabase, Postgres, MongoDB, Docker',
          'ml        : NumPy, Pandas, Matplotlib, Seaborn, scikit-learn',
          'other     : system design, calisthenics, belaying (new!)',
        ]
      case 'contact':
      case 'socials':
        return [
          'email    : acabe2606@gmail.com',
          'github   : github.com/Alrwx',
          'linkedin : linkedin.com/in/alvin-cabe',
        ]
      case 'resume':
        window.open('/Alvin_Cabe_Resume.pdf', '_blank')
        return ['opening resume...']
      case 'funfact':
        return [FUN_FACTS[Math.floor(Math.random() * FUN_FACTS.length)]]
      case 'gator':
        return ['it\'s great to be a Florida Gator.', '(chomp chomp)']
      case 'sudo':
      case 'sudo rm -rf /':
        return ['nice try. this incident will be reported.']
      case 'ls':
        return ['about/  gallery/  projects/  experience/  leadership/  resume.pdf']
      case 'pwd':
        return ['/home/alvin/portfolio']
      case 'date':
        return [new Date().toString()]
      case 'clear':
        return []
      case 'gurt':
        return ['yo']
      case '9+10':
        return ['21']
      case 'chicken':
        return ['chicken jockey']
      case '':
        return []
      default:
        return [`command not found: ${cmd} — try \`help\``]
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const raw = input
    const cmd = raw.trim().toLowerCase()
    setInput('')
    setHistoryIndex(-1)
    if (raw.trim()) setHistory((h) => [raw, ...h])

    if (cmd === 'clear') {
      setLines([])
      return
    }
    if (cmd === 'sanity') {
      runSanityCheck()
      return
    }

    const output = run(raw)
    setLines((prev) => [
      ...prev,
      { type: 'input', text: raw },
      ...output.map((text) => ({ type: 'output' as const, text })),
    ])
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = Math.min(historyIndex + 1, history.length - 1)
      if (history[next]) {
        setHistoryIndex(next)
        setInput(history[next])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = historyIndex - 1
      setHistoryIndex(next)
      setInput(next >= 0 ? history[next] : '')
    }
  }

  return (
    <section id='terminal' className='w-full px-6 sm:px-[10%] py-24 scroll-mt-20'>
      <SectionHeading
        index='06'
        slug='talk_to_my_website'
        title='Terminal'
        blurb='This one actually works. Type help and poke around.'
      />

      <Reveal>
        <div
          className='max-w-3xl mx-auto rounded-xl border border-line bg-surface shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden cursor-text'
          onClick={() => inputRef.current?.focus()}
        >
          {/* window chrome */}
          <div className='flex items-center gap-2 px-4 py-3 border-b border-line bg-card'>
            <span className='w-3 h-3 rounded-full bg-[#e06c60]' />
            <span className='w-3 h-3 rounded-full bg-peach' />
            <span className='w-3 h-3 rounded-full bg-sage' />
            <span className='ml-3 font-mono text-xs text-muted'>alvin@portfolio: ~</span>
          </div>

          {/* scrollback */}
          <div ref={bodyRef} className='h-80 overflow-y-auto p-4 font-mono text-sm leading-6'>
            {lines.map((line, i) =>
              line.type === 'input' ? (
                <p key={i} className='text-ink'>
                  <span className='text-sage'>❯</span> {line.text}
                </p>
              ) : (
                <p key={i} className='text-muted whitespace-pre-wrap'>
                  {line.text || ' '}
                </p>
              )
            )}
            <form onSubmit={handleSubmit} className='flex items-center gap-2'>
              <span className='text-sage'>❯</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className='flex-1 bg-transparent outline-none text-ink caret-sage placeholder:text-faint'
                placeholder='type help...'
                spellCheck={false}
                autoComplete='off'
                aria-label='terminal input'
              />
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default Terminal
