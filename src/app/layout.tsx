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
          <div className="mx-auto grid min-h-15 max-w-360 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-1.5 px-4 min-[420px]:grid-cols-[minmax(0,1fr)_auto_auto] min-[420px]:gap-x-4 sm:px-8 md:grid-cols-[minmax(0,1fr)_auto] lg:px-11">
            <Link
              href="/"
              className="col-start-1 row-start-1 inline-flex items-center gap-2.5 justify-self-start font-display text-xl tracking-tight sm:text-2xl"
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
            <div className="col-start-2 row-start-1">
              <CartBadge />
            </div>
            <Link
              href="/#models"
              className="col-start-1 row-start-2 inline-flex min-h-11 items-center justify-self-start py-3 text-xs font-medium hover:text-brand sm:text-sm min-[420px]:col-start-3 min-[420px]:row-start-1 md:hidden"
            >
              К списку шкатулок
            </Link>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}
