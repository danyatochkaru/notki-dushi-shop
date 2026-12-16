import { useState } from 'react'

type CheckoutFormProps = {
  cartTotal: number
  formatPrice: (kopecks: number) => string
  onOrder: () => void
}

const COURIER_FEE = 30_000

export function CheckoutForm({ cartTotal, formatPrice, onOrder }: CheckoutFormProps) {
  const [delivery, setDelivery] = useState<'pickup' | 'courier' | ''>('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [errors, setErrors] = useState<{
    name?: string
    phone?: string
    delivery?: string
    address?: string
  }>({})

  const deliveryCost = delivery === 'courier' ? COURIER_FEE : 0
  const grandTotal = cartTotal + deliveryCost

  function validateName(value: string): string | undefined {
    if (!value.trim()) return 'Введите имя'
    return undefined
  }

  function validatePhone(value: string): string | undefined {
    if (!value.trim()) return 'Введите телефон'
    const digits = value.replace(/[\s()+-]/g, '')
    if (!/^\d+$/.test(digits)) return 'Допустимы только цифры, пробелы, скобки, дефисы и +'
    if (digits.length < 10 || digits.length > 15) return 'Телефон должен содержать 10–15 цифр'
    return undefined
  }

  function validateAddress(value: string): string | undefined {
    if (!value.trim()) return 'Введите адрес доставки'
    return undefined
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const nameError = validateName(name)
    const phoneError = validatePhone(phone)
    const deliveryError = delivery === '' ? 'Выберите способ доставки' : undefined
    const addressError = delivery === 'courier' ? validateAddress(address) : undefined

    if (nameError || phoneError || deliveryError || addressError) {
      setErrors({
        name: nameError,
        phone: phoneError,
        delivery: deliveryError,
        address: addressError,
      })
      const firstInvalidField = nameError
        ? '#name'
        : phoneError
          ? '#phone'
          : deliveryError
            ? 'input[name="delivery"]'
            : '#address'
      e.currentTarget.querySelector<HTMLInputElement>(firstInvalidField)?.focus()
      return
    }

    onOrder()
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-5 border-t border-line pt-4">
      <h3 className="font-display text-lg tracking-tight">Оформление заказа</h3>

      <div className="mt-4">
        <label htmlFor="name" className="block text-sm font-medium">
          Имя <span className="text-brand">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            setErrors((prev) => ({ ...prev, name: undefined }))
          }}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className="mt-1 min-h-11 w-full border border-line px-3 text-sm"
        />
        {errors.name && (
          <p id="name-error" role="alert" className="mt-1 text-sm text-brand">
            {errors.name}
          </p>
        )}
      </div>

      <div className="mt-4">
        <label htmlFor="phone" className="block text-sm font-medium">
          Телефон <span className="text-brand">*</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value)
            setErrors((prev) => ({ ...prev, phone: undefined }))
          }}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? 'phone-error' : undefined}
          className="mt-1 min-h-11 w-full border border-line px-3 text-sm"
        />
        {errors.phone && (
          <p id="phone-error" role="alert" className="mt-1 text-sm text-brand">
            {errors.phone}
          </p>
        )}
      </div>

      <fieldset
        className="mt-4"
        aria-invalid={errors.delivery ? true : undefined}
        aria-describedby={errors.delivery ? 'delivery-error' : undefined}
      >
        <legend className="text-sm font-medium">
          Способ доставки <span className="text-brand">*</span>
        </legend>
        <div className="mt-2 space-y-1">
          <label className="flex min-h-11 items-center gap-2 text-sm focus-within:outline focus-within:outline-2 focus-within:outline-brand">
            <input
              type="radio"
              name="delivery"
              value="pickup"
              required
              checked={delivery === 'pickup'}
              onChange={() => {
                setDelivery('pickup')
                setErrors((prev) => ({ ...prev, delivery: undefined }))
              }}
              className="size-4"
            />
            <span>Самовывоз (бесплатно)</span>
          </label>
          <label className="flex min-h-11 items-center gap-2 text-sm focus-within:outline focus-within:outline-2 focus-within:outline-brand">
            <input
              type="radio"
              name="delivery"
              value="courier"
              required
              checked={delivery === 'courier'}
              onChange={() => {
                setDelivery('courier')
                setErrors((prev) => ({ ...prev, delivery: undefined }))
              }}
              className="size-4"
            />
            <span>Курьер (+{formatPrice(COURIER_FEE)})</span>
          </label>
        </div>
        {errors.delivery && (
          <p id="delivery-error" role="alert" className="mt-1 text-sm text-brand">
            {errors.delivery}
          </p>
        )}
      </fieldset>

      {delivery === 'courier' && (
        <div className="mt-4">
          <label htmlFor="address" className="block text-sm font-medium">
            Адрес доставки <span className="text-brand">*</span>
          </label>
          <input
            id="address"
            name="address"
            type="text"
            autoComplete="street-address"
            required
            value={address}
            onChange={(e) => {
              setAddress(e.target.value)
              setErrors((prev) => ({ ...prev, address: undefined }))
            }}
            aria-invalid={errors.address ? true : undefined}
            aria-describedby={errors.address ? 'address-error' : undefined}
            className="mt-1 min-h-11 w-full border border-line px-3 text-sm"
          />
          {errors.address && (
            <p id="address-error" role="alert" className="mt-1 text-sm text-brand">
              {errors.address}
            </p>
          )}
        </div>
      )}

      <div className="mt-5 border-t border-line pt-4">
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt>Доставка</dt>
            <dd className="tabular-nums">
              {delivery === '' ? '—' : deliveryCost === 0 ? 'Бесплатно' : formatPrice(deliveryCost)}
            </dd>
          </div>
          <div className="flex justify-between border-t border-line pt-2 text-base font-semibold">
            <dt>Итого</dt>
            <dd className="tabular-nums">
              <span role="status" aria-live="polite">
                {formatPrice(grandTotal)}
              </span>
            </dd>
          </div>
        </dl>
      </div>

      <button
        type="submit"
        className="mt-4 min-h-11 w-full bg-brand px-4 text-sm font-semibold text-white hover:bg-brand/90"
      >
        Оформить заказ
      </button>

      <p className="mt-2 text-xs text-muted">Демонстрационный заказ. Данные не отправляются.</p>
    </form>
  )
}
