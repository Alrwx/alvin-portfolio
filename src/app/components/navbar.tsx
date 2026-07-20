'use client'

import React, { useEffect, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'

const NAV_ITEMS = [
  { id: 'about', label: 'about', index: '01' },
  { id: 'gallery', label: 'gallery', index: '02' },
  { id: 'projects', label: 'projects', index: '03' },
  { id: 'experience', label: 'experience', index: '04' },
  { id: 'leadership', label: 'leadership', index: '05' },
  { id: 'terminal', label: 'terminal', index: '06' },
]

const Navbar = () => {
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // scroll-spy: highlight the section currently in view
  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    )
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-bg/85 backdrop-blur-md border-line'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className='flex items-center justify-between px-6 sm:px-[6%] py-4'>
        {/* prompt-style logo */}
        <a href='#top' className='font-mono text-sm text-ink group'>
          <span className='text-sage'>alvin</span>
          <span className='text-faint'>@</span>
          <span className='text-muted'>portfolio</span>
          <span className='text-faint'>:~$</span>
          <span className='inline-block w-2 h-4 ml-1 bg-sage align-middle animate-blink' />
        </a>

        {/* desktop links */}
        <ul className='hidden lg:flex items-center gap-7'>
          {NAV_ITEMS.map(({ id, label, index }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`font-mono text-sm transition-colors duration-200 hover:text-sage-bright ${
                  active === id ? 'text-sage' : 'text-muted'
                }`}
              >
                <span className='text-faint mr-1'>{index}.</span>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className='flex items-center gap-4'>
          {/* status pill */}
          <a
            href='mailto:alvinacabe@gmail.com'
            className='hidden sm:flex items-center gap-2 font-mono text-xs px-4 py-2 rounded-full border border-line text-muted hover:border-sage hover:text-sage transition-colors duration-200'
          >
            <span className='w-2 h-2 rounded-full bg-sage animate-pulse-dot' />
            open_to_work
          </a>

          <button
            className='lg:hidden text-ink text-2xl'
            onClick={() => setMenuOpen(true)}
            aria-label='Open menu'
          >
            <FiMenu />
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className='absolute inset-0 bg-black/60' onClick={() => setMenuOpen(false)} />
        <div
          className={`absolute right-0 top-0 bottom-0 w-72 bg-surface border-l border-line p-8 pt-20 transition-transform duration-300 ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <button
            className='absolute top-6 right-6 text-ink text-2xl'
            onClick={() => setMenuOpen(false)}
            aria-label='Close menu'
          >
            <FiX />
          </button>
          <ul className='flex flex-col gap-6'>
            {NAV_ITEMS.map(({ id, label, index }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className='font-mono text-lg text-muted hover:text-sage transition-colors'
                >
                  <span className='text-faint mr-2'>{index}.</span>
                  {label}
                </a>
              </li>
            ))}
            <li className='pt-4 border-t border-line'>
              <a
                href='mailto:alvinacabe@gmail.com'
                className='font-mono text-lg text-sage'
                onClick={() => setMenuOpen(false)}
              >
                contact →
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
