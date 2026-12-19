import Link from 'next/link'
import { formatDate, getBlogPosts } from 'app/blog/utils'

export function BlogPosts() {
  let allProjects = [
    {
      "Name": "Protato - Video Game",
      "URL": "https://github.com/JAC-CS-Game-Programming-F25/project-tristan",
      "Date": "2025-12-14"
    },
    {
      "Name": "PokeBrawl - Video Game",
      "URL": "https://github.com/Tristoon1/FinalProject-WEB",
      "Date": "2024-12-24"
    },
    {
      "Name": "HomeBudget - Helpful App",
      "URL": "https://github.com/Tristoon1/HomeBudget-AOT-Team",
      "Date": "2025-05-22"
    }
  ]

  return (
    <div>
      {allProjects
        .map((project) => (
          <Link
            key={project.Name}
            className="flex flex-col space-y-1 mb-4"
            href={`${project.URL}`}
          >
            <div className="w-full flex flex-col md:flex-row space-x-0 md:space-x-2">
              <p className="text-neutral-600 dark:text-neutral-400 w-[100px] tabular-nums">
                {formatDate(project.Date, false)}
              </p>
              <p className="text-neutral-900 dark:text-neutral-100 tracking-tight">
                {project.Name}
              </p>
            </div>
          </Link>
        ))}
    </div>
  )
}
