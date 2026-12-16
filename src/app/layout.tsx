import type { Metadata } from 'next'
import { Onest } from 'next/font/google'
import Link from 'next/link'
import { CartBadge } from './CartBadge'
import { CartHydration } from './CartHydration'
import './globals.css'

const onest = Onest({ subsets: ['cyrillic', 'latin'], variable: '--font-onest' })

const siteName = 'Нотки души'
const title = `${siteName} — музыкальные шкатулки`
const description = 'Магазин музыкальных шкатулок с уникальным звуком'

export const metadata: Metadata = {
  metadataBase: new URL('https://notes-of-soul.danyatochka.ru'),
  title,
  description,
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName,
    title,
    description,
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={onest.variable}>
      <body className="bg-surface font-sans text-ink antialiased">
        <CartHydration />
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
