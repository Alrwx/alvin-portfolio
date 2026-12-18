'use client'

import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiDownload, FiArrowDown } from 'react-icons/fi'

const ROLES = [
  'incoming swe intern @ Datadog',
  'ex-fde intern @ IBM',
  'cs student @ UF',
  'sleep enjoyer',
  'one piece enjoyer',
  'pool shark (allegedly)',
  "'professional' debugger",
  'guy whos trying his best',
]

const MARQUEE_ITEMS = [
  'Python', 'TypeScript', 'Go', 'PostgreSQL', 'FastAPI', 'Next.js', 'C++',
  'Supabase', 'Docker', 'Kubernetes', 'AWS', 'OpenSearch', 'RAG',
]

/** Typewriter that cycles through ROLES. */
const useTypewriter = () => {
  const [text, setText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = ROLES[roleIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && text === '') {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % ROLES.length)
    } else {
      timeout = setTimeout(
        () => setText(current.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? 35 : 70
      )
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, roleIndex])

  return text
}

const Header = () => {
  const typed = useTypewriter()
  const [sanity, setSanity] = useState<number | null>(null)

  useEffect(() => {
    setSanity(Math.floor(Math.random() * (100 - 30 + 1)) + 30)
  }, [])

  return (
    <header id='top' className='relative min-h-screen flex flex-col justify-center px-6 sm:px-[10%] pt-28 pb-8'>
      <div className='grid lg:grid-cols-[1.2fr_1fr] gap-14 items-center w-full max-w-6xl mx-auto'>
        {/* left — intro */}
        <div>
          <p className='font-mono text-sage text-sm mb-6'>~/hello_world <span className='text-faint'>— hi, i'm</span></p>

          <h1 className='font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]'>
            alvin <span className='text-sage'>cabe</span>
            <span className='inline-block ml-2 animate-wiggle hover:animate-wiggle cursor-default'></span>
          </h1>

          <p className='font-mono text-lg sm:text-xl text-muted mt-5 h-7'>
            <span className='text-faint'></span> {typed}
            <span className='inline-block w-2.5 h-5 ml-1 bg-sage align-middle animate-blink' />
          </p>

          <p className='text-muted max-w-xl mt-7 leading-relaxed'>
            CS @ the University of Florida with an EE minor and AI certificate. I live by a
            simple philosophy:{' '}
            <span className='text-ink'>I'm not afraid of being lost, but of staying lost.</span>{' '}
            My goal is to work in an environment where nobody is left behind, to build something that can help us all.
          </p>

          <div className='flex flex-wrap items-center gap-4 mt-9'>
            <a
              href='/Alvin_Cabe_Resume.pdf'
              download='Alvin_Cabe_Resume.pdf'
              className='flex items-center gap-2 px-6 py-3 rounded-lg bg-sage text-bg font-medium hover:bg-sage-bright transition-colors duration-200'
            >
              <FiDownload /> resume.pdf
            </a>
            <a
              href='https://github.com/Alrwx'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='GitHub'
              className='p-3 rounded-lg border border-line text-muted hover:text-sage hover:border-sage hover:-translate-y-0.5 transition-all duration-200'
            >
              <FaGithub className='text-xl' />
            </a>
            <a
              href='https://www.linkedin.com/in/alvin-cabe/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='LinkedIn'
              className='p-3 rounded-lg border border-line text-muted hover:text-sage hover:border-sage hover:-translate-y-0.5 transition-all duration-200'
            >
              <FaLinkedin className='text-xl' />
            </a>
            <a href='#terminal' className='font-mono text-sm text-faint hover:text-sage transition-colors'>
              or try the terminal ↓
            </a>
          </div>
        </div>

        {/* right — identity.json */}
        <div className='hidden lg:block animate-float'>
          <div className='rounded-xl border border-line bg-surface shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden'>
            <div className='flex items-center gap-2 px-4 py-3 border-b border-line bg-card'>
              <span className='w-3 h-3 rounded-full bg-[#e06c60]' />
              <span className='w-3 h-3 rounded-full bg-[#e8c4a0]' />
              <span className='w-3 h-3 rounded-full bg-sage' />
              <span className='ml-3 font-mono text-xs text-muted'>identity.json</span>
            </div>
            <div className='p-5 font-mono text-[13px] leading-6'>
              <div className='flex items-center gap-4 mb-4'>
                <Image
                  src={assets.profile_img}
                  alt='Alvin Cabe'
                  className='w-16 h-16 rounded-lg object-cover border border-line'
                />
                <div>
                  <p className='text-ink font-semibold'>Alvin Cabe</p>
                  <p className='text-xs text-muted'>Gainesville, FL</p>
                </div>
              </div>
              <pre className='text-muted whitespace-pre-wrap'>
{`{
  `}<span className='text-sage'>&quot;role&quot;</span>{`: `}<span className='text-peach'>&quot;CS student @ UF&quot;</span>{`,
  `}<span className='text-sage'>&quot;focus&quot;</span>{`: [`}<span className='text-peach'>&quot;ai_infra&quot;</span>{`, `}<span className='text-peach'>&quot;infrastructure&quot;</span>{`,
            `}<span className='text-peach'>&quot;ci/cd&quot;</span>{`, `}<span className='text-peach'>&quot;rag_pipelines&quot;</span>{`],
  `}<span className='text-sage'>&quot;coords&quot;</span>{`: [`}<span className='text-sage-bright'>Gainesville, FL</span>{`, `}<span className='text-sage-bright'>Manhattan, NY</span>{`],
  `}<span className='text-sage'>&quot;status&quot;</span>{`: `}<span className='text-peach'>&quot;trying my best&quot;</span>{`,
  `}<span className='text-sage'>&quot;sanity&quot;</span>{`: `}<span className='text-sage-bright'>&quot;{sanity !== null ? `${sanity}%` : '...'}&quot;</span>{`
}`}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* skill marquee */}
      <div className='w-full max-w-6xl mx-auto mt-16 overflow-hidden border-y border-line py-3 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]'>
        <div className='flex w-max animate-marquee gap-8 font-mono text-sm text-faint'>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className='flex items-center gap-8'>
              {item} <span className='text-sage/50'>◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* scroll hint */}
      <a
        href='#about'
        className='absolute bottom-6 left-1/2 -translate-x-1/2 text-faint hover:text-sage transition-colors animate-float'
        aria-label='Scroll to about'
      >
        <FiArrowDown className='text-xl' />
      </a>
    </header>
  )
}

export default Header
