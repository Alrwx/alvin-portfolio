'use client'

import { useState } from 'react'
import Image from 'next/image'
import { FiCode, FiBookOpen, FiFolder } from 'react-icons/fi'
import { assets } from '../assets/assets'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

const STACK_PHOTOS = [
  { src: assets.user_image, alt: 'Alvin Cabe', file: 'alvin.jpeg', note: 'jacksonville event' },
  { src: assets.user_image_2, alt: 'Alvin outside of code', file: 'outside.jpeg', note: 'beautiful lake' },
]

const TILTS = [3, -6, 8, -10]
const SCALES = [1, 0.97, 0.94, 0.91]
const OPACITIES = [1, 0.75, 0.55, 0.4]

const CARDS = [
  {
    icon: FiCode,
    title: 'languages',
    description: 'Python, C++, JavaScript/TypeScript, SQL, C, Java, Go',
  },
  {
    icon: FiBookOpen,
    title: 'education',
    description: 'B.S. Computer Science @ UF, EE minor, AI certificate · May 2028',
  },
  {
    icon: FiFolder,
    title: 'focus',
    description: 'Backend & system design, plus growing AI/ML infrastructure work',
  },
]

const About = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const cyclePhoto = () => setActiveIndex((i) => (i + 1) % STACK_PHOTOS.length)
  const activePhoto = STACK_PHOTOS[activeIndex]

  return (
    <section id='about' className='w-full px-6 sm:px-[10%] py-24 scroll-mt-20'>
      <div className='max-w-6xl mx-auto'>
        <SectionHeading
          index='01'
          slug='about_me'
          title='About'
          blurb='it me'
        />

        <div className='grid lg:grid-cols-[1fr_auto] gap-14 items-start'>
          {/* left — the story */}
          <Reveal>
            <p className='font-mono text-sm text-faint mb-6'>$ cat about.md</p>
            <div className='space-y-5 text-muted leading-relaxed max-w-2xl'>
              <p>
                I&apos;m a Computer Science student at the{' '}
                <span className='text-ink'>University of Florida</span> who enjoys turning
                real-world problems into thoughtful software — shaped by a curiosity for{' '}
                <span className='text-sage'>AI</span>,{' '}
                <span className='text-sage'>design</span>, and how people actually
                interact with technology.
              </p>
              <p>
                Most of my time goes into <span className='text-ink'>backends and databases</span>:
                designing schemas, wiring up APIs, and figuring out why the query is slow.
                I like the parts of software you don&apos;t see but definitely feel. Lately
                that&apos;s expanded into <span className='text-sage'>AI/ML infrastructure</span> —
                building hybrid RAG agents and self-healing pipelines at IBM, and next summer I&apos;m
                heading to <span className='text-ink'>Datadog</span> as a software engineering intern.
              </p>
              <p>
                Outside of code I do calisthenics and recently got into{' '}
                <span className='text-ink'>rock climbing</span> — which, like debugging, is
                mostly about staying calm while stuck. I believe good conversations shape how
                we build, so feel free to reach out with questions or ideas.
              </p>
            </div>

            {/* info cards */}
            <ul className='grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 max-w-2xl'>
              {CARDS.map(({ icon: Icon, title, description }, i) => (
                <Reveal key={title} delay={i * 100}>
                  <li className='group h-full rounded-xl border border-line bg-card p-5 hover:border-sage/60 hover:bg-card-hover hover:-translate-y-1 transition-all duration-300'>
                    <Icon className='text-sage text-xl mb-3 group-hover:scale-110 transition-transform duration-300' />
                    <h3 className='font-mono text-sm text-ink mb-2'>{title}</h3>
                    <p className='text-sm text-muted leading-relaxed'>{description}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </Reveal>

          {/* right — stacked photos */}
          <Reveal delay={150} className='mx-auto lg:mx-0'>
            <div className='w-64 sm:w-72'>
              <div
                className='relative w-full aspect-[4/5] group cursor-pointer'
                onClick={cyclePhoto}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    cyclePhoto()
                  }
                }}
                role='button'
                tabIndex={0}
                aria-label={`Showing ${activePhoto.alt}. Click to view next photo.`}
              >
                {STACK_PHOTOS.map((photo, i) => {
                  const pos = (i - activeIndex + STACK_PHOTOS.length) % STACK_PHOTOS.length
                  const isFront = pos === 0
                  return (
                    <div
                      key={photo.file}
                      className={`absolute inset-0 rounded-xl border border-line overflow-hidden transition-all duration-500 ease-out ${
                        isFront
                          ? 'bg-surface p-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)]'
                          : 'bg-card'
                      }`}
                      style={{
                        transform: `rotate(${TILTS[pos]}deg) scale(${SCALES[pos]})`,
                        opacity: OPACITIES[pos],
                        zIndex: STACK_PHOTOS.length - pos,
                      }}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        className={`w-full h-full object-cover ${isFront ? 'rounded-lg' : ''}`}
                      />
                    </div>
                  )
                })}
              </div>

              {/* caption + nav */}
              <div className='flex items-center justify-between mt-3'>
                <p className='font-mono text-xs text-faint'>
                  {activePhoto.file} <span className='text-sage'>·</span> {activePhoto.note}
                </p>
                {STACK_PHOTOS.length > 1 && (
                  <div className='flex gap-1.5'>
                    {STACK_PHOTOS.map((photo, i) => (
                      <button
                        key={photo.file}
                        onClick={() => setActiveIndex(i)}
                        className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                          i === activeIndex ? 'bg-sage' : 'bg-line-bright hover:bg-sage/50'
                        }`}
                        aria-label={`View ${photo.alt}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default About
