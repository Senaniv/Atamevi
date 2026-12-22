'use client'

import { useState, useMemo, useSyncExternalStore } from 'react'
import HeroSection from '@/components/HeroSection'
import SearchBar from '@/components/SearchBar'
import ProductGrid from '@/components/ProductGrid'
import ReadyBaskets from '@/components/ReadyBaskets'
import BlogSection from '@/components/BlogSection'
import FAQSection from '@/components/FAQSection'
import FloatingBasket from '@/components/FloatingBasket'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import DeliveryBanner from '@/components/DeliveryBanner'
import AboutSection from '@/components/AboutSection'
import ReviewsSection from '@/components/ReviewsSection'
import {
  CartItem,
  Product,
  getStoredProducts,
  getServerProducts,
  subscribeProducts,
  getStoredBaskets,
  getServerBaskets,
  subscribeBaskets,
  getStoredCart,
  getServerCart,
  subscribeCart,
  setStoredCart,
  roundQty,
} from '@/lib/data'

export default function Home() {
  const products = useSyncExternalStore(subscribeProducts, getStoredProducts, getServerProducts)
  const baskets = useSyncExternalStore(subscribeBaskets, getStoredBaskets, getServerBaskets)
  const cartEntries = useSyncExternalStore(subscribeCart, getStoredCart, getServerCart)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [basketOpen, setBasketOpen] = useState(false)

  // Derive cart items and quantities live from products so price/title edits stay synced
  const cart = useMemo<CartItem[]>(() => {
    return cartEntries
      .map((entry) => {
        const product = products.find((p) => p.id === entry.productId)
        return product ? { ...product, qty: entry.qty } : null
      })
      .filter((item): item is CartItem => item !== null)
  }, [cartEntries, products])

  const quantities = useMemo<Record<string, number>>(() => {
    const map: Record<string, number> = {}
    cart.forEach((item) => {
      map[item.id] = item.qty
    })
    return map
  }, [cart])

  const filteredProducts = useMemo(() => {
    if (products.length === 0) return []
    
    let list = products

    // Filter by selected category
    if (selectedCategory !== 'all') {
      if (selectedCategory === 'Ət Məhsulları') {
        list = list.filter(p => p.category === 'Ət Məhsulları')
      } else if (selectedCategory === 'Süd') {
        list = list.filter(p => p.category === 'Süd Məhsulları' || p.category === 'Süd-Yumurta')
      } else if (selectedCategory === 'Meyvə') {
        list = list.filter(p => p.category === 'Meyvə')
      } else if (selectedCategory === 'Tərəvəz') {
        list = list.filter(p => p.category === 'Tərəvəz')
      } else if (selectedCategory === 'Çərəz') {
        list = list.filter(p => p.category === 'Quru Meyvə' || p.category === 'Bal-Mum')
      }
    }

    if (!search.trim()) return list
    const q = search.toLowerCase()
    return list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    )
  }, [search, products, selectedCategory])

  const updateQuantity = (product: Product, qty: number) => {
    const rounded = roundQty(qty)
    if (rounded <= 0) {
      setStoredCart(cartEntries.filter((entry) => entry.productId !== product.id))
      return
    }
    const exists = cartEntries.some((entry) => entry.productId === product.id)
    if (exists) {
      setStoredCart(
        cartEntries.map((entry) =>
          entry.productId === product.id ? { ...entry, qty: rounded } : entry
        )
      )
    } else {
      setStoredCart([...cartEntries, { productId: product.id, qty: rounded }])
    }
  }

  const addToCart = (product: Product) => {
    updateQuantity(product, product.step)
  }

  const addBasketToCart = (items: { product: Product; qty: number }[]) => {
    const next = [...cartEntries]
    items.forEach(({ product, qty }) => {
      const idx = next.findIndex((entry) => entry.productId === product.id)
      if (idx >= 0) {
        next[idx] = { ...next[idx], qty: roundQty(next[idx].qty + qty) }
      } else {
        next.push({ productId: product.id, qty: roundQty(qty) })
      }
    })
    setStoredCart(next)
  }

  const handleClearCart = () => {
    setStoredCart([])
  }

  return (
    <main className="min-h-screen">
      <Navbar cartCount={cart.length} onOpenBasket={() => setBasketOpen(true)} />
      <HeroSection />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div id="delivery">
          <DeliveryBanner />
        </div>
        <SearchBar value={search} onChange={setSearch} />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 mt-2">
          {[
            { id: 'all', label: 'Bütün məhsullar', emoji: '🌾' },
            { id: 'Ət Məhsulları', label: 'Ət məhsulları', emoji: '🥩' },
            { id: 'Süd', label: 'Süd məhsulları', emoji: '🥛' },
            { id: 'Meyvə', label: 'Meyvələr', emoji: '🍒' },
            { id: 'Tərəvəz', label: 'Tərəvəzlər', emoji: '🥔' },
            { id: 'Çərəz', label: 'Çərəz & Bal', emoji: '🍯' },
          ].map((cat) => {
            const isActive = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-200 active:scale-95 cursor-pointer border"
                style={{
                  backgroundColor: isActive ? '#2d5a27' : 'white',
                  color: isActive ? 'white' : '#1a2e17',
                  borderColor: isActive ? '#2d5a27' : 'rgba(45,90,39,0.12)',
                  boxShadow: isActive ? '0 4px 12px rgba(45,90,39,0.20)' : 'none',
                }}
              >
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            )
          })}
        </div>

        <ProductGrid
          products={filteredProducts}
          quantities={quantities}
          onAdd={addToCart}
          onUpdateQty={updateQuantity}
        />
        <ReadyBaskets
          baskets={baskets}
          products={products}
          onAdd={addBasketToCart}
        />
        <AboutSection />
        <BlogSection />
        <ReviewsSection />
        <FAQSection />
      </div>
      <Footer />
      <FloatingBasket
        cart={cart}
        open={basketOpen}
        onOpenChange={setBasketOpen}
        onUpdateQty={updateQuantity}
        onClear={handleClearCart}
      />
    </main>
  )
}
