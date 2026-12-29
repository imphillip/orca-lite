import { LOCAL_EXECUTION_HOST_ID } from '#shared/execution-host/execution-host'
import type { PersistedState } from '#shared/orca-profiles/persisted-state-types'
import { createInitialFolderWorkspaceState } from '#shared/orca-profiles/initial-folder-workspace-state'
import type { Repo } from '#shared/repository/repo-types'
import { getRepoMainWorktreeId } from '#shared/worktree/id'
import { getProjectHostSetupWorktreeMeta } from '#shared/project/host-setup/project-host-setup-lookup'
import { migrateLegacyWorktreeMetadata } from '../worktree-metadata/worktree-identity-metadata-migration'
import { mergeWorktreeMetaForWrite } from '../worktree-metadata/worktree-meta-write-normalization'

export function withLiteDesktopDefaults(state: PersistedState): PersistedState {
  return {
    ...state,
    settings: { ...state.settings, agentDefaultSurface: 'chat' },
    onboarding: {
      ...state.onboarding,
      closedAt: Date.now(),
      outcome: 'dismissed',
      checklist: { ...state.onboarding.checklist, dismissed: true }
    },
    ui: { ...state.ui, setupGuideSidebarDismissed: true }
  }
}

export function createInitialHomeWorkspaceState(state: PersistedState, repo: Repo): PersistedState {
  const initial = withLiteDesktopDefaults(createInitialFolderWorkspaceState(state, repo))
  const worktreeId = getRepoMainWorktreeId(repo)
  initial.worktreeMetaByIdentity = { ...state.worktreeMetaByIdentity }
  initial.worktreeIdentityAliases = { ...state.worktreeIdentityAliases }
  initial.worktreeMeta = {
    ...state.worktreeMeta,
    [worktreeId]: mergeWorktreeMetaForWrite(undefined, {
      ...getProjectHostSetupWorktreeMeta(initial.projectHostSetups, repo),
      displayName: 'My Workspace',
      lastActivityAt: Date.now()
    })
  }
  migrateLegacyWorktreeMetadata(initial, worktreeId, LOCAL_EXECUTION_HOST_ID)
  return initial
}
