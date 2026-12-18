import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FaGithub, FaYoutube } from 'react-icons/fa'
import { FiArrowUpRight } from 'react-icons/fi'
import { workData } from '../assets/assets'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

const Projects = () => {
  return (
    <section id='projects' className='w-full px-6 sm:px-[10%] py-24 scroll-mt-20'>
      <div className='max-w-6xl mx-auto'>
        <SectionHeading
          index='03'
          slug='things_i_built'
          title='Projects'
          blurb="things i made somehow"
        />

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
          {workData.map((project, i) => (
            <Reveal key={project.title} delay={i * 120}>
              <article className='group h-full flex flex-col rounded-xl border border-line bg-card overflow-hidden hover:border-sage/60 hover:-translate-y-1.5 transition-all duration-300 hover:shadow-[0_16px_40px_rgba(0,0,0,0.45)]'>
                {/* thumbnail */}
                <div className='relative h-36 overflow-hidden border-b border-line'>
                  <Image
                    src={project.bgImage}
                    alt={project.title}
                    className='w-full h-full object-cover saturate-[0.85] group-hover:saturate-100 group-hover:scale-105 transition-all duration-500'
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-card/80 to-transparent' />
                </div>

                {/* body */}
                <div className='flex flex-col flex-1 p-4'>
                  <p className='font-mono text-xs text-faint mb-1'>proj_{String(i + 1).padStart(2, '0')}</p>
                  <h3 className='font-display text-lg font-semibold leading-snug text-ink group-hover:text-sage-bright transition-colors duration-300'>
                    {project.title}
                  </h3>
                  <p className='text-[13px] text-muted mt-2 leading-relaxed flex-1 line-clamp-4' title={project.description}>{project.description}</p>

                  {/* stack tags */}
                  <div className='flex flex-wrap gap-1 mt-3'>
                    {project.stack.split(',').map((tech) => (
                      <span
                        key={tech}
                        className='font-mono text-[10px] px-1.5 py-0.5 rounded-md border border-line text-muted group-hover:border-sage/40 transition-colors duration-300'
                      >
                        {tech.trim()}
                      </span>
                    ))}
                  </div>

                  {/* links */}
                  <div className='flex items-center gap-4 mt-4 pt-3 border-t border-line'>
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='flex items-center gap-1.5 font-mono text-xs text-muted hover:text-sage transition-colors'
                      >
                        <FaGithub /> source
                      </a>
                    )}
                    {project.demoLink && project.demoLink.startsWith('http') && (
                      <a
                        href={project.demoLink}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='flex items-center gap-1.5 font-mono text-xs text-muted hover:text-sage transition-colors'
                      >
                        {project.demoLink.includes('youtube') ? <FaYoutube /> : <FiArrowUpRight />} demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className='flex justify-center mt-12'>
            <Link
              href='/projects'
              className='group font-mono text-sm text-muted hover:text-sage border border-line hover:border-sage/60 rounded-lg px-6 py-3 transition-all duration-300'
            >
              ls ./all-projects <span className='inline-block group-hover:translate-x-1 transition-transform duration-300'>→</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Projects
