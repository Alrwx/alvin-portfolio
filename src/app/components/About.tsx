'use client'

import { useState } from 'react'
import Image from 'next/image'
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
                I study computer science at the <span className='text-ink'>University of Florida</span>,
                with a minor in electrical engineering and an AI certificate. I got into programming
                because I liked building things people actually use, and that hasn&apos;t changed.
              </p>
              <p>
                Most of my work is on <span className='text-ink'>infrastructure</span>, and lately
                that means <span className='text-sage'>AI infrastructure</span>. This past summer at
                IBM I built RAG agents along with the retrieval, evaluation, and CI/CD pipelines that
                run them on OpenShift and EKS. Next summer I&apos;ll be interning
                at <span className='text-ink'>Datadog</span> in New York.
              </p>
              <p>
                Outside of code I&apos;m into <span className='text-ink'>MMA</span>: I keep up
                with the <span className='text-ink'>UFC</span> and like
                <span className='text-ink'> Muay Thai</span>. I&apos;m also a big
                <span className='text-ink'> One Piece</span> fan and like shooting
                <span className='text-ink'> pool</span>. If you want to talk about fights, One Piece
                theories, or something you&apos;re building, reach out.
              </p>
            </div>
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
