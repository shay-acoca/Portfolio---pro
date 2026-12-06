"use client"

import { motion } from "framer-motion"
import { Project } from "@/data/projects"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { ProjectComments } from "./project-comments"
import Image from "next/image"
import { useState } from "react"

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const { language } = useLanguage()
  const t = translations[language]
  const [active, setActive] = useState(0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl overflow-hidden hover:border-gray-700 transition-all duration-300 shadow-xl hover:shadow-2xl"
    >
      {/* Image */}
      <div className="relative overflow-hidden group h-48 md:h-56">
        <Image
          src={project.images[active]}
          alt={`${project.title} — ${t.projects.screenshot} ${active + 1}`}
          fill
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {project.images.length > 1 && (
          <div className="absolute bottom-2 right-2 flex gap-1.5 rounded-full bg-black/50 backdrop-blur-sm px-2 py-1.5">
            {project.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`${t.projects.screenshot} ${i + 1}`}
                aria-pressed={i === active}
                className={`h-2 rounded-full transition-all touch-manipulation ${i === active ? "w-5 bg-white" : "w-2 bg-white/50 hover:bg-white/80"}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-4 md:p-6">
        <div className="mb-3">
          <span className="text-[10px] md:text-xs font-medium text-gray-400 bg-gray-800 px-2 md:px-3 py-1 rounded-full">
            {typeof project.type === 'object' ? project.type[language] : project.type}
          </span>
        </div>

        <h3 className="text-lg md:text-xl font-bold text-white mb-2">
          {project.title}
        </h3>

        <p className="text-xs md:text-sm text-gray-400 mb-3 md:mb-4 line-clamp-2 leading-relaxed">
          {typeof project.description === 'object' ? project.description[language] : project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3 md:mb-4">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-[10px] md:text-xs px-1.5 md:px-2 py-0.5 md:py-1 bg-gray-800 text-gray-300 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-2 md:gap-3 mb-4 md:mb-6">
          {project.liveUrl && (
            <a
              href={project.launch ? `/launch/${project.launch}` : project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-3 py-2 md:px-4 md:py-2 bg-white hover:bg-gray-100 text-black text-xs md:text-sm font-medium rounded-lg transition-all text-center touch-manipulation active:scale-95"
            >
              {t.projects.liveDemo}
            </a>
          )}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-3 py-2 md:px-4 md:py-2 bg-gray-800 hover:bg-gray-700 text-white text-xs md:text-sm font-medium rounded-lg transition-all border border-gray-700 text-center touch-manipulation active:scale-95"
            >
              {t.projects.github}
            </a>
          ) : (
            <span className="flex-1 px-3 py-2 md:px-4 md:py-2 text-gray-500 text-[11px] md:text-xs font-medium rounded-lg border border-gray-800 text-center">
              {t.projects.privateCode}
            </span>
          )}
        </div>
        {project.launch && (
          <p className="-mt-2 md:-mt-4 mb-4 md:mb-6 text-[10px] md:text-[11px] text-gray-500">{t.projects.freeHosting}</p>
        )}

        <ProjectComments projectId={project.id} />
      </div>
    </motion.div>
  )
}
