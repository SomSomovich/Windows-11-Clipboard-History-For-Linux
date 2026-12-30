import { formatAge } from '../../i18n/messages'
import { useI18n } from '../../i18n/context'
import { clsx } from 'clsx'
import type { ClipboardItem } from '../../types/clipboard'

export function TextContent({
  item,
  isDark,
  effectiveCompact,
}: {
  item: ClipboardItem
  isDark: boolean
  effectiveCompact: boolean
}) {
  if (item.content.type !== 'Text' && item.content.type !== 'RichText') return null

  const textToDisplay = item.content.type === 'Text' ? item.content.data : item.content.data.plain

  return (
    <p
      className={clsx(
        'text-sm break-words whitespace-pre-wrap',
        effectiveCompact ? 'line-clamp-1' : 'line-clamp-3',
        isDark ? 'text-win11-text-primary' : 'text-win11Light-text-primary'
      )}
    >
      {textToDisplay}
    </p>
  )
}

export function ImageContent({
  item,
  isDark,
  effectiveCompact,
}: {
  item: ClipboardItem
  isDark: boolean
  effectiveCompact: boolean
}) {
  const { t } = useI18n()

  if (item.content.type !== 'Image') return null
  const { width, height, base64 } = item.content.data

  if (effectiveCompact) {
    return (
      <span
        className={clsx(
          'text-sm italic',
          isDark ? 'text-win11-text-tertiary' : 'text-win11Light-text-secondary'
        )}
      >
        {t('Image (')}
        {width}×{height})
      </span>
    )
  }

  return (
    <div className="relative">
      <img
        src={`data:image/png;base64,${base64}`}
        alt={t('Clipboard image')}
        className="max-w-full max-h-24 rounded object-contain bg-black/10"
      />
      <span className="absolute bottom-1 right-1 text-xs px-1.5 py-0.5 rounded bg-black/60 text-white">
        {width}×{height}
      </span>
    </div>
  )
}

export function Timestamp({
  show,
  isDark,
  timestamp,
}: {
  show: boolean
  isDark: boolean
  timestamp: string
}) {
  const { language } = useI18n()
  if (!show) return null

  return (
    <span
      className={clsx(
        'text-xs mt-1 block',
        isDark ? 'text-win11-text-tertiary' : 'text-win11Light-text-secondary'
      )}
    >
      {formatAge(language, timestamp)}
    </span>
  )
}
