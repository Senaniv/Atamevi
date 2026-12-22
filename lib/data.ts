export type Unit = 'ədəd' | 'l' | 'kq' | 'şüşə' | 'dəstə'

export interface Product {
  id: string
  title: string
  category: string
  price: number
  unit: Unit
  step: number
  emoji: string
  description: string
  tag?: string
}

export interface CartItem extends Product {
  qty: number
}

export interface ReadyBasketDef {
  id: string
  title: string
  subtitle: string
  emoji: string
  items: { productId: string; qty: number }[]
  totalLabel: string
}

export const DELIVERY_FEE = 3

export function isImageSrc(value: string): boolean {
  return value.startsWith('data:image') || value.startsWith('http') || value.startsWith('/')
}

export function roundQty(qty: number): number {
  return Math.round(qty * 100) / 100
}

export function calculateBasketTotal(
  items: { productId: string; qty: number }[],
  products: Product[]
): number {
  return items.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId)
    return product ? sum + product.price * item.qty : sum
  }, 0)
}

export function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`
  }
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`
}

export const PRODUCTS: Product[] = [
  {
    id: 'egg',
    title: 'Kənd Yumurtası',
    category: 'Süd-Yumurta',
    price: 0.35,
    unit: 'ədəd',
    step: 10,
    emoji: '/products/egg.webp',
    description: 'Tovuz kəndinin sərbəst gəzən toyuqlarından təzə günlük yumurta.',
    tag: 'Ən Çox Satılan',
  },
  {
    id: 'milk',
    title: 'İnək Südü',
    category: 'Süd-Yumurta',
    price: 1.20,
    unit: 'l',
    step: 1,
    emoji: '/products/milk.webp',
    description: 'Hər səhər sağılan, yağlı, təbii inək südü. Filtrsiz, qatqısız.',
    tag: 'Organik',
  },
  {
    id: 'beef',
    title: 'Dana Əti (Sümüksüz)',
    category: 'Ət Məhsulları',
    price: 18.50,
    unit: 'kq',
    step: 0.5,
    emoji: '/products/beef.webp',
    description: 'Kənd şəraitində böyüdülmüş danadan sümüksüz, təmiz ət.',
    tag: 'Premium',
  },
  {
    id: 'honey',
    title: 'Dağ Balı (Məcun)',
    category: 'Bal-Mum',
    price: 28.00,
    unit: 'kq',
    step: 0.5,
    emoji: '/products/honey.webp',
    description: 'Tovuz dağlarının çiçəklərindən yığılan, süzgəcdən keçirilməmiş xam bal.',
    tag: 'Nadir',
  },
  {
    id: 'butter',
    title: 'Nehrə Yağı',
    category: 'Süd Məhsulları',
    price: 22.00,
    unit: 'kq',
    step: 0.5,
    emoji: '/products/butter.webp',
    description: 'Ənənəvi nehrə üsulu ilə hazırlanan təbii sarı yağ.',
    tag: 'Ənənəvi',
  },
  {
    id: 'cheese',
    title: 'Kənd Pendiri',
    category: 'Süd Məhsulları',
    price: 12.00,
    unit: 'kq',
    step: 0.5,
    emoji: '/products/cheese.webp',
    description: 'Duzlu suda yetişdirilmiş, əl ilə hazırlanan ağ pendir.',
  },
  {
    id: 'katiq',
    title: 'Ev Qatığı',
    category: 'Süd Məhsulları',
    price: 2.50,
    unit: 'l',
    step: 1,
    emoji: '/products/katiq.webp',
    description: 'Qaynaq südündən hazırlanmış, qaymaqlı ev qatığı.',
  },
  {
    id: 'walnut',
    title: 'Qoz (Soyulmuş)',
    category: 'Quru Meyvə',
    price: 14.00,
    unit: 'kq',
    step: 0.5,
    emoji: '/products/walnut.webp',
    description: 'Kənd bağından yeni çıxarılmış, əl ilə soyulmuş iri qoz içi.',
    tag: 'Mövsümi',
  },
  {
    id: 'chicken',
    title: 'Kənd Toyuğu',
    category: 'Ət Məhsulları',
    price: 9.00,
    unit: 'kq',
    step: 1,
    emoji: '/products/chicken.webp',
    description: 'Azad gəzən, taxılla böyüdülmüş ağır kənd toyuğu.',
    tag: 'Təzə',
  },
  {
    id: 'potato',
    title: 'Tovuz Kartofu',
    category: 'Tərəvəz',
    price: 1.20,
    unit: 'kq',
    step: 1,
    emoji: '/products/potato.webp',
    description: 'Tovuzun məşhur, dadlı və bol nişastalı təbii kənd kartofu.',
    tag: 'Mövsümi',
  },
  {
    id: 'tomato',
    title: 'Kənd Pomidoru',
    category: 'Tərəvəz',
    price: 2.20,
    unit: 'kq',
    step: 1,
    emoji: '/products/tomato.webp',
    description: 'Açıq sahədə yetişdirilmiş, ətirli və şirin kənd pomidoru.',
    tag: 'Təzə',
  },
  {
    id: 'alca',
    title: 'Dağ Alçası (Göyəm)',
    category: 'Meyvə',
    price: 3.50,
    unit: 'kq',
    step: 0.5,
    emoji: '/products/alca.webp',
    description: 'Tovuz dağ yamaclarından toplanmış təbii turşməzə göyəm və alça.',
    tag: 'Mövsümi',
  },
  {
    id: 'cherry',
    title: 'Qara Gilas',
    category: 'Meyvə',
    price: 5.00,
    unit: 'kq',
    step: 0.5,
    emoji: '/products/cherry.webp',
    description: 'Kənd bağından dərilmiş şirin, iri və sulu qara gilas.',
    tag: 'Yeni',
  },
]

