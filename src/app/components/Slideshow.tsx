'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { FaChevronLeft, FaChevronRight, FaTimes, FaPause, FaPlay } from 'react-icons/fa'
import { slideshowImages } from '../lib/slideshow-images'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

const Slideshow = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Auto-advance slideshow
  useEffect(() => {
    if (!isAutoPlaying || isModalOpen || slideshowImages.length === 0) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slideshowImages.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, isModalOpen])

  const goToPrevious = useCallback(() => {
    setIsAutoPlaying(false)
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slideshowImages.length - 1 : prevIndex - 1
    )
  }, [])

  const goToNext = useCallback(() => {
    setIsAutoPlaying(false)
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slideshowImages.length)
  }, [])

  // keyboard nav while the modal is open
  useEffect(() => {
    if (!isModalOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false)
      if (e.key === 'ArrowLeft') goToPrevious()
      if (e.key === 'ArrowRight') goToNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isModalOpen, goToPrevious, goToNext])

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false)
    setCurrentIndex(index)
  }

  if (slideshowImages.length === 0) return null

  return (
    <section id='gallery' className='w-full px-6 sm:px-[10%] py-24 scroll-mt-20'>
      <div className='max-w-6xl mx-auto'>
        <SectionHeading
          index='02'
          slug='life_outside_the_editor'
          title='Gallery'
          blurb='proof that i go outside'
        />

        <Reveal>
          <div className='max-w-4xl mx-auto rounded-xl border border-line bg-surface shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden'>
            {/* window chrome */}
            <div className='flex items-center justify-between px-4 py-3 border-b border-line bg-card'>
              <div className='flex items-center gap-2'>
                <span className='w-3 h-3 rounded-full bg-[#e06c60]' />
                <span className='w-3 h-3 rounded-full bg-[#e8c4a0]' />
                <span className='w-3 h-3 rounded-full bg-sage' />
                <span className='ml-3 font-mono text-xs text-muted'>~/gallery/moments</span>
              </div>
              <span className='font-mono text-xs text-faint'>
                img_{String(currentIndex + 1).padStart(2, '0')} / {String(slideshowImages.length).padStart(2, '0')}
              </span>
            </div>

            {/* main viewer */}
            <div
              className='relative aspect-video group cursor-zoom-in bg-bg'
              onClick={() => setIsModalOpen(true)}
            >
              <Image
                src={slideshowImages[currentIndex].src}
                alt={slideshowImages[currentIndex].caption || `Gallery image ${currentIndex + 1}`}
                fill
                className='object-contain'
                priority
              />

              <button
                onClick={(e) => {
                  e.stopPropagation()
                  goToPrevious()
                }}
                className='absolute left-3 top-1/2 -translate-y-1/2 p-3 rounded-lg bg-bg/70 border border-line text-muted hover:text-sage hover:border-sage/60 opacity-0 group-hover:opacity-100 transition-all duration-300'
                aria-label='Previous image'
              >
                <FaChevronLeft />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation()
                  goToNext()
                }}
                className='absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-lg bg-bg/70 border border-line text-muted hover:text-sage hover:border-sage/60 opacity-0 group-hover:opacity-100 transition-all duration-300'
                aria-label='Next image'
              >
                <FaChevronRight />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setIsAutoPlaying(!isAutoPlaying)
                }}
                className='absolute bottom-3 right-3 flex items-center gap-2 font-mono text-xs px-3 py-2 rounded-lg bg-bg/70 border border-line text-muted hover:text-sage hover:border-sage/60 transition-all duration-300'
                aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
              >
                {isAutoPlaying ? <FaPause /> : <FaPlay />}
                {isAutoPlaying ? 'pause' : 'play'}
              </button>
            </div>

            {/* filmstrip + progress */}
            <div className='p-4 border-t border-line bg-card'>
              {slideshowImages[currentIndex].caption && (
                <p className='font-mono text-xs text-muted mb-3'>
                  {slideshowImages[currentIndex].caption}
                </p>
              )}
              <div className='flex gap-2 overflow-x-auto pb-1'>
                {slideshowImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`relative shrink-0 w-20 aspect-video rounded-md overflow-hidden bg-bg transition-all duration-300 ${
                      index === currentIndex
                        ? 'ring-2 ring-sage'
                        : 'opacity-45 hover:opacity-100'
                    }`}
                    aria-label={image.caption || `Go to image ${index + 1}`}
                    title={image.caption}
                  >
                    <Image src={image.src} alt='' fill className='object-cover' />
                  </button>
                ))}
              </div>
              <div className='mt-3 h-1 rounded-full bg-line overflow-hidden'>
                <div
                  className='h-full bg-sage transition-all duration-300'
                  style={{ width: `${((currentIndex + 1) / slideshowImages.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* fullscreen modal */}
      {isModalOpen && (
        <div
          className='fixed inset-0 z-100 bg-bg/95 backdrop-blur-sm flex items-center justify-center p-4'
          onClick={() => setIsModalOpen(false)}
        >
          <button
            onClick={() => setIsModalOpen(false)}
            className='absolute top-5 right-5 z-50 p-3 rounded-lg border border-line bg-card text-muted hover:text-sage hover:border-sage/60 transition-all duration-300'
            aria-label='Close fullscreen view'
          >
            <FaTimes className='text-xl' />
          </button>

          <div
            className='relative w-full h-full max-w-6xl max-h-[85vh]'
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={slideshowImages[currentIndex].src}
              alt={slideshowImages[currentIndex].caption || `Gallery image ${currentIndex + 1} — full view`}
              fill
              className='object-contain'
            />
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation()
              goToPrevious()
            }}
            className='absolute left-5 top-1/2 -translate-y-1/2 p-4 rounded-lg border border-line bg-card text-muted hover:text-sage hover:border-sage/60 transition-all duration-300'
            aria-label='Previous image'
          >
            <FaChevronLeft className='text-xl' />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              goToNext()
            }}
            className='absolute right-5 top-1/2 -translate-y-1/2 p-4 rounded-lg border border-line bg-card text-muted hover:text-sage hover:border-sage/60 transition-all duration-300'
            aria-label='Next image'
          >
            <FaChevronRight className='text-xl' />
          </button>

          {slideshowImages[currentIndex].caption && (
            <p
              className='absolute bottom-20 left-1/2 -translate-x-1/2 max-w-xl text-center font-mono text-sm text-ink px-4 py-2 rounded-lg border border-line bg-card'
              onClick={(e) => e.stopPropagation()}
            >
              {slideshowImages[currentIndex].caption}
            </p>
          )}

          <p
            className='absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-sm text-muted px-4 py-2 rounded-lg border border-line bg-card'
            onClick={(e) => e.stopPropagation()}
          >
            img_{String(currentIndex + 1).padStart(2, '0')} / {String(slideshowImages.length).padStart(2, '0')}
            <span className='text-faint ml-3 hidden sm:inline'>← → esc</span>
          </p>
        </div>
      )}
    </section>
  )
}

export default Slideshow
