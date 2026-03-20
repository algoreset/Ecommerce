import Button from './Button'
import Input from './Input'

export type FilterSidebarProps = {
  categories: string[]
  selectedCategory: string
  minPrice: number | null
  maxPrice: number | null
  onCategoryChange: (category: string) => void
  onMinPriceChange: (min: number | null) => void
  onMaxPriceChange: (max: number | null) => void
  onReset: () => void
}

export default function FilterSidebar({
  categories,
  selectedCategory,
  minPrice,
  maxPrice,
  onCategoryChange,
  onMinPriceChange,
  onMaxPriceChange,
  onReset,
}: FilterSidebarProps) {
  return (
    <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800">
      <div className="flex items-center justify-between gap-3">
        <div className="text-sm font-semibold">Filters</div>
        <Button variant="outline" className="px-3 py-1 text-xs" onClick={onReset}>
          Reset
        </Button>
      </div>

      <div className="mt-4 space-y-4">
        <label className="block">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Category
          </div>
          <select
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-200 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-50 dark:focus:border-slate-700 dark:focus:ring-slate-900"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <option value="All">All</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <div>
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Price
          </div>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <label className="block">
              <div className="text-[11px] text-slate-600 dark:text-slate-300">
                Min
              </div>
              <Input
                type="number"
                inputMode="decimal"
                min={0}
                value={minPrice ?? ''}
                onChange={(e) => {
                  const v = e.target.value
                  onMinPriceChange(v === '' ? null : Number(v))
                }}
              />
            </label>

            <label className="block">
              <div className="text-[11px] text-slate-600 dark:text-slate-300">
                Max
              </div>
              <Input
                type="number"
                inputMode="decimal"
                min={0}
                value={maxPrice ?? ''}
                onChange={(e) => {
                  const v = e.target.value
                  onMaxPriceChange(v === '' ? null : Number(v))
                }}
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}

