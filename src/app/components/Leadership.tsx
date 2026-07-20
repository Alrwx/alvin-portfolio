import React from 'react'
import Image from 'next/image'
import { LeadershipData } from '../assets/assets'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

const Leadership = () => {
  return (
    <section id='leadership' className='w-full px-6 sm:px-[10%] py-24 scroll-mt-20'>
      <div className='max-w-6xl mx-auto'>
        <SectionHeading
          index='05'
          slug='beyond_the_ide'
          title='Leadership'
          blurb='things that i do to pretend i touch grass'
        />

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
          {LeadershipData.map((item, i) => (
            <Reveal key={`${item.organization}-${item.role}`} delay={(i % 3) * 100}>
              <article className='group h-full rounded-xl border border-line bg-card p-6 hover:border-sage/60 hover:bg-card-hover hover:-translate-y-1 transition-all duration-300'>
                <div className='flex items-center justify-between gap-3 mb-4'>
                  <span className='font-mono text-xs text-faint'>org_{String(i + 1).padStart(2, '0')}</span>
                  <span className='font-mono text-[11px] text-faint border border-line rounded-md px-2 py-0.5 group-hover:border-sage/40 group-hover:text-muted transition-colors duration-300'>
                    {item.dates}
                  </span>
                </div>
                {item.image && (
                  <Image
                    src={item.image}
                    alt={`${item.organization} logo`}
                    className='w-10 h-10 rounded-lg object-cover border border-line mb-3'
                  />
                )}
                <h3 className='font-display text-lg font-semibold text-ink leading-snug'>
                  {item.organization}
                </h3>
                <p className='font-mono text-sm text-sage mt-1 mb-4'>{item.role}</p>
                <p className='text-sm text-muted leading-relaxed'>{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Leadership
