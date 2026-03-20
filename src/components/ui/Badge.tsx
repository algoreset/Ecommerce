import type { ProductBadge } from '../../data/products'

export type BadgeProps = {
  badge: ProductBadge
}

export default function Badge({ badge }: BadgeProps) {
  const styles =
    badge.kind === 'sale'
      ? 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200 dark:bg-rose-950/40 dark:text-rose-200 dark:ring-rose-900/50'
      : 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-200 dark:ring-emerald-900/50'

  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium',
        styles,
      ].join(' ')}
    >
      {badge.label}
    </span>
  )
}

