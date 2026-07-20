import React from 'react'
import Image from 'next/image'
import { FiArrowUpRight } from 'react-icons/fi'
import { ExperienceData } from '../assets/assets'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

const renderWithHighlights = (text: string, highlights: string[] = []) => {
  if (!highlights.length) return text
  const escaped = highlights.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi')

  return text.split(regex).map((part, index) => {
    const isMatch = highlights.some((h) => h.toLowerCase() === part.toLowerCase())
    return isMatch ? (
      <span key={index} className='text-sage-bright'>
        {part}
      </span>
    ) : (
      <span key={index}>{part}</span>
    )
  })
}

const Experience = () => {
  return (
    <section id='experience' className='w-full px-6 sm:px-[10%] py-24 scroll-mt-20'>
      <div className='max-w-6xl mx-auto'>
        <SectionHeading
          index='04'
          slug='git_log_--work'
          title='Experience'
          blurb='the places that somehow let me on the team'
        />

        <ol className='relative ml-2 border-l border-line max-w-3xl'>
          {ExperienceData.map((item, i) => {
            const current = item.date.toLowerCase().includes('present')
            return (
              <Reveal key={`${item.title}-${i}`} delay={i * 120}>
                <li className='relative pl-10 pb-14 last:pb-2'>
                  {/* timeline node */}
                  <span
                    className={`absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-bg ${
                      current ? 'bg-sage animate-pulse-dot' : 'bg-line-bright'
                    }`}
                  />

                  <p className='font-mono text-xs text-faint mb-2'>
                    {item.date}
                    {current && <span className='text-sage ml-2'>● active</span>}
                  </p>

                  <div className='group rounded-xl border border-line bg-card p-6 hover:border-sage/60 hover:bg-card-hover transition-all duration-300'>
                    <div className='flex items-start justify-between gap-4 flex-wrap'>
                      <div className='flex items-start gap-4'>
                        {item.image && (
                          <Image
                            src={item.image}
                            alt={`${item.title} logo`}
                            className='w-11 h-11 rounded-lg object-cover border border-line shrink-0'
                          />
                        )}
                        <div>
                          <h3 className='font-display text-xl font-semibold text-ink'>{item.title}</h3>
                          <p className='font-mono text-sm text-sage mt-1'>
                            {item.role} <span className='text-faint'>// {item.type}</span>
                          </p>
                        </div>
                      </div>
                      {item.linkedIn && (
                        <a
                          href={item.linkedIn}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='flex items-center gap-1 font-mono text-xs text-muted hover:text-sage border border-line hover:border-sage/60 rounded-md px-3 py-1.5 transition-all duration-300'
                        >
                          linkedin <FiArrowUpRight />
                        </a>
                      )}
                    </div>
                    <p className='mt-4 text-muted leading-relaxed'>
                      {renderWithHighlights(item.description, item.highlights)}
                    </p>
                  </div>
                </li>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default Experience
