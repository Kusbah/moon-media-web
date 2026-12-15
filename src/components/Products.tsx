import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShoppingBag,
  ShoppingCart,
  Search,
  Plus,
  Minus,
  Trash2,
  X,
  Check,
  CheckCircle2,
  Tag,
  Sparkles,
  ExternalLink,
} from 'lucide-react'
import { type Lang, type ProductItem } from '../data/content'
import { useContent } from '../context/ContentContext'

interface ProductsProps {
  lang: Lang
}

interface CartEntry {
  product: ProductItem
  qty: number
}

export function Products({ lang }: ProductsProps) {
  const { siteData } = useContent()
  const brand = siteData.brand
  const p = siteData.content[lang].products
  const isAr = lang === 'ar'

  const [activeCat, setActiveCat] = useState<string>('all')
  const [search, setSearch] = useState<string>('')
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null)
  const [cart, setCart] = useState<CartEntry[]>([])
  const [cartOpen, setCartOpen] = useState<boolean>(false)
  const [customerNote, setCustomerNote] = useState<string>('')
  const [justAddedId, setJustAddedId] = useState<string | null>(null)

  useEffect(() => {
    const openFromQuery = () => {
      const params = new URLSearchParams(window.location.search)
      const productId = params.get('product')
      if (!productId) return
      const match = (p.items ?? []).find((item) => item.id === productId)
      if (match) {
        setActiveCat('all')
        setSearch('')
        setSelectedProduct(match)
      }
    }
    openFromQuery()
    window.addEventListener('popstate', openFromQuery)
    return () => window.removeEventListener('popstate', openFromQuery)
  }, [p.items])

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase()
    return (p.items ?? []).filter((item) => {
      const catMatch = activeCat === 'all' || item.category === activeCat
      const textMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.specs.toLowerCase().includes(q)
      return catMatch && textMatch
    })
  }, [p.items, activeCat, search])

  const cartCount = cart.reduce((sum, entry) => sum + entry.qty, 0)
  const cartTotal = cart.reduce((sum, entry) => sum + entry.product.price * entry.qty, 0)
  const defaultCurrency = cart[0]?.product.currency || p.items?.[0]?.currency || (isAr ? 'شيكل' : '₪')

  const addToCart = (product: ProductItem) => {
    if (!product.inStock) return
    setCart((prev) => {
      const existing = prev.find((e) => e.product.id === product.id)
      if (existing) {
        return prev.map((e) =>
          e.product.id === product.id ? { ...e, qty: e.qty + 1 } : e
        )
      }
      return [...prev, { product, qty: 1 }]
    })
    setJustAddedId(product.id)
    setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr))
    }, 1200)
  }

  const updateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) => (e.product.id === productId ? { ...e, qty: e.qty + delta } : e))
        .filter((e) => e.qty > 0)
    )
  }

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((e) => e.product.id !== productId))
  }

  const buildSingleOrderUrl = (product: ProductItem) => {
    const msg = isAr
      ? `مرحباً مون ميديا 🌙، أرغب بطلب المنتج التالي من المتجر:\n• ${product.name}\n• السعر: ${product.price} ${product.currency}\nهل هو متوفر حالياً؟`
      : `Hello Moon Media 🌙, I would like to order this product from your store:\n• ${product.name}\n• Price: ${product.price} ${product.currency}\nIs it currently available?`
    const sep = brand.whatsappUrl.includes('?') ? '&' : '?'
    return `${brand.whatsappUrl}${sep}text=${encodeURIComponent(msg)}`
  }

  const buildCartOrderUrl = () => {
    const lines = cart.map(
      (e, i) =>
        `${i + 1}. ${e.product.name} × ${e.qty} = ${e.product.price * e.qty} ${e.product.currency}`
    )
    const noteLine = customerNote.trim()
      ? isAr
        ? `\nملاحظات / العنوان: ${customerNote.trim()}`
        : `\nNotes / Delivery: ${customerNote.trim()}`
      : ''
    const msg = isAr
      ? `مرحباً مون ميديا 🌙، أرغب بطلب المنتجات التالية من المتجر:\n\n${lines.join('\n')}\n\nالمجموع الكلي: ${cartTotal} ${defaultCurrency}${noteLine}`
      : `Hello Moon Media 🌙, I would like to place the following store order:\n\n${lines.join('\n')}\n\nTotal: ${cartTotal} ${defaultCurrency}${noteLine}`
    const sep = brand.whatsappUrl.includes('?') ? '&' : '?'
    return `${brand.whatsappUrl}${sep}text=${encodeURIComponent(msg)}`
  }

  return (
    <section
      id="products"
      className="py-16 sm:py-24 lg:py-32 relative overflow-hidden scroll-mt-20"
    >
      <div className="pointer-events-none absolute top-1/3 end-0 w-[420px] h-[420px] rounded-full orange-glow blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative">
        {/* Header + Cart Button */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00] mb-2.5 sm:mb-3">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{p.eyebrow}</span>
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-tight leading-tight">
              {p.title}
            </h2>
            <p className="mt-3 sm:mt-4 text-zinc-600 dark:text-zinc-400 text-sm sm:text-lg leading-relaxed">
              {p.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={p.searchPlaceholder}
                className="w-56 sm:w-64 ps-10 pe-4 py-2.5 rounded-full bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 focus:border-[#FF6B00] focus:outline-none text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 transition-colors"
              />
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-[#FF6B00] hover:bg-[#FF8A33] transition-all shadow-lg shadow-[#FF6B00]/25 cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{p.cartTitle}</span>
              {cartCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#09090B] text-[#FF6B00] text-xs font-extrabold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {(p.categories ?? []).map((cat) => {
            const active = activeCat === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#FF6B00] text-white border-[#FF6B00] shadow-md shadow-[#FF6B00]/25'
                    : 'bg-white dark:bg-white/5 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-white/10 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 p-12 text-center">
            <ShoppingBag className="w-10 h-10 text-zinc-400 dark:text-zinc-600 mx-auto mb-3" />
            <p className="text-zinc-600 dark:text-zinc-400 text-sm">
              {isAr ? 'لا توجد منتجات مطابقة لبحثك حالياً.' : 'No matching products found.'}
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredItems.map((item, idx) => {
              const hasDiscount =
                typeof item.originalPrice === 'number' && item.originalPrice > item.price
              const discountPct = hasDiscount
                ? Math.round(((item.originalPrice! - item.price) / item.originalPrice!) * 100)
                : 0
              const isAdded = justAddedId === item.id

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/10 hover:border-[#FF6B00]/45 overflow-hidden flex flex-col transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-[#FF6B00]/10 dark:shadow-lg"
                >
                  {/* Image */}
                  <div
                    onClick={() => setSelectedProduct(item)}
                    className="relative aspect-[4/3] overflow-hidden bg-zinc-100 dark:bg-zinc-900 cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 dark:from-[#111114] dark:via-transparent dark:to-black/20" />

                    {/* Top badges */}
                    <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                      {item.badge ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FF6B00] text-white shadow">
                          <Sparkles className="w-3 h-3" />
                          <span>{item.badge}</span>
                        </span>
                      ) : (
                        <span />
                      )}
                      {hasDiscount && (
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/90 text-white shadow">
                          -{discountPct}%
                        </span>
                      )}
                    </div>

                    {/* Stock badge */}
                    <div className="absolute bottom-3 start-3">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md border ${
                          item.inStock
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                            : 'bg-red-500/15 text-red-300 border-red-500/30'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            item.inStock ? 'bg-emerald-400' : 'bg-red-400'
                          }`}
                        />
                        {item.inStock ? p.inStockLabel : p.outOfStock}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex-1 flex flex-col">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(item)}
                      className="text-start cursor-pointer"
                    >
                      <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white group-hover:text-[#FF6B00] dark:group-hover:text-[#FF8A33] transition-colors line-clamp-2">
                        {item.name}
                      </h3>
                    </button>

                    <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>

                    {item.specs && (
                      <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 rounded-lg px-2.5 py-1 w-fit max-w-full truncate">
                        <Tag className="w-3 h-3 text-[#FF6B00] shrink-0" />
                        <span className="truncate">{item.specs}</span>
                      </div>
                    )}

                    {/* Price + Actions */}
                    <div className="mt-auto pt-5">
                      <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-2xl font-extrabold text-zinc-950 dark:text-white">
                          {item.price}
                        </span>
                        <span className="text-xs font-semibold text-[#FF6B00]">
                          {item.currency}
                        </span>
                        {hasDiscount && (
                          <span className="text-xs text-zinc-500 line-through ms-1">
                            {item.originalPrice} {item.currency}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={!item.inStock}
                          onClick={() => addToCart(item)}
                          className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                            isAdded
                              ? 'bg-emerald-500 text-white'
                              : 'bg-[#FF6B00] hover:bg-[#FF8A33] text-white shadow-md shadow-[#FF6B00]/20'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>{isAr ? 'تمت الإضافة' : 'Added'}</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-4 h-4" />
                              <span>{p.addToCart}</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => setSelectedProduct(item)}
                          className="px-3 py-2.5 rounded-xl text-xs font-semibold text-zinc-700 dark:text-zinc-200 bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 transition-colors cursor-pointer"
                        >
                          {p.viewDetails}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>

      {/* Floating Cart Button (visible when cart has items) */}
      <AnimatePresence>
        {cartCount > 0 && !cartOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            onClick={() => setCartOpen(true)}
            className="fixed bottom-6 start-5 sm:start-8 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#FF6B00] hover:bg-[#FF8A33] text-white font-bold text-sm shadow-2xl shadow-[#FF6B00]/40 border border-white/20 cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>
              {cartCount} • {cartTotal} {defaultCurrency}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Product Details Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/15 overflow-hidden shadow-2xl my-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 end-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/15 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[16/9] bg-zinc-100 dark:bg-zinc-900 relative overflow-hidden">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-transparent dark:from-[#111114] dark:via-transparent dark:to-transparent" />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {selectedProduct.badge && (
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FF6B00]/15 text-[#E05D00] dark:text-[#FF8A33] border border-[#FF6B00]/30">
                      {selectedProduct.badge}
                    </span>
                  )}
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      selectedProduct.inStock
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'bg-red-500/15 text-red-700 dark:text-red-300'
                    }`}
                  >
                    {selectedProduct.inStock ? p.inStockLabel : p.outOfStock}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white">
                  {selectedProduct.name}
                </h3>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-[#FF6B00]">
                    {selectedProduct.price} {selectedProduct.currency}
                  </span>
                  {selectedProduct.originalPrice &&
                    selectedProduct.originalPrice > selectedProduct.price && (
                      <span className="text-sm text-zinc-500 line-through">
                        {selectedProduct.originalPrice} {selectedProduct.currency}
                      </span>
                    )}
                </div>

                <p className="mt-4 text-zinc-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed">
                  {selectedProduct.description}
                </p>

                {selectedProduct.specs && (
                  <p className="mt-3 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {selectedProduct.specs}
                  </p>
                )}

                {selectedProduct.features && selectedProduct.features.length > 0 && (
                  <ul className="mt-5 space-y-2">
                    {selectedProduct.features.map((feat, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    disabled={!selectedProduct.inStock}
                    onClick={() => {
                      addToCart(selectedProduct)
                      setSelectedProduct(null)
                      setCartOpen(true)
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold text-white bg-[#FF6B00] hover:bg-[#FF8A33] transition-colors cursor-pointer disabled:opacity-40"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>{p.addToCart}</span>
                  </button>

                  <a
                    href={buildSingleOrderUrl(selectedProduct)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors"
                  >
                    <span>{p.orderNow}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end"
          >
            <motion.div
              initial={{ x: isAr ? -360 : 360 }}
              animate={{ x: 0 }}
              exit={{ x: isAr ? -360 : 360 }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white dark:bg-[#111114] border-s border-zinc-200 dark:border-white/10 h-full flex flex-col shadow-2xl"
            >
              <div className="p-5 border-b border-zinc-200 dark:border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ShoppingCart className="w-5 h-5 text-[#FF6B00]" />
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{p.cartTitle}</h3>
                  {cartCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#FF6B00]/15 text-[#E05D00] dark:text-[#FF8A33]">
                      {cartCount}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-16">
                    <ShoppingBag className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mx-auto mb-3" />
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">{p.cartEmpty}</p>
                  </div>
                ) : (
                  cart.map((entry) => (
                    <div
                      key={entry.product.id}
                      className="flex gap-3.5 p-3.5 rounded-2xl bg-zinc-50 dark:bg-[#09090B] border border-zinc-200 dark:border-white/10"
                    >
                      <img
                        src={entry.product.image}
                        alt={entry.product.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-zinc-900 dark:text-white truncate">
                          {entry.product.name}
                        </h4>
                        <p className="text-xs text-[#E05D00] dark:text-[#FF8A33] font-semibold mt-0.5">
                          {entry.product.price} {entry.product.currency}
                        </p>
                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center gap-2 bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-lg px-1.5 py-1">
                            <button
                              type="button"
                              onClick={() => updateQty(entry.product.id, -1)}
                              className="p-1 text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-bold text-zinc-900 dark:text-white min-w-[20px] text-center">
                              {entry.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(entry.product.id, 1)}
                              className="p-1 text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(entry.product.id)}
                            className="p-1.5 text-zinc-400 dark:text-zinc-500 hover:text-red-500 dark:hover:text-red-400 cursor-pointer"
                            aria-label="Remove"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-5 border-t border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0D0D10] space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">
                      {isAr ? 'الاسم أو العنوان (اختياري)' : 'Name or Delivery Note (optional)'}
                    </label>
                    <input
                      type="text"
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                      placeholder={
                        isAr ? 'مثال: أحمد - الخليل، دوار الجلدة' : 'e.g. Ahmad - Hebron'
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#09090B] border border-zinc-200 dark:border-white/10 focus:border-[#FF6B00] focus:outline-none text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
                    />
                  </div>

                  <div className="flex items-center justify-between text-base font-extrabold">
                    <span className="text-zinc-700 dark:text-zinc-300">{p.totalLabel}</span>
                    <span className="text-[#FF6B00]">
                      {cartTotal} {defaultCurrency}
                    </span>
                  </div>

                  <div className="flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => setCart([])}
                      className="px-4 py-3 rounded-xl text-xs font-semibold text-zinc-700 dark:text-zinc-300 bg-white dark:bg-white/5 hover:bg-zinc-100 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 cursor-pointer"
                    >
                      {p.cartClear}
                    </button>
                    <a
                      href={buildCartOrderUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-600/20"
                    >
                      <span>{p.cartCheckout}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
