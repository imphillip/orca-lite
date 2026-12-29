export const EDGE_ZONE_PX = 56
const MAX_OUTSIDE_EDGE_PX = 48
export const START_SLACK_PX = 8
const MAX_SCROLL_SPEED_PX_PER_SECOND = 960
const MAX_FRAME_MS = 32

export function getWorktreeSidebarDragAutoscroll(args: {
  point: { clientX: number; clientY: number }
  /** Where the drag began: resting there never scrolls, only going on towards the edge does. */
  startY?: number
  containerRect: Pick<DOMRect, 'left' | 'right' | 'top' | 'bottom'>
  scrollTop: number
  scrollHeight: number
  clientHeight: number
  elapsedMs: number
}): { scrollTop: number } | null {
  const { point, containerRect } = args
  if (point.clientX < containerRect.left || point.clientX > containerRect.right) {
    return null
  }

  const maxScrollTop = Math.max(0, args.scrollHeight - args.clientHeight)
  if (maxScrollTop <= 0) {
    return null
  }

  const scrollTop = Math.max(0, Math.min(maxScrollTop, args.scrollTop))
  const elapsedMs = Math.max(0, Math.min(MAX_FRAME_MS, args.elapsedMs))
  if (elapsedMs <= 0) {
    return null
  }

  const edge = getVerticalEdgeIntensity(point.clientY, containerRect, args.startY)
  if (!edge) {
    return null
  }

  const nextScrollTop = Math.max(
    0,
    Math.min(
      maxScrollTop,
      scrollTop +
        edge.direction * edge.intensity * MAX_SCROLL_SPEED_PX_PER_SECOND * (elapsedMs / 1000)
    )
  )
  return nextScrollTop === scrollTop ? null : { scrollTop: nextScrollTop }
}

function getVerticalEdgeIntensity(
  clientY: number,
  containerRect: Pick<DOMRect, 'top' | 'bottom'>,
  startY = (containerRect.top + containerRect.bottom) / 2
): { direction: -1 | 1; intensity: number } | null {
  if (clientY < containerRect.top - MAX_OUTSIDE_EDGE_PX) {
    return null
  }
  if (clientY > containerRect.bottom + MAX_OUTSIDE_EDGE_PX) {
    return null
  }
  const topZoneEnd = Math.min(containerRect.top + EDGE_ZONE_PX, startY - START_SLACK_PX)
  if (clientY <= topZoneEnd) {
    return { direction: -1, intensity: Math.min(1, (topZoneEnd - clientY) / EDGE_ZONE_PX) }
  }
  const bottomZoneStart = Math.max(containerRect.bottom - EDGE_ZONE_PX, startY + START_SLACK_PX)
  if (clientY >= bottomZoneStart) {
    return { direction: 1, intensity: Math.min(1, (clientY - bottomZoneStart) / EDGE_ZONE_PX) }
  }
  return null
}
