'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import {
  getCartTotals,
  promoCodeValue,
  promoPercent,
  useCartHydrated,
  useCartStore,
} from '../cart-store'
import { getPriceInKopecks, productSizes, products } from '../catalog-data'
import { CheckoutForm } from './CheckoutForm'

function formatPrice(cents: number): string {
  const rubles = cents / 100
  const formatted = rubles.toLocaleString('ru-RU', {
    maximumFractionDigits: 2,
  })
  return `${formatted} ₽`
}

function generateOrderNumber(): string {
  const array = new Uint8Array(4)
  crypto.getRandomValues(array)
  return Array.from(array, (byte) => byte.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()
}

export function CartContents() {
  const [promoInput, setPromoInput] = useState('')
  const [promoError, setPromoError] = useState('')
  const [orderNumber, setOrderNumber] = useState<string | null>(null)
  const successHeadingRef = useRef<HTMLHeadingElement>(null)

  const items = useCartStore((state) => state.items)
  const promoCode = useCartStore((state) => state.promoCode)
  const changeQuantity = useCartStore((state) => state.changeQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const applyPromoCode = useCartStore((state) => state.applyPromoCode)
  const removePromoCode = useCartStore((state) => state.removePromoCode)
  const clearCart = useCartStore((state) => state.clearCart)

  const hydrated = useCartHydrated()

  const totals = getCartTotals({ items, promoCode })
  const hasDiscount = promoCode === promoCodeValue && totals.discount > 0

  useEffect(() => {
    if (orderNumber && successHeadingRef.current) {
      successHeadingRef.current.focus()
    }
  }, [orderNumber])

  function handleApplyPromo(e: React.FormEvent) {
    e.preventDefault()
    setPromoError('')
    if (!promoInput.trim()) {
      setPromoError('Введите промокод')
      return
    }
    const success = applyPromoCode(promoInput)
    if (!success) {
      setPromoError('Промокод не найден')
      return
    }
    setPromoInput('')
  }

  function handleOrder() {
    const { items } = useCartStore.getState()
    if (items.length === 0) return
    const newOrderNumber = generateOrderNumber()
    setOrderNumber(newOrderNumber)
    clearCart()
  }

  if (!hydrated) {
    return <p className="text-muted">Загружаем корзину…</p>
  }

  if (orderNumber) {
    return (
      <div className="border-t border-line py-8">
        <h2
          ref={successHeadingRef}
          tabIndex={-1}
          className="font-display text-xl tracking-tight outline-none"
        >
          Заказ №{orderNumber} принят
        </h2>
        <p className="mt-2 text-sm text-muted">Это демонстрационный заказ. Данные не отправлены.</p>
        <Link
          href="/#models"
          className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
        >
          <span aria-hidden="true">←</span> К списку шкатулок
        </Link>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="border-t border-line py-8">
        <p className="text-lg text-muted">Ваша корзина пуста.</p>
        <Link
          href="/#models"
          className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
        >
          <span aria-hidden="true">←</span> В каталог
        </Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-x-12">
      <section aria-labelledby="cart-items-title">
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
          <h2 id="cart-items-title" className="font-display text-lg tracking-tight">
            Товары
          </h2>
          <button
            type="button"
            onClick={() => {
              clearCart()
              setPromoInput('')
              setPromoError('')
            }}
            className="inline-flex min-h-11 items-center text-sm text-brand hover:underline"
          >
            Очистить корзину
          </button>
        </div>
        <ul>
          {items.map((item) => {
            const product = products.find((p) => p.id === item.productId)
            if (!product) return null

            const sizeLabel = productSizes.find((s) => s.id === item.size)?.label ?? item.size

            const unitPrice = getPriceInKopecks(product.price, item.size)
            const lineTotal = unitPrice * item.qty

            return (
              <li
                key={`${item.productId}-${item.size}`}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 border-b border-line py-3 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-x-4"
              >
                <span className="col-start-1 row-start-1 block size-16 overflow-hidden">
                  <Image
                    src={product.image}
                    alt=""
                    width={64}
                    height={64}
                    className="size-16 object-cover"
                  />
                </span>

                <div className="col-start-2 row-start-1 min-w-0">
                  <Link
                    href={`/product/${product.slug}`}
                    className="text-sm font-medium hover:text-brand sm:text-base"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-0.5 text-sm text-muted">
                    {sizeLabel} · {formatPrice(unitPrice)} / шт.
                  </p>
                </div>

                <div className="col-span-2 row-start-2 flex flex-wrap items-end justify-end gap-3 sm:col-span-1 sm:col-start-3 sm:row-start-1 sm:flex-col">
                  <p className="text-sm font-semibold tabular-nums">{formatPrice(lineTotal)}</p>
                  <div className="inline-flex items-center border border-line">
                    <button
                      type="button"
                      aria-label={`Уменьшить количество: ${product.name}, ${sizeLabel}`}
                      disabled={item.qty === 1}
                      onClick={() => changeQuantity(item.productId, item.size, -1)}
                      className="grid size-11 place-items-center text-xl text-brand hover:bg-plate disabled:text-muted disabled:opacity-50 disabled:hover:bg-transparent"
                    >
                      −
                    </button>
                    <output className="min-w-9 text-center text-sm tabular-nums">{item.qty}</output>
                    <button
                      type="button"
                      aria-label={`Увеличить количество: ${product.name}, ${sizeLabel}`}
                      onClick={() => changeQuantity(item.productId, item.size, 1)}
                      className="grid size-11 place-items-center text-xl text-brand hover:bg-plate"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    aria-label={`Удалить: ${product.name}, ${sizeLabel}`}
                    onClick={() => removeItem(item.productId, item.size)}
                    className="inline-flex min-h-11 items-center px-1 text-xs text-muted hover:text-brand"
                  >
                    Удалить
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-labelledby="cart-summary-title" className="self-start bg-plate p-5">
        <h2 id="cart-summary-title" className="font-display text-xl tracking-tight">
          Ваш заказ
        </h2>

        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt>Товары</dt>
            <dd className="tabular-nums">{formatPrice(totals.subtotal)}</dd>
          </div>
          {hasDiscount && (
            <div className="flex justify-between text-brand">
              <dt>Скидка ({promoPercent}%)</dt>
              <dd className="tabular-nums">−{formatPrice(totals.discount)}</dd>
            </div>
          )}
          <div className="flex justify-between border-t border-line pt-2 text-base font-semibold">
            <dt>Сумма за товары</dt>
            <dd className="tabular-nums">
              <span role="status">{formatPrice(totals.total)}</span>
            </dd>
          </div>
        </dl>

        <div className="mt-5 border-t border-line pt-4">
          <label htmlFor="promo" className="block text-sm font-medium">
            Промокод
          </label>
          <p id="promo-hint" className="mt-1 text-xs text-muted">
            Введите {promoCodeValue} для скидки {promoPercent}%
          </p>
          <form onSubmit={handleApplyPromo} className="mt-2 flex gap-2">
            <input
              id="promo"
              type="text"
              value={promoInput}
              onChange={(e) => {
                setPromoInput(e.target.value)
                setPromoError('')
              }}
              aria-invalid={promoError ? true : undefined}
              aria-describedby={promoError ? 'promo-error' : 'promo-hint'}
              className="min-h-11 min-w-0 flex-1 border border-line px-3 text-sm"
            />
            <button
              type="submit"
              className="min-h-11 bg-brand px-4 text-sm font-semibold text-white hover:bg-brand/90"
            >
              Применить
            </button>
          </form>
          {promoError && (
            <p id="promo-error" role="alert" className="mt-1 text-sm text-brand">
              {promoError}
            </p>
          )}
          {promoCode && (
            <div className="mt-2 flex items-center gap-2">
              <p className="text-sm text-brand">Промокод {promoCode} активен</p>
              <button
                type="button"
                onClick={removePromoCode}
                className="text-xs text-muted hover:text-brand"
              >
                Убрать
              </button>
            </div>
          )}
        </div>

        <CheckoutForm cartTotal={totals.total} formatPrice={formatPrice} onOrder={handleOrder} />
      </section>
    </div>
  )
}