export const READY_BASKETS: ReadyBasketDef[] = [
  {
    id: 'xengel',
    title: 'Xəngəl Səbəti',
    subtitle: 'Kənd süfrəsinin ən klassik dadı',
    emoji: '/baskets/xengel.webp',
    items: [
      { productId: 'katiq', qty: 2 },
      { productId: 'butter', qty: 0.5 },
      { productId: 'cheese', qty: 0.5 },
      { productId: 'egg', qty: 10 },
    ],
    totalLabel: '≈ 25.50 AZN dəyərindədir',
  },
  {
    id: 'breakfast',
    title: 'Səhər Yeməyi Səbəti',
    subtitle: '3 günlük ailə səhər yeməyi dəsti',
    emoji: '/baskets/breakfast.webp',
    items: [
      { productId: 'egg', qty: 20 },
      { productId: 'milk', qty: 3 },
      { productId: 'honey', qty: 0.5 },
      { productId: 'butter', qty: 0.5 },
      { productId: 'cheese', qty: 0.5 },
      { productId: 'katiq', qty: 1 },
    ],
    totalLabel: '≈ 44.10 AZN dəyərindədir',
  },
  {
    id: 'eloba',
    title: 'El Oba Səbəti',
    subtitle: 'Mövsümə uyğun bütün məhsullar',
    emoji: '/baskets/eloba.webp',
    items: [
      { productId: 'egg', qty: 20 },
      { productId: 'milk', qty: 2 },
      { productId: 'cheese', qty: 0.5 },
      { productId: 'potato', qty: 2 },
      { productId: 'tomato', qty: 2 },
      { productId: 'alca', qty: 1 },
    ],
    totalLabel: '≈ 25.70 AZN dəyərindədir',
  },
]

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  emoji: string
  readTime: string
  category: string
  accent: string
  bg: string
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog1',
    title: 'Məcun Balın Möcüzələri',
    excerpt:
      'Tovuz dağlarında yığılan xam bal immunitet sistemini gücləndirir, antibakterial xüsusiyyətlərə malikdir və enerji mənbəyi kimi ümumi sağlamlığa böyük töhfə verir.',
    content:
      'Tovuz dağlarının yüksək çəmənliklərində müxtəlif dağ çiçəklərindən toplanan xam bal termik emaldan keçmədiyi üçün bütün təbii fermentlərini, vitamin və minerallarını qoruyur. Səhər acqarına ilıq su və ya qaymaqla bir çay qaşığı məcun bal qəbul etmək həm enerji verir, həm də mövsümi soyuqdəymələrə qarşı orqanizmin müqavimətini artırır. Balı həmişə quru, sərin və günəş işığından uzaq yerdə saxlamaq tövsiyə olunur.',
    emoji: '/blog/blog1.webp',
    readTime: '3 dəq',
    category: 'Sağlamlıq',
    accent: '#d97706',
    bg: '#fdf4dc',
  },
  {
    id: 'blog2',
    title: 'Nehrə Yağının Faydaları',
    excerpt:
      'Sənaye yağlarından fərqli olaraq nehrə yağı omega-3 və K2 vitamini baxımından zəngindir, ürək sağlamlığını dəstəkləyir və immun sisteminizi möhkəmləndirir.',
    content:
      'Ənənəvi nehrə üsulu ilə təbii kənd qatığından çalınan sarı yağ özünəməxsus ətri və tərkibi ilə seçilir. Sərbəst otlayan inəklərin südündən hazırlandığı üçün yağda həll olunan A, D, E və K2 vitaminləri ilə zəngindir. İsti xəngəl, kətə, səhər yeməyi və uşaq qidaları üçün ideal seçimdir.',
    emoji: '/blog/blog2.webp',
    readTime: '4 dəq',
    category: 'Qida Elmi',
    accent: '#b45309',
    bg: '#faf0cf',
  },
  {
    id: 'blog3',
    title: 'Kənd vs Fabrik Yumurtası',
    excerpt:
      'Omega-6/Omega-3 nisbəti, D vitamini miqdarı, sarısının rəngi — kənd yumurtasını fərqli edən elmi faktlar. Oxuyun, seçiminizi bilin.',
    content:
      'Sərbəst gəzən kənd toyuqları təbii ot, toxum və günəş işığı ilə qidalandığı üçün onların yumurtası daha parlaq narıncı sarıya, daha sıx ağa və daha zəngin qida dəyərinə malik olur. Araşdırmalar göstərir ki, kənd yumurtasında D vitamini və omega-3 yağ turşularının miqdarı qapalı şəraitdə yetişdirilən toyuqların yumurtası ilə müqayisədə daha yüksəkdir.',
    emoji: '/blog/blog3.webp',
    readTime: '5 dəq',
    category: 'Müqayisə',
    accent: '#2d5a27',
    bg: '#eaf5e6',
  },
]

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'Bakıya çatdırılma neçə gün çəkir?',
    answer:
      'Sifarişiniz qəbul edildikdən sonra Tovuzdan Bakıya standart çatdırılma 1–2 iş günü ərzində həyata keçirilir. Cümə axşamı saat 18:00-dan sonra verilən sifarişlər növbəti həftənin başında çatdırılır.',
  },
  {
    id: 'faq2',
    question: 'Süd və ət məhsulları buz paketi ilə göndərilirmi?',
    answer:
      'Bəli! Bütün temperaturhəssas məhsullar (süd, ət, qatıq, pendir) termosumkada buz paketləri ilə göndərilir. Qış mövsümündə bu xidmət pulsuzdur, yay aylarında isə 2 AZN əlavə paketləmə haqqı tətbiq olunur.',
  },
  {
    id: 'faq3',
    question: 'Özüm istədiyim məhsulları seçib fərdi səbət yarada bilərəmmi?',
    answer:
      'Əlbəttə! Saytımızda istədiyiniz məhsulları qram/litr/ədəd üzrə özünüz seçib "Səbəti Özün Yığ" funksiyasından istifadə edə bilərsiniz. Hazır səbətlər isə tez sifarişçilər üçün nəzərdə tutulub.',
  },
  {
    id: 'faq4',
    question: 'Məhsulların keyfiyyətinə zəmanət verirsinizmi?',
    answer:
      'Hər məhsul bilavasitə Tovuz kənd ailələrindən, mənşəyi məlum fermalardan təmin edilir. Çatdırılma zamanı hər hansı keyfiyyət problemi yaranarsa, sifarişi 24 saat ərzində tam geri qaytarırıq.',
  },
]

