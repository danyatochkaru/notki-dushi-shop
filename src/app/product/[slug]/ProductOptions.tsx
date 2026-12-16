'use client'

import { useState } from 'react'
import { useCartHydrated, useCartStore } from '../../cart-store'
import { defaultProductSize, getPriceInKopecks, productSizes } from '../../catalog-data'
import { PlaybackIcon } from '../../PlaybackIcon'
import { useMelodyPlayer } from '../../useMelodyPlayer'

const quantityButtonClass =
  'grid size-11 place-items-center text-xl text-brand hover:bg-plate disabled:text-muted disabled:opacity-50 disabled:hover:bg-transparent'

export function ProductOptions({
  id,
  melody,
  price,
  oldPrice,
}: {
  id: string
  melody: number[]
  price: number
  oldPrice?: number
}) {
  const [size, setSize] = useState<string>(defaultProductSize)
  const [qty, setQty] = useState(1)
  const hydrated = useCartHydrated()
  const addItem = useCartStore((state) => state.addItem)
  const inCart = useCartStore(
    (state) => state.items.find((item) => item.productId === id && item.size === size)?.qty ?? 0
  )
  const { playingId, toggle } = useMelodyPlayer()
  const isPlaying = playingId === id

  const currentPrice = getPriceInKopecks(price, size) / 100
  const currentOldPrice =
    oldPrice !== undefined ? getPriceInKopecks(oldPrice, size) / 100 : undefined

  return (
    <>
      <p
        role="status"
        aria-live="polite"
        className="mb-4 flex flex-wrap items-baseline gap-x-3 border-t border-line pt-4 tabular-nums"
      >
        <span className="text-2xl font-semibold">{currentPrice.toLocaleString('ru-RU')} ₽</span>
        {currentOldPrice !== undefined && (
          <del className="text-sm text-muted">{currentOldPrice.toLocaleString('ru-RU')} ₽</del>
        )}
      </p>

      <button
        type="button"
        onClick={() => toggle({ id, melody })}
        className="inline-flex min-h-11 items-center gap-2 border border-line px-3.5 text-sm font-semibold text-brand hover:bg-plate data-[playing=true]:bg-plate"
        data-playing={isPlaying}
      >
        <PlaybackIcon isPlaying={isPlaying} />
        {isPlaying ? 'Остановить мелодию' : 'Прослушать мелодию'}
      </button>

      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-medium">Размер</legend>
        <div className="flex flex-wrap gap-2">
          {productSizes.map((option) => (
            <label key={option.id} className="cursor-pointer">
              <input
                type="radio"
                name="size"
                value={option.id}
                checked={size === option.id}
                onChange={() => setSize(option.id)}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-11 items-center border border-line px-3 text-sm hover:bg-plate peer-checked:border-brand peer-checked:bg-plate peer-checked:font-semibold peer-checked:text-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-medium">Количество</legend>
        <div className="inline-flex items-center border border-line">
          <button
            type="button"
            aria-label="Уменьшить количество"
            disabled={qty === 1}
            onClick={() => setQty((current) => Math.max(1, current - 1))}
            className={quantityButtonClass}
          >
            −
          </button>
          <output className="min-w-9 text-center text-sm tabular-nums">{qty}</output>
          <button
            type="button"
            aria-label="Увеличить количество"
            onClick={() => setQty((current) => current + 1)}
            className={quantityButtonClass}
          >
            +
          </button>
        </div>
      </fieldset>

      <button
        type="button"
        onClick={() => addItem(id, size, qty)}
        disabled={!hydrated}
        className="mt-4 min-h-13 w-full max-w-sm bg-brand px-5 text-sm font-semibold text-white hover:bg-brand/90 active:bg-brand/80"
      >
        В корзину
      </button>
      <p role="status" className="mt-2 min-h-5 text-sm text-muted">
        {inCart > 0 ? `В корзине в этом размере: ${inCart} шт.` : ''}
      </p>
    </>
  )
}
