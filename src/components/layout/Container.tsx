import type { ReactNode } from 'react'

export type ContainerProps = {
  children: ReactNode
  className?: string
}

export default function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={[
        'mx-auto w-full max-w-6xl px-4 sm:px-6',
        className,
      ].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  )
}

