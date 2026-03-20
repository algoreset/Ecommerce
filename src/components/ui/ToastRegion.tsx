import { useShopStore } from '../../store/shopStore'

export default function ToastRegion() {
  const toasts = useShopStore((s) => s.toasts)
  const dismissToast = useShopStore((s) => s.dismissToast)

  if (toasts.length === 0) return null

  return (
    <div className="fixed right-3 top-16 z-50 flex w-[320px] flex-col gap-2 sm:right-6">
      {toasts.map((toast) => {
        const variantStyles =
          toast.variant === 'success'
            ? 'border-emerald-200 bg-emerald-50/80 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200'
            : toast.variant === 'error'
              ? 'border-rose-200 bg-rose-50/80 text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200'
              : 'border-slate-200 bg-white/85 text-slate-900 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100'

        return (
          <div
            key={toast.id}
            className={[
              'rounded-2xl border px-4 py-3 shadow-sm backdrop-blur',
              variantStyles,
            ].join(' ')}
            role="status"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold">{toast.title}</div>
                {toast.message ? (
                  <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-200">
                    {toast.message}
                  </div>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="rounded-lg px-2 py-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                aria-label="Dismiss toast"
              >
                ✕
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

