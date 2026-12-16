import Link from 'next/link'

export default function ProductNotFound() {
  return (
    <section className="mx-auto max-w-360 px-5 py-10 sm:px-8 lg:px-11">
      <h1 className="font-display text-3xl tracking-tight sm:text-4xl">Шкатулка не найдена</h1>
      <Link
        href="/"
        className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-brand underline underline-offset-4"
      >
        Вернуться в каталог
      </Link>
    </section>
  )
}
