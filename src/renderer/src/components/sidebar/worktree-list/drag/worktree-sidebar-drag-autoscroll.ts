import { EDGE_ZONE_PX, START_SLACK_PX } from '@/lib/list-interaction/sidebar-drag-autoscroll'
export {
  getWorktreeSidebarDragAutoscroll,
  START_SLACK_PX
} from '@/lib/list-interaction/sidebar-drag-autoscroll'
import type { DraggedWorktreeCopies } from './dragged-worktree-copies'
import type { WorktreeDragGroup } from './worktree-manual-order'
import type { WorktreeDragUnitGroup } from './worktree-drag-units'
import type {
  WorktreeSidebarDragGrab,
  WorktreeSidebarDropAnchor
} from './worktree-sidebar-drag-geometry'

const START_SCROLL_PX = 40
const DROP_BOUNDS_PADDING_PX = 8

export type DragStart = { y: number; scrollTop: number; scrolled: number }

/** Letting go here changes nothing. The spot scrolls with the list, but stays as rows leave or return. */
export function isBackAtDragStart(start: DragStart, y: number, list: HTMLElement | null): boolean {
  const scrollTop = list?.scrollTop ?? start.scrollTop
  start.scrolled += scrollTop - start.scrollTop
  start.scrollTop = scrollTop
  const { scrolled } = start
  const from = y - start.y
  return (
    Math.abs(from + scrolled) < START_SLACK_PX ||
    // Brushing the list's edge on the way scrolls it a little; the same place on screen is still the start.
    (Math.abs(from) < START_SLACK_PX && Math.abs(scrolled) < START_SCROLL_PX)
  )
}

export type WorktreeSidebarDragPoint = {
  clientX: number
  clientY: number
}

export type WorktreeSidebarDragRect = {
  /** Host identity, as drag groups key their members. */
  worktreeId: string
  groupIndex: number
  top: number
  bottom: number
  layoutBottom?: number
}

export type WorktreeSidebarDragSession = {
  /** Host identity of the pressed card; drag groups key members the same way. */
  draggingWorktreeId: string
  sourceGroupKey: string
  draggedIds: readonly string[]
  /** The cards picked up, before visible descendants join; a lineage drop nests only these. */
  pickedCopies: DraggedWorktreeCopies
  draggedCopies: DraggedWorktreeCopies
  /** Worktree ids, for status, pin and board writes. */
  reorderDraggedIds: readonly string[]
  /** Host identities, for sidebar reorder slots and manual ranks. */
  reorderDraggedKeys: readonly string[]
  reorderUnitDraggedKeys: readonly string[]
  // Keep live geometry for rendering/hit tests; hold the drop decision in anchor to resist mid-drag resizing.
  rects: readonly WorktreeSidebarDragRect[]
  grab: WorktreeSidebarDragGrab | null
  anchor: WorktreeSidebarDropAnchor | null
  /** Every dragged card but the grabbed one has left the list. */
  lifts?: boolean
}

export type WorktreeSidebarBoundaryDropResult =
  | {
      kind: 'drop'
      dropIndex: number
      indicatorY: number
    }
  | { kind: 'inside' }
  | { kind: 'outside' }

export function getWorktreeSidebarBoundaryDrop(args: {
  localY: number
  firstRect: WorktreeSidebarDragRect
  lastRect: WorktreeSidebarDragRect
  sourceGroupSize: number
}): WorktreeSidebarBoundaryDropResult {
  if (args.localY < args.firstRect.top - DROP_BOUNDS_PADDING_PX) {
    if (args.firstRect.groupIndex === 0 && args.localY >= args.firstRect.top - EDGE_ZONE_PX) {
      return {
        kind: 'drop',
        dropIndex: 0,
        indicatorY: Math.max(0, args.firstRect.top - 3)
      }
    }
    return { kind: 'outside' }
  }

  if (args.localY > args.lastRect.bottom + DROP_BOUNDS_PADDING_PX) {
    const lastGroupIndex = args.sourceGroupSize - 1
    if (
      args.lastRect.groupIndex === lastGroupIndex &&
      args.localY <= args.lastRect.bottom + EDGE_ZONE_PX
    ) {
      return {
        kind: 'drop',
        dropIndex: args.sourceGroupSize,
        indicatorY: args.lastRect.bottom + 3
      }
    }
    return { kind: 'outside' }
  }

  return { kind: 'inside' }
}

export function refreshWorktreeSidebarDragSession(args: {
  session: WorktreeSidebarDragSession
  groups: readonly WorktreeDragGroup[]
  unitGroups: readonly WorktreeDragUnitGroup[]
  rects: readonly WorktreeSidebarDragRect[]
}): WorktreeSidebarDragSession | null {
  const sourceGroup = args.groups.find((group) => group.key === args.session.sourceGroupKey)
  if (!sourceGroup || !sourceGroup.worktreeIds.includes(args.session.draggingWorktreeId)) {
    return null
  }

  const sourceUnitGroup = args.unitGroups.find((group) => group.key === args.session.sourceGroupKey)
  if (!sourceUnitGroup) {
    return null
  }

  const sourceGroupIds = new Set(sourceGroup.worktreeIds)
  const sourceUnitIds = new Set(sourceUnitGroup.worktreeIds)
  if (
    args.session.reorderUnitDraggedKeys.some(
      (key) => !sourceUnitIds.has(key) && !sourceGroupIds.has(key)
    )
  ) {
    return null
  }

  return { ...args.session, rects: args.rects }
}
