import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Truck, RotateCcw, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react'
import api from '../services/api'
import ImageSlideshow from '../components/ImageSlideshow'
import {
  FESTIVAL_OFFER_LIST,
  FESTIVAL_WINDOW_LABEL,
  isFestivalOfferActive
} from '../constants/festivalOffers'
import { isBlackFridaySaleActive, productOfferPrice, productStrikePrice } from '../constants/blackFridaySale'
import SalePatch, { salePriceClass } from '../components/SalePatch'

const HERO_FALLBACK = 'https://images.unsplash.com/photo-1602810316693-3667c854239a?w=1400'

const CAMPAIGN_SLIDES = [
  {
    src: '/images/home/campaign-1.png',
    alt: 'Label Nine — Classic by Choice campaign',
  },
  {
    src: '/images/home/campaign-3.png',
    alt: 'Label Nine — Effortless by Nature campaign',
  },
]

const DIWALI_SLIDES = [
  {
    src: '/images/home/diwali-greeting.jpg',
    alt: 'Happy Diwali from Label Nine',
  },
  {
    src: '/images/home/diwali-buy-2-get-2.png',
    alt: 'Diwali offer: Buy 2 Get 2 Free on Label Nine shirts',
  },
  {
    src: '/images/home/diwali-second-at-199.jpg',
    alt: 'Diwali offer: buy one shirt and get the second at ₹199',
  },
]

const OUR_STORY_IMAGES = [
  { src: '/images/our-story.png', alt: 'Precision fabric cutting' },
  { src: '/images/our-story-sewing.png', alt: 'Expert shirt stitching' },
  { src: '/images/our-story-packaging.png', alt: 'Premium Label Nine packaging' },
]

const PROMO_HIGHLIGHTS = [
  'PREMIUM MEN\'S SHIRTS',
  'SECURE ONLINE PAYMENT',
  'EASY 3-DAY RETURNS',
  'CRAFTED WITH CARE',
]

