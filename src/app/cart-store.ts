'use client'

import { create } from 'zustand'
import { type PersistStorage, persist } from 'zustand/middleware'
import { products } from './catalog-data'

export type CartItem = {
  productId: string
  size: string | null
  qty: number
}

export const promoCodeValue = 'START10'
export const promoPercent = 10

type CartState = {
  items: CartItem[]
  promoCode: string | null
  addItem: (productId: string, size?: string | null, qty?: number) => void
  changeQuantity: (productId: string, size: string | null, delta: -1 | 1) => void
  removeItem: (productId: string, size: string | null) => void
  applyPromoCode: (input: string) => boolean
  removePromoCode: () => void
}

const priceById = new Map(products.map((product) => [product.id, Math.round(product.price * 100)]))

export function getCartTotals(state: Pick<CartState, 'items' | 'promoCode'>): {
  subtotal: number
  discount: number
  total: number
} {
  const subtotal = state.items.reduce((sum, item) => {
    const priceInKopecks = priceById.get(item.productId) ?? 0
    return sum + priceInKopecks * item.qty
  }, 0)

  const discount =
    state.promoCode === promoCodeValue ? Math.round((subtotal * promoPercent) / 100) : 0

  return { subtotal, discount, total: subtotal - discount }
}

const jsonStorage: PersistStorage<Pick<CartState, 'items' | 'promoCode'>> = {
  getItem: (name) => {
    if (typeof window === 'undefined') return null

    try {
      const raw = window.localStorage.getItem(name)
      if (raw === null) return null
      return JSON.parse(raw) as {
        state: Pick<CartState, 'items' | 'promoCode'>
        version?: number
      }
    } catch {
      // Битый JSON или недоступный storage — начинаем с пустой корзины
      return null
    }
  },
  setItem: (name, value) => {
    try {
      window.localStorage.setItem(name, JSON.stringify(value))
    } catch {
      // Хранилище недоступно — состояние живёт только в памяти
    }
  },
  removeItem: (name) => {
    try {
      window.localStorage.removeItem(name)
    } catch {
      // Хранилище недоступно — игнорируем
    }
  },
}

function sanitizeItems(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return []

  return value.flatMap((item) => {
    if (typeof item !== 'object' || item === null) return []
    const record = item as Record<string, unknown>
    const { productId, size, qty } = record

    if (typeof productId !== 'string' || !priceById.has(productId)) return []
    if (typeof qty !== 'number' || !Number.isSafeInteger(qty) || qty < 1) return []

    return [
      {
        productId,
        size: typeof size === 'string' ? size : null,
        qty,
      },
    ]
  })
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      promoCode: null,
      addItem: (productId, size = null, qty = 1) =>
        set((state) => {
          if (!priceById.has(productId)) return state
          if (!Number.isSafeInteger(qty) || qty < 1) return state

          const existing = state.items.find(
            (item) => item.productId === productId && item.size === size
          )

          if (existing) {
            const nextQty = existing.qty + qty
            if (!Number.isSafeInteger(nextQty)) return state

            return {
              items: state.items.map((item) =>
                item === existing ? { ...item, qty: nextQty } : item
              ),
            }
          }

          return {
            items: [...state.items, { productId, size, qty }],
          }
        }),
      changeQuantity: (productId, size, delta) =>
        set((state) => {
          const existing = state.items.find(
            (item) => item.productId === productId && item.size === size
          )
          if (!existing) return state

          const nextQty = existing.qty + delta
          if (!Number.isSafeInteger(nextQty) || nextQty < 1) return state

          return {
            items: state.items.map((item) =>
              item === existing ? { ...item, qty: nextQty } : item
            ),
          }
        }),
      removeItem: (productId, size) =>
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.productId === productId && item.size === size)
          ),
        })),
      applyPromoCode: (input) => {
        const normalized = input.trim().toUpperCase()
        if (normalized !== promoCodeValue) return false
        set({ promoCode: normalized })
        return true
      },
      removePromoCode: () => set({ promoCode: null }),
    }),
    {
      name: 'notki-dushi-cart',
      storage: jsonStorage,
      partialize: (state) => ({ items: state.items, promoCode: state.promoCode }),
      merge: (persisted, current) => {
        const data = (persisted ?? {}) as { items?: unknown; promoCode?: unknown }
        const items = sanitizeItems(data.items)
        const promoCode = data.promoCode === promoCodeValue ? data.promoCode : null

        return { ...current, items, promoCode }
      },
    }
  )
)
