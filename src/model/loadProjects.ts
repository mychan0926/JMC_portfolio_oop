import { Project, type ProjectInfo } from './Project'
import { MapProject } from './MapProject'
import { ProjectList } from './ProjectList'

export function loadProjects(infos: ProjectInfo[]) {
  const list = new ProjectList()
  for (const info of infos) {
    try {
      list.add(info.mapRooms ? new MapProject(info, info.mapRooms) : new Project(info))
    } catch (error) {
      console.error(error)
    }
  }
  return list
}