// Safe localStorage store factory compatible with React useSyncExternalStore
function createStoredCollection<T>(
  key: string,
  eventName: string,
  fallback: T,
  migrate?: (value: T) => T
) {
  let cachedRaw: string | null | undefined = undefined
  let cachedValue: T = fallback

  const getSnapshot = (): T => {
    if (typeof window === 'undefined') return fallback
    try {
      const raw = localStorage.getItem(key)
      if (raw === cachedRaw) return cachedValue
      cachedRaw = raw
      if (!raw) {
        cachedValue = fallback
        return cachedValue
      }
      const parsed = JSON.parse(raw) as T
      cachedValue = migrate ? migrate(parsed) : parsed
      return cachedValue
    } catch {
      return fallback
    }
  }

  const getServerSnapshot = (): T => fallback

  const subscribe = (callback: () => void): (() => void) => {
    if (typeof window === 'undefined') return () => {}
    const onCustom = () => callback()
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === key) callback()
    }
    window.addEventListener(eventName, onCustom)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(eventName, onCustom)
      window.removeEventListener('storage', onStorage)
    }
  }

  const save = (value: T): boolean => {
    if (typeof window === 'undefined') return false
    try {
      const raw = JSON.stringify(value)
      localStorage.setItem(key, raw)
      cachedRaw = raw
      cachedValue = value
      window.dispatchEvent(new Event(eventName))
      return true
    } catch {
      return false
    }
  }

  return { getSnapshot, getServerSnapshot, subscribe, save }
}

function migrateFAQs(faqs: FAQItem[]): FAQItem[] {
  return faqs.map((item) => {
    if (item.id === 'faq1') {
      const question =
        item.question === 'Tovuza çatdırılma neçə günə aparır?' ||
        item.question === 'Bakıya çatdırılma neçə günə çəkir?'
          ? 'Bakıya çatdırılma neçə gün çəkir?'
          : item.question
      const answer = item.answer.replace('Tovuz kəndindən Bakıya', 'Tovuzdan Bakıya')
      return { ...item, question, answer }
    }
    if (item.id === 'faq3') {
      return { ...item, answer: item.answer.replace('gramm/litr/ədəd', 'qram/litr/ədəd') }
    }
    if (item.id === 'faq4') {
      return { ...item, answer: item.answer.replace('temin edilir', 'təmin edilir') }
    }
    return item
  })
}

