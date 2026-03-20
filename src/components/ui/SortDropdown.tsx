export type SortDropdownValue =
  | 'featured'
  | 'price_asc'
  | 'price_desc'
  | 'title_asc'

export type SortDropdownProps = {
  value: SortDropdownValue
  onChange: (next: SortDropdownValue) => void
}

export default function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <label className="block">
      <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
        Sort
      </div>
      <select
        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-200 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-50 dark:focus:border-slate-700 dark:focus:ring-slate-900"
        value={value}
        onChange={(e) => onChange(e.target.value as SortDropdownValue)}
      >
        <option value="featured">Featured</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
        <option value="title_asc">Title: A to Z</option>
      </select>
    </label>
  )
}

