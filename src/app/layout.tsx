import './globals.css'

export const metadata = {
  title: 'Нотки души — музыкальные шкатулки',
  description: 'Магазин музыкальных шкатулок с уникальным звуком',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="bg-stone-50 text-stone-900 antialiased">
        <header className="border-b border-stone-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-stone-900">
              Нотки души
            </h1>
            <p className="mt-1 text-sm text-stone-600">Музыкальная мастерская</p>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}
