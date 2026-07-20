import React from 'react'

interface SectionHeadingProps {
  index: string
  slug: string
  title: string
  blurb?: string
}

/** Numbered section header: `01. ◆ about_me` + big title + rule line. */
const SectionHeading = ({ index, slug, title, blurb }: SectionHeadingProps) => {
  return (
    <div className='mb-14'>
      <p className='font-mono text-sm text-sage mb-3 flex items-center gap-3'>
        <span>{index}.</span>
        <span className='text-faint'>◆</span>
        <span className='text-muted'>{slug}</span>
      </p>
      <div className='flex items-center gap-6'>
        <h2 className='font-display text-4xl sm:text-5xl font-semibold tracking-tight'>{title}</h2>
        <div className='hidden sm:block h-px flex-1 bg-line' />
      </div>
      {blurb && <p className='mt-4 max-w-2xl text-muted'>{blurb}</p>}
    </div>
  )
}

export default SectionHeading
