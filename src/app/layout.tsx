import { Onest } from 'next/font/google'
import Link from 'next/link'
import { CartBadge } from './CartBadge'
import './globals.css'

const onest = Onest({ subsets: ['cyrillic', 'latin'], variable: '--font-onest' })

export const metadata = {
  title: 'Нотки души — музыкальные шкатулки',
  description: 'Магазин музыкальных шкатулок с уникальным звуком',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={onest.variable}>
      <body className="bg-surface font-sans text-ink antialiased">
        <header className="border-b border-line">
          <div className="mx-auto flex min-h-15 max-w-360 flex-wrap items-center justify-between gap-x-1.5 gap-y-0 px-4 sm:gap-x-4 sm:px-8 lg:px-11">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-xl tracking-tight sm:text-2xl"
            >
              <span className="text-brand">
                <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
                  <path
                    d="M5 9v6m4-9v12m6-14v16m4-11v6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              Нотки души
            </Link>
            <div className="flex items-center gap-3">
              <CartBadge />
              <Link
                href="/#models"
                className="inline-flex min-h-11 max-w-24 items-center py-3 text-xs font-medium hover:text-brand sm:text-sm md:hidden"
              >
                К списку шкатулок
              </Link>
            </div>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}
