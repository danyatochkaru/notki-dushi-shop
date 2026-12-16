'use client'

import { useEffect } from 'react'
import { useCartStore } from './cart-store'

export function CartHydration() {
  useEffect(() => {
    if (!useCartStore.persist.hasHydrated()) {
      void useCartStore.persist.rehydrate()
    }
  }, [])

  return null
}
