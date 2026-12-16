import type { Metadata } from 'next'
import Link from 'next/link'
import { CartContents } from './CartContents'

export const metadata: Metadata = {
  title: 'Корзина и оформление заказа — Нотки души',
  description: 'Корзина музыкальных шкатулок, выбор доставки и оформление заказа.',
}

export default function CheckoutPage() {
  return (
    <article
      aria-labelledby="checkout-title"
      className="mx-auto max-w-360 px-5 pt-4 pb-12 sm:px-8 sm:pt-6 lg:px-11"
    >
      <Link
        href="/#models"
        className="mb-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
      >
        <span aria-hidden="true">←</span> К списку шкатулок
      </Link>

      <h1
        id="checkout-title"
        className="mb-5 font-display text-[clamp(2.15rem,6.6vw,5.8rem)] leading-[0.98] tracking-[-0.06em] sm:mb-8"
      >
        Корзина и оформление
      </h1>

      <CartContents />
    </article>
  )
}
