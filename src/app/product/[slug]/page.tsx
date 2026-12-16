import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { categories, products } from '../../catalog-data'
import { ProductOptions } from './ProductOptions'

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }))
}

function getProduct(slug: string) {
  const product = products.find((item) => item.slug === slug)
  if (!product) notFound()
  return product
}

export async function generateMetadata({
  params,
}: PageProps<'/product/[slug]'>): Promise<Metadata> {
  const product = getProduct((await params).slug)
  const title = `${product.name} — Нотки души`
  const { description } = product
  const images = [{ url: product.image, alt: `Фото: ${product.name}` }]

  return {
    title,
    description,
    openGraph: {
      type: 'website',
      locale: 'ru_RU',
      siteName: 'Нотки души',
      url: `/product/${product.slug}`,
      title,
      description,
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

export default async function ProductPage({ params }: PageProps<'/product/[slug]'>) {
  const product = getProduct((await params).slug)
  const category = categories.find(({ id }) => id === product.category)
  const isStudioPhoto = product.id === '2' || product.id === '5'

  return (
    <article
      aria-labelledby="product-title"
      className="mx-auto max-w-360 px-5 pt-4 pb-12 sm:px-8 sm:pt-6 lg:px-11"
    >
      <Link
        href="/"
        className="mb-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
      >
        <span aria-hidden="true">←</span> К каталогу
      </Link>

      <div className="grid gap-x-8 gap-y-5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:grid-rows-[auto_1fr] lg:gap-x-14">
        <header className="self-end md:col-start-2 md:row-start-1">
          <p className="text-sm text-muted">{category?.label}</p>
          <h1
            id="product-title"
            className="mt-2 font-display text-[clamp(2rem,4.2vw,4.25rem)] leading-[1.04] tracking-tight"
          >
            {product.name}
          </h1>
          <p className="mt-3 max-w-[44ch] leading-relaxed text-muted">{product.description}</p>
        </header>

        <div className="relative isolate aspect-[4/3] self-start bg-plate md:col-start-1 md:row-span-2 md:row-start-1">
          <Image
            src={product.image}
            alt={`Фото: ${product.name}`}
            fill
            loading="eager"
            className={isStudioPhoto ? 'object-contain mix-blend-multiply' : 'object-contain'}
            sizes="(min-width: 1440px) 708px, (min-width: 768px) 52vw, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
          />
        </div>

        <div className="min-w-0 md:col-start-2 md:row-start-2">
          <ProductOptions
            key={product.id}
            id={product.id}
            melody={product.melody}
            price={product.price}
            oldPrice={product.oldPrice}
          />
        </div>
      </div>
    </article>
  )
}
