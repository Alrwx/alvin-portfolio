'use client'

import React, { useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiMail, FiCopy, FiCheck } from 'react-icons/fi'

const EMAIL = 'alvinacabe@gmail.com'

const Footer = () => {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <footer className='w-full px-6 sm:px-[10%] pt-24 pb-10 border-t border-line'>
      <div className='max-w-6xl mx-auto'>
        {/* contact CTA */}
        <div className='text-center mb-16'>
          <p className='font-mono text-sm text-sage mb-4'>./get_in_touch.sh</p>
          <h2 className='font-display text-4xl sm:text-5xl font-semibold tracking-tight'>
            Let&apos;s build something<span className='text-sage'>.</span>
          </h2>
          <p className='text-muted max-w-xl mx-auto mt-5 leading-relaxed'>
            Open to internships, collabs, and good conversations. My inbox is a lot less
            intimidating than my commit history.
          </p>

          <div className='flex flex-wrap items-center justify-center gap-4 mt-9'>
            <a
              href={`mailto:${EMAIL}`}
              className='flex items-center gap-2 px-6 py-3 rounded-lg bg-sage text-bg font-medium hover:bg-sage-bright transition-colors duration-200'
            >
              <FiMail /> say hello
            </a>
            <button
              onClick={copyEmail}
              className='flex items-center gap-2 font-mono text-sm px-5 py-3 rounded-lg border border-line text-muted hover:text-sage hover:border-sage/60 transition-all duration-200'
              aria-label='Copy email address'
            >
              {copied ? <FiCheck className='text-sage' /> : <FiCopy />}
              {copied ? 'copied!' : EMAIL}
            </button>
          </div>

          <div className='flex items-center justify-center gap-5 mt-8'>
            <a
              href='https://github.com/Alrwx'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='GitHub'
              className='text-muted hover:text-sage hover:-translate-y-0.5 transition-all duration-200 text-xl'
            >
              <FaGithub />
            </a>
            <a
              href='https://www.linkedin.com/in/alvin-cabe/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='LinkedIn'
              className='text-muted hover:text-sage hover:-translate-y-0.5 transition-all duration-200 text-xl'
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* bottom bar */}
        <div className='flex flex-col sm:flex-row items-center justify-between gap-3 pt-8 border-t border-line font-mono text-xs text-faint'>
          <p>
            © {new Date().getFullYear()} Alvin Cabe <span className='text-sage'>·</span> designed
            & built from scratch
          </p>
          <p>
            next.js + tailwind + caffeine <span className='text-sage'>·</span> exit 0
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
