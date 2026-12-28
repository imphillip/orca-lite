import { ContextMenuItem } from '@/components/ui/context-menu'
import { useAppStoreKey } from '@/store/use-app-store-keys'
import { useTranslate } from '@/i18n/use-translate'

export function SidebarCloseItems({
  hasTabsToLeft,
  hasTabsToRight,
  onCloseToLeft,
  onCloseToRight
}: {
  hasTabsToLeft: boolean
  hasTabsToRight: boolean
  onCloseToLeft: () => void
  onCloseToRight: () => void
}) {
  const t = useTranslate()
  const classic = useAppStoreKey(
    'settings',
    (settings) => settings?.classicWorkspaceLayout === true
  )
  if (classic) {
    return null
  }
  return (
    <>
      <ContextMenuItem disabled={!hasTabsToLeft} onSelect={onCloseToLeft}>
        {t('lite.closeAbove', 'Close tabs above')}
      </ContextMenuItem>
      <ContextMenuItem disabled={!hasTabsToRight} onSelect={onCloseToRight}>
        {t('lite.closeBelow', 'Close tabs below')}
      </ContextMenuItem>
    </>
  )
}
