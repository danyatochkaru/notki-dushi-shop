'use client'

import Image from 'next/image'
import { categories, type Product } from './catalog-data'
import { PlaybackIcon } from './PlaybackIcon'

const imagePositions: Record<string, string> = {
  '1': '42% 52%',
  '4': '50% 67%',
  '6': '52% 59%',
}

type Props = {
  product: Product
  isPlaying: boolean
  onToggle: () => void
}

export function ProductPreview({ product, isPlaying, onToggle }: Props) {
  const category = categories.find(({ id }) => id === product.category)
  const isStudioPhoto = product.id === '2' || product.id === '5'

  return (
    <article id="product-preview" aria-labelledby="preview-title" tabIndex={-1} className="min-w-0">
      <div className="relative isolate aspect-[4/3] overflow-hidden bg-plate sm:aspect-[3/2]">
        <Image
          src={product.image}
          alt={`Фото: ${product.name}`}
          fill
          loading="eager"
          className={isStudioPhoto ? 'object-cover mix-blend-multiply' : 'object-cover'}
          style={{ objectPosition: imagePositions[product.id] }}
          sizes="(min-width: 1440px) 796px, (min-width: 1024px) 56vw, (min-width: 768px) 50vw, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
        />
      </div>

      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3 border-b border-line py-4">
        <div className="min-w-0">
          <p className="text-xs text-muted">{category?.label}</p>
          <h2 id="preview-title" className="mt-1 font-display text-2xl tracking-tight sm:text-3xl">
            {product.name}
          </h2>
          <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-muted">
            {product.description}
          </p>
        </div>
        <button
          type="button"
          onClick={onToggle}
          data-playing={isPlaying}
          aria-label={`${isPlaying ? 'Остановить' : 'Прослушать мелодию'}: ${product.name}`}
          className="inline-flex min-h-12 items-center gap-2 border border-brand bg-brand px-3.5 text-sm font-semibold text-white hover:bg-transparent hover:text-brand data-[playing=true]:bg-transparent data-[playing=true]:text-brand"
        >
          <PlaybackIcon isPlaying={isPlaying} />
          {isPlaying ? 'Остановить' : 'Прослушать мелодию'}
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 py-2">
        <p className="flex items-baseline gap-2">
          <span className="text-lg font-semibold">{product.price.toLocaleString('ru-RU')} ₽</span>
          {product.oldPrice !== undefined && (
            <del className="text-sm text-muted">{product.oldPrice.toLocaleString('ru-RU')} ₽</del>
          )}
        </p>
        <button
          type="button"
          disabled
          className="min-h-11 cursor-not-allowed text-sm text-muted"
          aria-label={`В корзину: ${product.name} (скоро)`}
        >
          В корзину
        </button>
      </div>
    </article>
  )
}