const TRUST_BADGES = [
  { Icon: Truck, title: 'MAHARASHTRA DELIVERY', subtitle: 'Delivered across Maharashtra' },
  { Icon: RotateCcw, title: 'EASY RETURNS', subtitle: '3-day hassle-free returns' },
  { Icon: ShieldCheck, title: 'SECURE PAYMENT', subtitle: 'UPI, cards & netbanking' },
]

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/products?limit=8', {
      headers: { 'Cache-Control': 'no-cache', Pragma: 'no-cache' }
    })
      .then(res => setProducts(Array.isArray(res.data?.products) ? res.data.products : []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const featured = products.filter((p) => p.isFeatured).slice(0, 4)
  const displayFeatured = featured.length > 0 ? featured : products.slice(0, 4)

  const heroImages = (() => {
    const urls = products
      .map((p) => p.images?.[0]?.url)
      .filter(Boolean)
    return urls.length > 0 ? urls : [HERO_FALLBACK]
  })()

  return (
    <div>
      {/* Hero */}
      <section className="bg-black text-white min-h-[90vh] flex items-center relative overflow-hidden">
        <HeroBackground images={heroImages} />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/15 z-10" />
        <div className="relative z-20 max-w-7xl mx-auto px-6 py-24">
          <p className="text-amber-400 text-sm tracking-[0.4em] mb-4 font-medium">PREMIUM MEN'S SHIRTS</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
            DRESS WITH<br />
            <span className="text-amber-400">PURPOSE.</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
            Premium shirts crafted for the modern Indian man who values quality, comfort, and timeless style.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/shop" className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 font-semibold tracking-wide hover:bg-amber-400 transition-colors duration-200">
              SHOP NOW <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/track" className="inline-flex items-center gap-2 border border-white text-white px-8 py-4 font-semibold tracking-wide hover:bg-white hover:text-black transition-colors duration-200">
              TRACK ORDER
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-amber-400 py-3.5 md:py-4 overflow-hidden">
        <div className="marquee-track items-center">
          {[...PROMO_HIGHLIGHTS, ...PROMO_HIGHLIGHTS, ...PROMO_HIGHLIGHTS, ...PROMO_HIGHLIGHTS].map((text, i) => (
            <span
              key={`${text}-${i}`}
              className="text-black text-xs font-semibold tracking-[0.2em] whitespace-nowrap px-14 md:px-20 flex-shrink-0"
            >
              {text}
            </span>
          ))}
        </div>
      </section>

      {isFestivalOfferActive() && (
        <CampaignSlider
          slides={DIWALI_SLIDES}
          label="Diwali offers"
          tone="light"
          className="mt-4 md:mt-5"
        />
      )}

      {isBlackFridaySaleActive() && (
        <section className="mt-4 md:mt-5" aria-label="Black Friday sale">
          <Link to="/shop" className="block">
            <img
              src="/images/home/black-friday-699.jpg"
              alt="Label Nine Black Friday Sale. Everything at ₹699 only, 27 to 30 November 2026."
              className="w-full h-auto block"
            />
          </Link>
        </section>
      )}

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-xs tracking-[0.3em] text-gray-500 mb-1">HANDPICKED</p>
            <h2 className="text-3xl font-bold tracking-tight">FEATURED SHIRTS</h2>
          </div>
          <Link to="/shop" className="flex items-center gap-2 text-sm font-medium tracking-wide hover:gap-3 transition-all">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 aspect-[3/4] mb-3" />
                <div className="h-4 bg-gray-200 rounded mb-2 w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {displayFeatured.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Brand story */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-[minmax(0,28rem)_1fr] gap-8 lg:gap-10 items-start">
            <div>
              <p className="text-xs tracking-[0.3em] text-gray-500 mb-2">OUR STORY</p>
              <h2 className="text-3xl font-bold mb-6 tracking-tight">CRAFTED FOR THE<br />MODERN MAN</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Label Nine was born from a simple belief — that a great shirt is the foundation of every great outfit. We focus on quality fabrics, clean fits, and shirts you can wear with confidence.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Every Label Nine shirt is made with premium materials and careful attention to detail, designed for work, weekends, and everything in between.
              </p>
              <Link to="/shop" className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 font-semibold text-sm tracking-wide hover:bg-gray-800 transition-colors">
                EXPLORE COLLECTION <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full items-start">
              {OUR_STORY_IMAGES.map((image, i) => (
                <CraftImage
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  aspect="aspect-[4/5]"
                  className={i === 1 ? 'mt-6 sm:mt-8' : ''}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="border-t border-b border-gray-200 py-6 sm:py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-3 gap-2 sm:gap-6 md:gap-8">
            {TRUST_BADGES.map((badge) => (
              <div
                key={badge.title}
                className="flex flex-col items-center text-center gap-2 sm:flex-row sm:items-start sm:text-left sm:gap-4"
              >
                <badge.Icon className="w-5 h-5 sm:w-7 sm:h-7 flex-shrink-0 sm:mt-0.5" strokeWidth={1.5} />
                <div className="min-w-0">
                  <p className="font-semibold text-[10px] leading-tight tracking-wide sm:text-sm sm:leading-snug">
                    {badge.title}
                  </p>
                  <p className="text-gray-500 text-[10px] leading-tight mt-0.5 sm:text-sm sm:leading-snug">
                    {badge.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campaign slider — before collection CTA; full image, no crop */}
      <CampaignSlider slides={CAMPAIGN_SLIDES} label="Label Nine campaign" />

      <DiwaliOffers />

      {/* Shop CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
        <p className="text-xs tracking-[0.3em] text-gray-500 mb-1">THE COLLECTION</p>
        <h2 className="text-3xl font-bold tracking-tight mb-4">SHOP ALL SHIRTS</h2>
        <p className="text-gray-600 max-w-md mx-auto mb-8">
          Browse our full range of premium shirts and find your next favourite.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 font-semibold tracking-wide hover:bg-gray-800 transition-colors"
        >
          VIEW COLLECTION <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  )
}

function DiyaMark({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
      <path className="diya-flame" d="M32 6c6 8 8 14 8 20 0 6-4 10-8 10s-8-4-8-10c0-6 2-12 8-20z" fill="#ffb703" />
      <path className="diya-flame" d="M32 14c3 5 4 8 4 12 0 3-2 5-4 5s-4-2-4-5c0-4 1-7 4-12z" fill="#fff4d6" />
      <path d="M10 46c2-8 10-12 22-12s20 4 22 12c1 6-6 10-22 10S9 52 10 46z" fill="#c4892a" />
      <path d="M16 46c1-4 6-7 16-7s15 3 16 7c1 3-4 5-16 5s-17-2-16-5z" fill="#e8b45a" />
      <path d="M8 50c8 8 40 8 48 0" fill="none" stroke="#8d5a16" strokeWidth="2" />
    </svg>
  )
}

function Firework({ className = '' }) {
  const rays = Array.from({ length: 16 }, (_, i) => {
    const angle = (i * 22.5 * Math.PI) / 180
    const inner = i % 2 === 0 ? 14 : 22
    const outer = i % 2 === 0 ? 52 : 36
    return {
      x1: 60 + Math.cos(angle) * inner,
      y1: 60 + Math.sin(angle) * inner,
      x2: 60 + Math.cos(angle) * outer,
      y2: 60 + Math.sin(angle) * outer
    }
  })

  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {rays.map((ray, i) => (
        <line
          key={i}
          x1={ray.x1}
          y1={ray.y1}
          x2={ray.x2}
          y2={ray.y2}
          stroke="currentColor"
          strokeWidth={i % 2 === 0 ? 1.6 : 1}
          strokeLinecap="round"
        />
      ))}
      <circle cx="60" cy="60" r="3.5" fill="currentColor" />
    </svg>
  )
}

function DiwaliOffers() {
  if (!isFestivalOfferActive()) return null

  const cardTones = [
    'bg-gradient-to-br from-[#1f6b4a] to-[#12382c] text-[#fff4d2] border-[#e8c56b]',
    'bg-gradient-to-br from-[#f0b429] to-[#d97706] text-[#3b2208] border-[#fff1c2]'
  ]

  return (
    <section className="relative overflow-hidden mt-4 md:mt-5 bg-[#fbf3e4] text-[#1f3d32]">
      <div className="pointer-events-none absolute -top-16 left-1/2 h-40 w-[28rem] -translate-x-1/2 rounded-full bg-[#f6c453]/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-10 bottom-0 h-28 w-28 rounded-full bg-[#f08a2c]/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-8 top-8 h-28 w-28 rounded-full bg-[#e25b2a]/20 blur-3xl" />

      <Firework className="pointer-events-none absolute left-[3%] top-4 w-16 h-16 text-[#e8b045] sm:w-20 sm:h-20" />
      <Firework className="pointer-events-none absolute left-[7%] bottom-4 w-12 h-12 text-[#f08a2c]/80" />
      <Firework className="pointer-events-none absolute right-[3%] top-5 w-20 h-20 text-[#f0b429] sm:w-24 sm:h-24" />
      <Firework className="pointer-events-none absolute right-[7%] bottom-3 w-12 h-12 text-[#e8b045]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-10 text-center">
        <div className="flex items-end justify-center gap-5 mb-1">
          <DiyaMark className="w-6 h-7 opacity-80" />
          <DiyaMark className="w-9 h-10" />
          <DiyaMark className="w-6 h-7 opacity-80" />
        </div>
        <p className="text-sm md:text-base font-semibold tracking-[0.5em] text-[#a16207]">DIWALI</p>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-[#16352b]">Festival Offers</h2>
        <div className="mx-auto mt-3 flex items-center justify-center gap-3 text-[#c4892a]">
          <span className="h-px w-8 bg-[#e4c98a]" />
          <span className="text-[10px]">✦</span>
          <span className="h-px w-8 bg-[#e4c98a]" />
        </div>
        <p className="mt-2 text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#8a5a2b]">
          Valid {FESTIVAL_WINDOW_LABEL}
        </p>

        <div className="mt-6 grid sm:grid-cols-2 gap-3 md:gap-4">
          {FESTIVAL_OFFER_LIST.map((offer, index) => (
            <div
              key={offer.id}
              className={`flex items-center justify-center min-h-24 md:min-h-28 border px-5 py-5 shadow-[0_12px_28px_rgba(166,98,7,0.14)] ${cardTones[index]}`}
            >
              <p className="text-xl md:text-2xl font-semibold tracking-tight leading-snug text-center">
                {offer.title}
              </p>
            </div>
          ))}
        </div>

        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 bg-[#16352b] text-[#fbf3e4] px-6 py-3 text-sm font-semibold tracking-wide hover:bg-[#0f2820] transition-colors"
        >
          SHOP THE OFFER <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  )
}

function CampaignSlider({ slides, label, tone = 'dark', className = '' }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStart = useRef(null)
  const total = slides.length

  useEffect(() => {
    if (paused || total <= 1) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total)
    }, 5000)
    return () => clearInterval(timer)
  }, [paused, total])

  const go = (next) => setIndex((next + total) % total)

  const onTouchStart = (event) => {
    touchStart.current = event.touches[0].clientX
  }

  const onTouchEnd = (event) => {
    if (touchStart.current == null) return
    const dx = event.changedTouches[0].clientX - touchStart.current
    if (Math.abs(dx) >= 50) {
      setPaused(true)
      go(index + (dx < 0 ? 1 : -1))
    }
    touchStart.current = null
  }

  return (
    <section
      aria-label={label}
      className={`relative ${tone === 'light' ? 'bg-[#f6efe4]' : 'bg-[#111]'} ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Natural image height — no aspect crop */}
      <div className="relative w-full">
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            aria-hidden={i !== index}
            className={
              i === index
                ? 'relative z-[1]'
                : 'absolute inset-x-0 top-0 z-0 opacity-0 pointer-events-none'
            }
          >
            <Link
              to="/shop"
              tabIndex={i === index ? 0 : -1}
              className={`block transition-opacity duration-700 ease-in-out ${
                i === index ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full h-auto block"
                loading={i === 0 ? 'eager' : 'lazy'}
              />
            </Link>
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => go(index - 1)}
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-[2] w-10 h-10 flex items-center justify-center bg-black/35 text-white hover:bg-black/55 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => go(index + 1)}
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-[2] w-10 h-10 flex items-center justify-center bg-black/35 text-white hover:bg-black/55 transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[2] flex gap-2 bg-black/45 px-3 py-2">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? 'w-8 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

function CraftImage({ src, alt, className = '', aspect = 'aspect-[3/4]' }) {
  const [imgSrc, setImgSrc] = useState(src)

  useEffect(() => {
    setImgSrc(src)
  }, [src])

  return (
    <div className={`${aspect} overflow-hidden bg-gray-100 ${className}`}>
      <img
        src={imgSrc}
        alt={alt}
        className="w-full h-full object-cover"
        loading="lazy"
        onError={() => {
          if (imgSrc !== HERO_FALLBACK) setImgSrc(HERO_FALLBACK)
        }}
      />
    </div>
  )
}

function HeroBackground({ images }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    setIndex(0)
  }, [images])

  useEffect(() => {
    if (images.length <= 1) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [images])

  return (
    <div className="absolute inset-0">
      {images.map((url, i) => (
        <div
          key={`${url}-${i}`}
          aria-hidden={i !== index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[1500ms] ease-in-out ${
            i === index ? 'opacity-70' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url('${url}')` }}
        />
      ))}
    </div>
  )
}

function ProductCard({ product }) {
  return (
    <Link to={`/shop/${product.slug || product._id}`} className="group">
      <div className="relative mb-3">
        <ImageSlideshow
          images={product.images}
          alt={product.name}
          hoverPlay
          showDots
          showArrows={false}
          imgClassName="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {isBlackFridaySaleActive() ? (
          <SalePatch />
        ) : (
          productStrikePrice(product) && (
            <span className="absolute top-2 left-2 bg-black text-white text-xs px-2 py-1 font-medium z-10">
              {Math.round((1 - productOfferPrice(product) / product.price) * 100)}% OFF
            </span>
          )
        )}
      </div>
      <div>
        <p className="text-xs text-gray-500 mb-1">{product.variety}</p>
        <p className="font-semibold text-sm mb-1 group-hover:underline">{product.name}</p>
        <div className="flex items-center gap-2">
          <span className={salePriceClass()}>₹{productOfferPrice(product)}</span>
          {productStrikePrice(product) && (
            <span className="text-gray-400 line-through text-sm">₹{productStrikePrice(product)}</span>
          )}
        </div>
      </div>
    </Link>
  )
}
