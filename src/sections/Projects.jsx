import { useRef } from 'react'
import { useScroll } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import FolderProject from '../components/FolderProject'
import { projects } from '../data/projects'

/**
 * Featured projects as a stack of file folders. Each folder is sticky, so
 * scrolling slides the next one up over the last, like the reference site.
 * Projects come from src/data/projects.js.
 */
export default function Projects({ onShowOnCanvas }) {
  const stackRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] })

  return (
    <section id="projects" className="px-4 pt-24 md:px-8 md:pt-32">
      <div className="mx-auto max-w-[1520px]">
        <SectionHeading
          index="03"
          label="Featured works"
          kicker="explore my work!"
          title="Things I've built."
          intro="A few projects from the stack I work across: interfaces, APIs and the data behind them. Keep scrolling to flip through the folders."
        />

        {projects.length === 0 ? (
          <p className="my-16 rounded-[28px] border border-dashed border-ink/20 p-10 text-center font-mono text-sm text-muted">
            Projects are on their way. Add them in src/data/projects.js.
          </p>
        ) : (
          <div ref={stackRef} className="relative">
            {projects.map((project, i) => (
              <FolderProject
                key={project.id}
                project={project}
                index={i}
                total={projects.length}
                progress={scrollYProgress}
                onShowOnCanvas={onShowOnCanvas}
              />
            ))}
            {/* lets the last folder settle into the stack before the section ends */}
            <div aria-hidden="true" className="h-[30vh]" />
          </div>
        )}
      </div>
    </section>
  )
}
