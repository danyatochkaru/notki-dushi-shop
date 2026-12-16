'use client'

import { useState } from 'react'
import { CategoryFilter } from './CategoryFilter'
import { type Category, categories, type Product, products } from './catalog-data'
import { PlaybackIcon } from './PlaybackIcon'
import { ProductPreview } from './ProductPreview'
import { useMelodyPlayer } from './useMelodyPlayer'

const initialProductId = products.find((product) => product.soundId === 'forest-song')?.id
const pageSize = 10

function filterByCategory(category: Category | null) {
  return category === null ? products : products.filter((product) => product.category === category)
}

export function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [selectedProductId, setSelectedProductId] = useState(initialProductId)
  const [page, setPage] = useState(1)
  const { playingId, toggle, stop } = useMelodyPlayer()

  const filteredProducts = filterByCategory(selectedCategory)

  const pageCount = Math.ceil(filteredProducts.length / pageSize)
  const visibleProducts = filteredProducts.slice((page - 1) * pageSize, page * pageSize)

  const selectedProduct =
    visibleProducts.find((product) => product.id === selectedProductId) ?? visibleProducts[0]

  function selectCategory(category: Category | null) {
    if (category === selectedCategory) return

    setSelectedCategory(category)
    setPage(1)

    if (playingId === null) return

    const firstPage = filterByCategory(category).slice(0, pageSize)
    if (!firstPage.some((product) => product.id === playingId)) stop()
  }

  function goToPage(nextPage: number) {
    const clamped = Math.min(Math.max(nextPage, 1), pageCount)
    if (clamped === page) return

    setPage(clamped)
    setSelectedProductId(undefined)
    stop()
  }

  function selectProduct(product: Product) {
    setSelectedProductId(product.id)
    if (playingId !== null && playingId !== product.id) stop()

    if (window.matchMedia('(width < 48rem)').matches) {
      requestAnimationFrame(() => {
        const preview = document.getElementById('product-preview')
        preview?.focus({ preventScroll: true })
        preview?.scrollIntoView({ block: 'start' })
      })
    }
  }

  function playProduct(product: Product) {
    setSelectedProductId(product.id)
    toggle(product)
  }

  return (
    <section
      id="catalog"
      aria-labelledby="catalog-title"
      className="mx-auto max-w-360 px-5 pt-6 pb-12 sm:px-8 sm:pt-9 lg:px-11"
    >
      <h1
        id="catalog-title"
        className="mb-5 font-display text-[clamp(2.15rem,6.6vw,5.8rem)] leading-[0.98] tracking-[-0.06em] sm:mb-8"
      >
        Музыкальные шкатулки
      </h1>

      <div className="grid gap-y-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-x-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-x-10 xl:gap-x-13">
        {selectedProduct && (
          <ProductPreview
            product={selectedProduct}
            isPlaying={playingId === selectedProduct.id}
            onToggle={() => playProduct(selectedProduct)}
          />
        )}

        <section
          id="models"
          aria-labelledby="models-title"
          className={
            products.length > 0
              ? 'min-w-0 self-start border-t border-line md:col-start-2'
              : 'min-w-0 self-start border-t border-line md:col-span-2'
          }
        >
          <div className="flex items-baseline justify-between gap-3 pt-4">
            <h2 id="models-title" className="font-display text-2xl tracking-tight sm:text-3xl">
              Коллекция
            </h2>
            {products.length > 0 && (
              <p className="text-sm text-muted tabular-nums" role="status">
                {filteredProducts.length} из {products.length}
              </p>
            )}
          </div>
          {products.length > 0 && (
            <>
              {filteredProducts.length > 0 && (
                <p className="mt-1 mb-2 text-sm leading-relaxed text-muted">
                  Выберите шкатулку или включите её мелодию.
                </p>
              )}
              <CategoryFilter
                categories={categories}
                selected={selectedCategory}
                onSelect={selectCategory}
              />

              {filteredProducts.length > 0 ? (
                <>
                  <ul aria-label="Шкатулки" className="mt-2 border-t border-line">
                    {visibleProducts.map((product) => {
                      const isPlaying = playingId === product.id
                      const isSelected = selectedProduct?.id === product.id

                      return (
                        <li
                          key={product.id}
                          data-selected={isSelected}
                          className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2 border-b border-line py-1 pr-2 pl-1 data-[selected=true]:bg-plate sm:pr-3 lg:gap-x-3"
                        >
                          <button
                            type="button"
                            onClick={() => playProduct(product)}
                            aria-label={`${isPlaying ? 'Остановить' : 'Прослушать'}: ${product.name}`}
                            data-playing={isPlaying}
                            className="group grid size-11 place-items-center text-brand"
                          >
                            <span className="grid size-8 place-items-center rounded-full border border-line group-hover:border-brand group-hover:bg-brand group-hover:text-white group-focus-visible:border-brand group-data-[playing=true]:border-brand group-data-[playing=true]:bg-brand group-data-[playing=true]:text-white">
                              <PlaybackIcon isPlaying={isPlaying} />
                            </span>
                          </button>
                          <button
                            type="button"
                            aria-pressed={isSelected}
                            aria-controls="product-preview"
                            onClick={() => selectProduct(product)}
                            className="min-h-11 py-2 text-left text-sm leading-snug hover:text-brand aria-pressed:font-semibold sm:text-base"
                          >
                            {product.name.replace(/^Шкатулка «(.+)»$/, '$1')}
                          </button>
                          <span className="text-sm whitespace-nowrap tabular-nums">
                            {product.price.toLocaleString('ru-RU')} ₽
                          </span>
                        </li>
                      )
                    })}
                  </ul>

                  {pageCount > 1 && (
                    <nav
                      aria-label="Страницы коллекции"
                      className="flex flex-wrap items-center gap-x-3 gap-y-2 mt-3"
                    >
                      <button
                        type="button"
                        onClick={() => goToPage(page - 1)}
                        aria-disabled={page === 1}
                        className="min-h-11 border border-line px-3 text-sm font-medium text-brand hover:bg-plate aria-disabled:opacity-50 aria-disabled:hover:bg-transparent"
                      >
                        Назад
                      </button>
                      <p className="text-xs text-muted tabular-nums" role="status">
                        Страница {page} из {pageCount}
                      </p>
                      <button
                        type="button"
                        onClick={() => goToPage(page + 1)}
                        aria-disabled={page === pageCount}
                        className="min-h-11 border border-line px-3 text-sm font-medium text-brand hover:bg-plate aria-disabled:opacity-50 aria-disabled:hover:bg-transparent"
                      >
                        Далее
                      </button>
                    </nav>
                  )}
                </>
              ) : (
                <p className="border-b border-line py-6 text-muted">
                  В этой категории пока нет товаров.
                </p>
              )}
            </>
          )}
          {products.length === 0 && (
            <p className="border-b border-line py-6 text-muted">В каталоге пока нет шкатулок.</p>
          )}
        </section>
      </div>
    </section>
  )
}
