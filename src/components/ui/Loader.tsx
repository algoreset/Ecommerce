export type LoaderProps = {
  size?: number
  className?: string
}

export default function Loader({ size = 20, className }: LoaderProps) {
  return (
    <span
      className={[
        'inline-block animate-spin rounded-full border-2 border-slate-200 border-t-slate-900 dark:border-slate-800 dark:border-t-slate-50',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ width: size, height: size }}
      aria-label="Loading"
    />
  )
}

