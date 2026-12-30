import type { ProjectGroup } from '#shared/project/groups/project-group-types'

export const showProjectGroups = false

// Folder workspaces use their parent folder as a project group.
export function visibleProjectGroups(groups: readonly ProjectGroup[]): ProjectGroup[] {
  return groups.filter((group) => showProjectGroups || group.parentPath !== null)
}
