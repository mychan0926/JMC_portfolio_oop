import { Project } from './Project'

export class ProjectList {
  private projects: Project[] = []

  add(project: Project) {
    if (this.projects.some(item => item.id === project.id)) {
      throw new Error('이미 등록된 프로젝트입니다: ' + project.id)
    }
    this.projects.push(project)
  }

  getAll() {
    return [...this.projects]
  }

  getTags() {
    const tags: string[] = []
    for (const project of this.projects) {
      for (const tag of project.getTags()) {
        if (!tags.includes(tag)) tags.push(tag)
      }
    }
    return tags
  }

  size() {
    return this.projects.length
  }
}
