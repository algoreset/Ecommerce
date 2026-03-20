import { type InputHTMLAttributes } from 'react'

export type InputProps = InputHTMLAttributes<HTMLInputElement>

export default function Input({ className, ...props }: InputProps) {
  return (
    <input
      {...props}
      className={[
        'w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400',
        'focus:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-200',
        'dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50 dark:placeholder:text-slate-400',
        'dark:focus:border-slate-700 dark:focus:ring-slate-900',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    />
  )
}

