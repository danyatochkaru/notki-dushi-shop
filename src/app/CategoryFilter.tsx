'use client'

import { useState } from 'react'
import type { Category } from './catalog-data'

type Props = {
  categories: { id: Category; label: string }[]
  selected: Category | null
  onSelect: (category: Category | null) => void
}

export function CategoryFilter({ categories, selected, onSelect }: Props) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="mb-8">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-lg border border-stone-300 bg-white px-4 py-3 text-left transition hover:border-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-500"
        aria-expanded={isOpen}
        aria-controls="category-filter"
      >
        <span className="font-medium">
          {selected ? categories.find((c) => c.id === selected)?.label : 'Все категории'}
        </span>
        <svg
          className={`h-5 w-5 transition ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div
          id="category-filter"
          className="mt-2 rounded-lg border border-stone-300 bg-white py-2 shadow-lg"
          role="listbox"
        >
          <button
            type="button"
            onClick={() => {
              onSelect(null)
              setIsOpen(false)
            }}
            className={`block w-full px-4 py-2 text-left transition hover:bg-stone-100 ${selected === null ? 'bg-stone-100 font-medium' : ''}`}
            role="option"
            aria-selected={selected === null}
          >
            Все категории
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                onSelect(cat.id)
                setIsOpen(false)
              }}
              className={`block w-full px-4 py-2 text-left transition hover:bg-stone-100 ${selected === cat.id ? 'bg-stone-100 font-medium' : ''}`}
              role="option"
              aria-selected={selected === cat.id}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
