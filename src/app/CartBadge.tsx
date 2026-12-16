'use client'

import Link from 'next/link'
import { useCartStore } from './cart-store'

export function CartBadge() {
  const count = useCartStore((state) => state.items.reduce((sum, item) => sum + item.qty, 0))

  return (
    <>
      <Link
        href="/checkout"
        aria-label={`Корзина: товаров — ${count}`}
        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <span>Корзина</span>
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-center text-xs leading-5 text-white tabular-nums">
          {count}
        </span>
      </Link>
      <span aria-live="polite" className="sr-only">
        Товаров в корзине: {count}
      </span>
    </>
  )
}
