import React from 'react'
import Link from 'next/link'
import { FaGithub, FaYoutube } from 'react-icons/fa'
import { FiArrowUpRight, FiArrowLeft } from 'react-icons/fi'

interface Project {
  title: string
  description: string
  technologies: string[]
  githubLink: string
  demoLink: string
}

const projects: Project[] = [
  {
    title: 'Cadence: Mixed Reality Speech Assistant',
    description: 'Meta Quest 3S app that lets people who lost their speech talk again in their own cloned voice (Qwen3-TTS). A Go WebSocket gateway pairs each headset with a phone and drives a 6-state conversation machine, streaming 16 kHz audio to Whisper with speculative Gemma calls on 400 ms-debounced partials to cut latency',
    technologies: ['Go', 'TypeScript', 'WebXR', 'Python', 'FastAPI', 'SQLite', 'WebSockets'],
    githubLink: 'https://github.com/Alrwx/Cadence',
    demoLink: '',
  },
  {
    title: 'ClearPath',
    description: 'Accessibility-first UF campus navigation for mobility-aid users and riders, designed from 8 student interviews. Built the Go routing service (A* over an in-memory campus graph with per-mode cost functions for wheelchairs, walking aids, and riders, routing around live barriers and broken elevators, plus an endpoint that flags when a new alert hits a route in progress) and the Supabase data layer: RLS policies, trust RPCs so no single user can keep an alert alive, storage policies, and campus graph validation',
    technologies: ['Go', 'TypeScript', 'Expo', 'React Native', 'Supabase', 'PostGIS', 'Clerk'],
    githubLink: 'https://github.com/PaoloAJ/ClearPath',
    demoLink: '',
  },
  {
    title: 'TL;DR: Course Manager',
    description: 'AI syllabus parser (98% accuracy across 40+ syllabi) that automates dashboards and .ics calendar exports, scaled to 200+ courses with caching that cut redundant API calls by 70%, plus a context-aware chatbot and review board',
    technologies: ['Next.js', 'React', 'Supabase', 'Python', 'TypeScript', 'GeminiAPI'],
    githubLink: 'https://github.com/PaoloAJ/SwampHacks-26',
    demoLink: 'https://devpost.com/software/tldr-y4v2ha',
  },
  {
    title: 'Taskmate',
    description: 'Secure, real-time social productivity platform for college students with .edu verification, DynamoDB/S3 architecture, and an AWS Amplify admin dashboard with RBAC',
    technologies: ['Next.js', 'AWS', 'JavaScript', 'React'],
    githubLink: 'https://github.com/PaoloAJ/TaskMate',
    demoLink: '',
  },
  {
    title: 'MovieMatcher',
    description: 'High performance movie recommendation app using collaborative filtering',
    technologies: ['Flask', 'React', 'C++'],
    githubLink: 'https://github.com/Alrwx/Project-3---Movie-Matcher',
    demoLink: 'https://www.youtube.com/watch?v=fMej5pbPSQ',
  },
  {
    title: 'Real-Time Hardware Audio Synthesizer',
    description: 'Real-time synthesizer on an ATXmega128A1U mapping USART keyboard input to 12 notes across octaves; a 4-channel DMA controller streams wave LUTs to the DAC off-CPU, with sine / exponential-decay modes held to sub-2% frequency variance',
    technologies: ['C', 'AVR Assembly', 'DMA', 'DAC'],
    githubLink: 'https://github.com/Alrwx/Audio-Synthesizer-',
    demoLink: '',
  },
  {
    title: 'MineSweeper',
    description: 'Classic MineSweeper implementation with 3 difficulty levels, debug mode, flags, and recursive reveals.',
    technologies: ['C++', 'SFML'],
    githubLink: 'https://github.com/Alrwx/Minesweeper',
    demoLink: '',
  },
  {
    title: 'Whackamole',
    description: 'Fun arcade-style game implementation',
    technologies: ['Python', 'Pygame'],
    githubLink: 'https://github.com/Alrwx/Whackamole',
    demoLink: '',
  },
  {
    title: 'Sudoku',
    description: 'Interactive Sudoku puzzle game with solver functionality',
    technologies: ['Python', 'Pygame'],
    githubLink: 'https://github.com/PaoloAJ/Sudoku',
    demoLink: 'https://www.youtube.com/watch?v=AfeQyrh4t5k',
  },
]

