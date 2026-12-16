export type Category = 'wooden' | 'metal' | 'glass' | 'vintage'

export type Product = {
  id: string
  name: string
  description: string
  price: number
  oldPrice?: number
  category: Category
  soundId: string
  slug: string
  melody: number[]
  image: string
}

export const defaultProductSize = 'standard'

export const productSizes: { id: string; label: string }[] = [
  { id: defaultProductSize, label: 'Стандартная' },
  { id: 'compact', label: 'Компактная' },
]

export const categories: { id: Category; label: string }[] = [
  { id: 'wooden', label: 'Деревянные' },
  { id: 'metal', label: 'Металлические' },
  { id: 'glass', label: 'Стеклянные' },
  { id: 'vintage', label: 'Винтажные' },
]

export function getPriceInKopecks(price: number, size: string | null): number {
  if (size === 'compact') return Math.round(price * 90)
  return Math.round(price * 100)
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Шкатулка «Весенний вальс»',
    description: 'Классическая деревянная шкатулка с нежной мелодией вальса',
    price: 4500,
    oldPrice: 5200,
    category: 'wooden',
    soundId: 'spring-waltz',
    slug: 'spring-waltz',
    melody: [523.25, 659.25, 783.99, 659.25, 523.25, 659.25, 783.99],
    image: '/images/product-1.jpg',
  },
  {
    id: '2',
    name: 'Шкатулка «Ночная симфония»',
    description: 'Металлическая шкатулка с глубоким звучанием оркестровых нот',
    price: 6800,
    category: 'metal',
    soundId: 'night-symphony',
    slug: 'night-symphony',
    melody: [261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 261.63],
    image: '/images/product-2.jpg',
  },
  {
    id: '3',
    name: 'Шкатулка «Хрустальные огни»',
    description: 'Стеклянная шкатулка с переливчивым звонким звуком',
    price: 5200,
    oldPrice: 6100,
    category: 'glass',
    soundId: 'crystal-lights',
    slug: 'crystal-lights',
    melody: [659.25, 783.99, 987.77, 1174.66, 987.77, 783.99, 659.25],
    image: '/images/product-3.jpg',
  },
  {
    id: '4',
    name: 'Шкатулка «Старый друг»',
    description: 'Винтажная шкатулка с ностальгической мелодией прошлых лет',
    price: 7500,
    category: 'vintage',
    soundId: 'old-friend',
    slug: 'old-friend',
    melody: [440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 440.0],
    image: '/images/product-4.jpg',
  },
  {
    id: '5',
    name: 'Шкатулка «Лесная песня»',
    description: 'Деревянная шкатулка с бодрым лесным мотивом',
    price: 3800,
    oldPrice: 4500,
    category: 'wooden',
    soundId: 'forest-song',
    slug: 'forest-song',
    melody: [349.23, 440.0, 523.25, 440.0, 349.23, 440.0, 523.25],
    image: '/images/product-5.jpg',
  },
  {
    id: '6',
    name: 'Шкатулка «Звёздная пыль»',
    description: 'Стеклянная шкатулка с таинственным ночным звучанием',
    price: 8200,
    category: 'glass',
    soundId: 'stardust',
    slug: 'stardust',
    melody: [880.0, 1046.5, 1174.66, 1318.51, 1174.66, 1046.5, 880.0],
    image: '/images/product-6.jpg',
  },
]
