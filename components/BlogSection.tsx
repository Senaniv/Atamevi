'use client'

import { useRef, useState, useEffect } from 'react'
import { Clock, Tag, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { BLOG_POSTS, BlogPost, isImageSrc } from '@/lib/data'

export default function BlogSection() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [activePost, setActivePost] = useState<BlogPost | null>(null)

  useEffect(() => {
    if (!activePost) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activePost])

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth * 0.75 : scrollLeft + clientWidth * 0.75
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' })
    }
  }

  return (
    <section className="mb-16 relative" id="blog">
      {/* Title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2
            className="text-2xl md:text-3xl font-bold font-playfair"
            style={{ color: '#2d5a27' }}
          >
            Təbii Məhsulların Faydaları
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">
            Kənd yeməyinin elmi — oxuyun, fərqi bilin
          </p>
        </div>

        {/* Carousel controls */}
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center text-green-deep hover:bg-green-pale transition-all hover:scale-105 active:scale-95 cursor-pointer bg-white"
            style={{ borderColor: 'rgba(45,90,39,0.15)' }}
            aria-label="Sola sürüşdür"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center text-green-deep hover:bg-green-pale transition-all hover:scale-105 active:scale-95 cursor-pointer bg-white"
            style={{ borderColor: 'rgba(45,90,39,0.15)' }}
            aria-label="Sağa sürüşdür"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Slider View */}
      <div
        ref={scrollRef}
        className="flex gap-4 sm:gap-6 overflow-x-auto pb-6 pt-2 scrollbar-none snap-x snap-mandatory"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {BLOG_POSTS.map((post) => (
          <article
            key={post.id}
            onClick={() => setActivePost(post)}
            className="flex-shrink-0 w-[calc(50%-8px)] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] snap-start rounded-2xl sm:rounded-3xl overflow-hidden border cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
            style={{
              backgroundColor: 'white',
              borderColor: 'rgba(45,90,39,0.10)',
              boxShadow: '0 2px 16px rgba(45,90,39,0.07)',
            }}
          >
            {/* Top studio image */}
            <div
              className="h-28 sm:h-44 flex items-center justify-center text-4xl sm:text-6xl relative overflow-hidden"
              style={{ backgroundColor: post.bg }}
            >
              {isImageSrc(post.emoji) ? (
                <img
                  src={post.emoji}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
                />
              ) : (
                post.emoji
              )}
              <div
                className="absolute bottom-0 left-0 right-0 h-6 sm:h-10 pointer-events-none"
                style={{
                  background: `linear-gradient(to top, white, transparent)`,
                }}
              />
            </div>

            <div className="p-3 sm:p-5">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-3 mb-2 sm:mb-3">
                <span
                  className="inline-flex items-center gap-1 text-[9px] sm:text-xs font-semibold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full"
                  style={{ backgroundColor: post.bg, color: post.accent }}
                >
                  <Tag size={10} />
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[9px] sm:text-xs" style={{ color: '#9ca3af' }}>
                  <Clock size={10} />
                  {post.readTime}
                </span>
              </div>

              <h3
                className="font-bold text-xs sm:text-lg leading-snug mb-1 sm:mb-2 font-playfair truncate sm:whitespace-normal"
                style={{ color: '#1a2e17' }}
              >
                {post.title}
              </h3>

              <p className="text-[10px] sm:text-xs leading-relaxed mb-3 sm:mb-4 text-gray-500 line-clamp-2 sm:line-clamp-none">
                {post.excerpt}
              </p>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setActivePost(post)
                }}
                className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold transition-opacity hover:opacity-70 cursor-pointer"
                style={{ color: post.accent }}
              >
                Oxu <ArrowRight size={10} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Blog reader modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
          onClick={() => setActivePost(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
        >
          <div
            className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-green-deep/10 animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="h-44 sm:h-52 flex items-center justify-center text-6xl relative overflow-hidden"
              style={{ backgroundColor: activePost.bg }}
            >
              {isImageSrc(activePost.emoji) ? (
                <img
                  src={activePost.emoji}
                  alt={activePost.title}
                  className="w-full h-full object-contain"
                />
              ) : (
                activePost.emoji
              )}
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-gray-700 transition-colors cursor-pointer"
                aria-label="Bağla"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <span
                  className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: activePost.bg, color: activePost.accent }}
                >
                  <Tag size={11} />
                  {activePost.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-gray-400">
                  <Clock size={11} />
                  {activePost.readTime}
                </span>
              </div>
              <h3
                id="blog-modal-title"
                className="font-bold text-xl font-playfair mb-3"
                style={{ color: '#1a2e17' }}
              >
                {activePost.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-600 mb-3">
                {activePost.excerpt}
              </p>
              <p className="text-sm leading-relaxed text-gray-700">
                {activePost.content}
              </p>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="mt-6 w-full py-2.5 rounded-xl bg-green-deep hover:bg-green-hover text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Bağla
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
