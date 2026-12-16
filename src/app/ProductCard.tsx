'use client'

import Image from 'next/image'
import type { Product } from './catalog-data'
import { SoundButton } from './SoundButton'

type Props = {
  product: Product
}

export function ProductCard({ product }: Props) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative aspect-4/3 w-full overflow-hidden bg-stone-100">
        <Image
          src={product.image}
          alt={`Изображение: ${product.name}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2 font-serif text-lg font-semibold text-stone-900">{product.name}</h3>
        <p className="mb-4 flex-1 text-sm text-stone-600">{product.description}</p>

        <div className="mb-4 flex items-baseline gap-3">
          <span className="text-2xl font-bold text-stone-900">
            {product.price.toLocaleString('ru-RU')} ₽
          </span>
          {product.oldPrice && (
            <span className="text-sm text-stone-500 line-through">
              {product.oldPrice.toLocaleString('ru-RU')} ₽
            </span>
          )}
        </div>

        <div className="flex gap-3">
          <SoundButton melody={product.melody} productName={product.name} />
          <button
            type="button"
            disabled
            className="inline-flex items-center gap-2 rounded-lg bg-stone-200 px-4 py-2 text-sm font-medium text-stone-500 cursor-not-allowed"
            aria-label={`В корзину: ${product.name} (скоро)`}
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 4a1 1 0 011-1h1.5a1 1 0 01.97.757L7 5h9a1 1 0 01.97 1.243l-1.5 6A1 1 0 0115 13H7a1 1 0 01-.97-.757L5.5 11H4a1 1 0 01-1-1V4z" />
            </svg>
            <span>В корзину</span>
          </button>
        </div>
      </div>
    </article>
  )
}
