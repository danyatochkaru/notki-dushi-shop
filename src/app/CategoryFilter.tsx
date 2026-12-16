'use client'

import type { Category } from './catalog-data'

type Props = {
  categories: { id: Category; label: string }[]
  selected: Category | null
  onSelect: (category: Category | null) => void
}

export function CategoryFilter({ categories, selected, onSelect }: Props) {
  const items = [{ id: null as Category | null, label: 'Все' }, ...categories]

  return (
    <fieldset className="min-w-0 border-0 p-0">
      <legend className="sr-only">Категории</legend>
      <div className="flex flex-wrap gap-x-4">
        {items.map((item) => (
          <button
            key={item.id ?? 'all'}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-pressed={selected === item.id}
            className={`min-h-11 border-b-2 text-xs font-medium ${
              selected === item.id
                ? 'text-ink border-brand'
                : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
