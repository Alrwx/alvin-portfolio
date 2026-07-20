'use client'

import React, { useEffect, useRef } from 'react'

/** Soft sage spotlight that follows the cursor (desktop only). */
const CursorGlow = () => {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // skip on touch devices
    if (window.matchMedia('(hover: none)').matches) return

    let raf = 0
    const move = (e: MouseEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (glowRef.current) {
          glowRef.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`
        }
      })
    }
    window.addEventListener('mousemove', move)
    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={glowRef}
      aria-hidden
      className='pointer-events-none fixed left-0 top-0 -z-10 hidden h-[600px] w-[600px] rounded-full opacity-60 md:block'
      style={{
        background:
          'radial-gradient(circle, rgba(163,177,138,0.09) 0%, rgba(163,177,138,0.04) 40%, transparent 70%)',
      }}
    />
  )
}

export default CursorGlow
