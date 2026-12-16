'use client'

import { useCartStore } from './cart-store'

export function CartBadge() {
  const count = useCartStore((state) => state.items.reduce((sum, item) => sum + item.qty, 0))

  return (
    <div role="status" className="inline-flex items-center gap-1.5 text-sm font-medium">
      <span>Корзина</span>
      <span className="sr-only">: </span>
      <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-center text-xs leading-5 text-white tabular-nums">
        {count}
      </span>
    </div>
  )
}
