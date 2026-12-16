'use client'

import { useMemo, useState } from 'react'
import { CategoryFilter } from './CategoryFilter'
import type { Category } from './catalog-data'
import { categories, products } from './catalog-data'
import { ProductCard } from './ProductCard'

export function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)

  const filteredProducts = useMemo(() => {
    if (selectedCategory === null) {
      return products
    }
    return products.filter((p) => p.category === selectedCategory)
  }, [selectedCategory])

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-12">
        <h2 className="mb-4 font-serif text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
          Каталог музыкальных шкатулок
        </h2>
        <p className="max-w-2xl text-lg text-stone-600">
          Откройте для себя уникальный мир музыкальных шкатулок ручной работы. Каждая шкатулка
          излучает свой особенный звук и настроение.
        </p>
      </header>

      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="py-12 text-center text-neutral-500">В этой категории пока нет товаров.</p>
      )}
    </section>
  )
}
