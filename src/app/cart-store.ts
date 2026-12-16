'use client'

import { create } from 'zustand'

type CartItem = {
  productId: string
  size: string | null
  qty: number
}

type CartState = {
  items: CartItem[]
  addItem: (productId: string, size?: string | null, qty?: number) => void
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  addItem: (productId, size = null, qty = 1) =>
    set((state) => {
      if (!Number.isSafeInteger(qty) || qty < 1) return state

      const existing = state.items.find(
        (item) => item.productId === productId && item.size === size
      )

      if (existing) {
        return {
          items: state.items.map((item) =>
            item === existing ? { ...item, qty: item.qty + qty } : item
          ),
        }
      }

      return {
        items: [...state.items, { productId, size, qty }],
      }
    }),
}))