const faqsStore = createStoredCollection<FAQItem[]>('atam_faqs', 'atam_faqs_change', FAQ_ITEMS, migrateFAQs)
export const getStoredFAQs = faqsStore.getSnapshot
export const getServerFAQs = faqsStore.getServerSnapshot
export const subscribeFAQs = faqsStore.subscribe
export const setStoredFAQs = faqsStore.save

const DEFAULT_PRODUCT_IMAGES: Record<string, string> = {
  egg: '/products/egg.webp',
  milk: '/products/milk.webp',
  beef: '/products/beef.webp',
  honey: '/products/honey.webp',
  butter: '/products/butter.webp',
  cheese: '/products/cheese.webp',
  katiq: '/products/katiq.webp',
  walnut: '/products/walnut.webp',
  chicken: '/products/chicken.webp',
  potato: '/products/potato.webp',
  tomato: '/products/tomato.webp',
  alca: '/products/alca.webp',
  cherry: '/products/cherry.webp',
}

function migrateProducts(products: Product[]): Product[] {
  return products.map((p) => {
    const defaultImg = DEFAULT_PRODUCT_IMAGES[p.id]
    if (defaultImg && !isImageSrc(p.emoji)) {
      return { ...p, emoji: defaultImg }
    }
    return p
  })
}

const productsStore = createStoredCollection<Product[]>('atam_products', 'atam_products_change', PRODUCTS, migrateProducts)
export const getStoredProducts = productsStore.getSnapshot
export const getServerProducts = productsStore.getServerSnapshot
export const subscribeProducts = productsStore.subscribe
export const setStoredProducts = productsStore.save

const DEFAULT_BASKET_IMAGES: Record<string, string> = {
  xengel: '/baskets/xengel.webp',
  breakfast: '/baskets/breakfast.webp',
  eloba: '/baskets/eloba.webp',
}

function migrateBaskets(baskets: ReadyBasketDef[]): ReadyBasketDef[] {
  return baskets.map((b) => {
    const defaultImg = DEFAULT_BASKET_IMAGES[b.id]
    if (defaultImg && !isImageSrc(b.emoji)) {
      return { ...b, emoji: defaultImg }
    }
    return b
  })
}

const basketsStore = createStoredCollection<ReadyBasketDef[]>('atam_baskets', 'atam_baskets_change', READY_BASKETS, migrateBaskets)
export const getStoredBaskets = basketsStore.getSnapshot
export const getServerBaskets = basketsStore.getServerSnapshot
export const subscribeBaskets = basketsStore.subscribe
export const setStoredBaskets = basketsStore.save

export interface Order {
  id: string
  customerName: string
  customerSurname: string
  phone: string
  date: string
  items: string
  total: number
  deliveryMethod: string
  status: string
}

const DEFAULT_ORDERS: Order[] = [
  {
    id: 'ORD-5401',
    customerName: 'Nigar',
    customerSurname: 'Əliyeva',
    phone: '0502345678',
    date: '2026-06-23',
    items: 'Kənd Yumurtası (30 ədəd), Nehrə Yağı (1.5 kq), Ev Qatığı (2 l)',
    total: 51.50,
    deliveryMethod: 'Avtovağzala (Pulsuz)',
    status: 'Gözləmədə'
  },
  {
    id: 'ORD-5402',
    customerName: 'Elşən',
    customerSurname: 'Məmmədov',
    phone: '0779876543',
    date: '2026-06-22',
    items: 'Dana Əti (Sümüksüz) (3 kq), Kənd Pendiri (2 kq)',
    total: 79.50,
    deliveryMethod: 'Ünvana (3 AZN)',
    status: 'Yoldadır'
  }
]

const ordersStore = createStoredCollection<Order[]>('atam_orders', 'atam_orders_change', DEFAULT_ORDERS)
export const getStoredOrders = ordersStore.getSnapshot
export const getServerOrders = ordersStore.getServerSnapshot
export const subscribeOrders = ordersStore.subscribe
export const setStoredOrders = ordersStore.save

export interface CartEntry {
  productId: string
  qty: number
}

const DEFAULT_CART: CartEntry[] = []

const cartStore = createStoredCollection<CartEntry[]>('atam_cart', 'atam_cart_change', DEFAULT_CART)
export const getStoredCart = cartStore.getSnapshot
export const getServerCart = cartStore.getServerSnapshot
export const subscribeCart = cartStore.subscribe
export const setStoredCart = cartStore.save

