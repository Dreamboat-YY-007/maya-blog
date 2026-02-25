// docs/.vitepress/theme/types/index.ts

export interface Post {
  title: string
  date: string
  tags?: string[]
  description?: string
  link: string
}

export interface ProjectCase {
  title: string
  techStack: string[]
  demoComponent?: string
  githubUrl?: string
  coverImage?: string
  description?: string
  link: string
}