const ProjectsPage = () => {
  return (
    <>
    {/* sticky top bar — always a way back home */}
    <nav className='fixed top-0 inset-x-0 z-40 bg-bg/85 backdrop-blur-md border-b border-line'>
      <div className='flex items-center justify-between px-6 sm:px-[6%] py-4'>
        <Link href='/' className='font-mono text-sm text-ink' aria-label='Go to home page'>
          <span className='text-sage'>alvin</span>
          <span className='text-faint'>@</span>
          <span className='text-muted'>portfolio</span>
          <span className='text-faint'>:~/projects$</span>
          <span className='inline-block w-2 h-4 ml-1 bg-sage align-middle animate-blink' />
        </Link>
        <Link
          href='/#projects'
          className='group flex items-center gap-2 font-mono text-sm text-muted hover:text-sage border border-line hover:border-sage/60 rounded-lg px-4 py-2 transition-all duration-200'
        >
          <FiArrowLeft className='group-hover:-translate-x-0.5 transition-transform duration-200' />
          <span>cd ../home</span>
        </Link>
      </div>
    </nav>

    <main className='w-full min-h-screen px-6 sm:px-[10%] pt-28 pb-20'>
      <div className='max-w-6xl mx-auto'>
        <div className='mt-4 mb-14'>
          <p className='font-mono text-sm text-sage mb-3 flex items-center gap-3'>
            <span>~/projects</span>
            <span className='text-faint'>◆</span>
            <span className='text-muted'>ls -la --all</span>
          </p>
          <div className='flex items-center gap-6'>
            <h1 className='font-display text-4xl sm:text-5xl font-semibold tracking-tight'>
              All Projects
            </h1>
            <div className='hidden sm:block h-px flex-1 bg-line' />
          </div>
          <p className='mt-4 max-w-2xl text-muted'>
            The full archive — from AI-powered tools to interactive games. {projects.length} entries and counting.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          {projects.map((project, i) => (
            <article
              key={project.title}
              className='group flex flex-col rounded-xl border border-line bg-card p-6 hover:border-sage/60 hover:bg-card-hover hover:-translate-y-1 transition-all duration-300'
            >
              <p className='font-mono text-xs text-faint mb-3'>proj_{String(i + 1).padStart(2, '0')}</p>

              <h2 className='font-display text-2xl font-semibold text-ink group-hover:text-sage-bright transition-colors duration-300'>
                {project.title}
              </h2>
              <p className='text-muted mt-2 leading-relaxed flex-1'>{project.description}</p>

              <div className='flex flex-wrap gap-1.5 mt-4'>
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className='font-mono text-[11px] px-2 py-1 rounded-md border border-line text-muted group-hover:border-sage/40 transition-colors duration-300'
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className='flex items-center gap-4 mt-5 pt-4 border-t border-line'>
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-center gap-1.5 font-mono text-xs text-muted hover:text-sage transition-colors'
                  >
                    <FaGithub /> source
                  </a>
                )}
                {project.demoLink && (
                  <a
                    href={project.demoLink}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-center gap-1.5 font-mono text-xs text-muted hover:text-sage transition-colors'
                  >
                    {project.demoLink.includes('youtube') ? <FaYoutube /> : <FiArrowUpRight />} demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className='flex justify-center mt-14'>
          <Link
            href='/#projects'
            className='group flex items-center gap-2 font-mono text-sm text-muted hover:text-sage border border-line hover:border-sage/60 rounded-lg px-6 py-3 transition-all duration-300'
          >
            <FiArrowLeft className='group-hover:-translate-x-1 transition-transform duration-300' />
            back to home
          </Link>
        </div>
      </div>
    </main>
    </>
  )
}

export default ProjectsPage
