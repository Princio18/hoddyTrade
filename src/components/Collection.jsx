import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { COLORS, SIZES, products } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'
import { useI18n } from '../i18n/LanguageContext.jsx'
import { ArrowRight, BagIcon, ChevronLeft, ChevronRight } from './Icons.jsx'
import PullImage from './PullImage.jsx'
import './Collection.css'

const FOCUS_SCALE = 1.1
const TURN_HALF_MS = 520 // two halves = ~1s for a full turn
const SWING_MS = 1150

// Three copies let the rack slide forever: whenever we reach the end of the
// middle copy we silently jump back by one copy, and the view is identical.
const loopProducts = [...products, ...products, ...products]

const pad = (n) => String(n).padStart(2, '0')

/* ------------------------------------------------------------------ */
/* One hoodie on the rope                                              */
/* ------------------------------------------------------------------ */
function PullSlot({ product, index, activeIndex, focusedIndex, view, size, color, swing, onSelect }) {
  const { t, formatPrice } = useI18n()
  const swingRef = useRef(null)
  const cardRef = useRef(null)
  const mounted = useRef(false)
  const [shown, setShown] = useState(view)

  const isFocused = focusedIndex === index
  const isAway = focusedIndex !== null && !isFocused

  /* Pendulum swing, pivoting on the hook (transform-origin: top center) */
  useEffect(() => {
    if (!swing.n || !swingRef.current) return
    const k = -swing.dir // bottom of the garment first goes toward the arrow direction
    const dist = Math.abs(index - activeIndex)
    const amp = Math.max(0.55, 1 - dist * 0.12)
    const angles = [0, 6.5, -4.4, 2.8, -1.6, 0.7, 0]
    const offsets = [0, 0.18, 0.4, 0.6, 0.78, 0.92, 1]
    swingRef.current.animate(
      angles.map((a, i) => ({
        transform: `rotate(${a * k * amp}deg)`,
        offset: offsets[i],
        easing: 'ease-in-out',
      })),
      { duration: SWING_MS, delay: dist * 70, fill: 'none' },
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [swing.n])

  /* 3D turn, first half: rotate to edge-on, then swap the photo */
  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    if (view === shown) {
      el.getAnimations().forEach((a) => a.cancel())
      return
    }
    let cancelled = false
    const half = el.animate(
      [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(90deg)' }],
      { duration: TURN_HALF_MS, easing: 'cubic-bezier(0.45, 0.05, 0.75, 0.6)', fill: 'forwards' },
    )
    half.onfinish = () => {
      if (!cancelled) setShown(view)
    }
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view])

  /* 3D turn, second half: come back from the other side with the new photo */
  useLayoutEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }
    const el = cardRef.current
    if (!el) return
    const previous = el.getAnimations()
    el.animate(
      [{ transform: 'rotateY(-90deg)' }, { transform: 'rotateY(0deg)' }],
      { duration: TURN_HALF_MS, easing: 'cubic-bezier(0.25, 0.4, 0.3, 1)' },
    )
    previous.forEach((a) => a.cancel())
  }, [shown])

  const sizeScale = view === 'back' ? size.scale : 1
  const scale = (isFocused ? FOCUS_SCALE : 1) * sizeScale
  const away = Math.sign(index - (focusedIndex ?? index)) || 1
  const pos = Math.max(-1, Math.min(1, index - activeIndex))

  const imgSet = product.colorImages?.[color.id]
  const src = (imgSet ?? product.images)[shown]
  const tint = imgSet ? COLORS[0].tint : color.tint

  return (
    <li
      className={`slot ${isAway ? 'is-away' : ''}`}
      style={{ '--away': away, '--pos': pos, zIndex: isFocused ? 3 : 1 }}
    >
      <div className="swing" ref={swingRef}>
        <div className="sizer" style={{ transform: `scale(${scale})` }}>
          <button
            type="button"
            className="flip"
            onClick={() => onSelect(index)}
            aria-label={`${product.name}, ${formatPrice(product.price)}, ${t(`view.${view}`)}`}
            data-turn={isFocused ? 'true' : 'false'}
            tabIndex={isAway ? -1 : 0}
          >
            <span className="card" ref={cardRef}>
              <PullImage src={src} view={shown} alt={product.name} style={{ '--tint': tint }} />
            </span>
          </button>
        </div>
      </div>
    </li>
  )
}

/* ------------------------------------------------------------------ */
/* Info shown under the focused hoodie                                 */
/* ------------------------------------------------------------------ */
function FrontInfo({ product }) {
  const { t, lang, formatNumber } = useI18n()
  return (
    <div className="info-panel" key="front">
      <p className="p-brand-eyebrow">HODDYTRADE</p>
      <h2 className="p-name">{product.name}</h2>
      <p className="p-price">
        <span className="p-amount">{formatNumber(product.price)}</span>{' '}
        <span className="p-currency">CFA</span>
      </p>
      <p className="p-desc">{product.description[lang] ?? product.description.en}</p>
      <Link to="/new-collection" className="shop-link">
        <ArrowRight className="shop-arrow" width={20} height={20} />
        <span>{t('product.shop')}</span>
      </Link>
      <p className="p-hint">{t('hero.hintFront')}</p>
    </div>
  )
}

function BackInfo({ product, size, setSize, color, setColor, onAdd, added }) {
  const { t, formatNumber } = useI18n()
  const sizeIndex = SIZES.findIndex((s) => s.id === size.id)
  return (
    <div className="info-panel" key="back">
      <p className="p-brand-eyebrow">HODDYTRADE</p>
      <h2 className="p-name">{product.name}</h2>
      <p className="p-price">
        <span className="p-amount">{formatNumber(product.price)}</span>{' '}
        <span className="p-currency">CFA</span>
      </p>

      <div className="color-row">
        <div className="swatches" role="radiogroup" aria-label={t('product.colorGroup')}>
          {COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={c.id === color.id}
              aria-label={t(`color.${c.id}`)}
              className={`swatch ${c.id === color.id ? 'is-on' : ''}`}
              style={{ '--c': c.swatch }}
              onClick={() => setColor(c)}
            />
          ))}
        </div>
        <span className="swatch-name">{t(`color.${color.id}`)}</span>
      </div>

      <div className="size-block">
        <div className="size-head">
          <span className="size-label">{t('product.size')}</span>
          <span className="size-meta">
            {t('product.measure', { chest: size.chest, length: size.length })}
          </span>
        </div>
        <div
          className="size-pills"
          role="radiogroup"
          aria-label={t('product.sizeGroup')}
          style={{ '--i': sizeIndex }}
        >
          <span className="size-thumb" />
          {SIZES.map((s) => (
            <button
              key={s.id}
              type="button"
              role="radio"
              aria-checked={s.id === size.id}
              className={s.id === size.id ? 'is-on' : ''}
              onClick={() => setSize(s)}
            >
              {s.id}
            </button>
          ))}
        </div>
      </div>

      <button type="button" className="add-btn" onClick={onAdd}>
        <BagIcon width={20} height={20} />
        <span>{added ? t('product.added') : t('product.add')}</span>
      </button>

      <p className="p-hint">{t('hero.hintBack')}</p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* The rope + all hoodies                                              */
/* ------------------------------------------------------------------ */
export default function Collection() {
  const { add, count } = useCart()
  const { t } = useI18n()
  const [activeIndex, setActiveIndex] = useState(products.length + 2)
  const [focusedIndex, setFocusedIndex] = useState(null) // null = nothing opened
  const [view, setView] = useState('side') // side | front | back (focused pull only)
  const [swing, setSwing] = useState({ n: 0, dir: 1 })
  const [choices, setChoices] = useState({}) // per product: { size, color }
  const [addedId, setAddedId] = useState(null)
  const [announcement, setAnnouncement] = useState('')
  const [bubble, setBubble] = useState(null)
  const [snapping, setSnapping] = useState(false)
  const lastBubble = useRef({ x: 0, y: 0, turn: false })
  const addedTimer = useRef(null)
  const canHover = useRef(false)

  const total = products.length
  const currentIndex = ((activeIndex % total) + total) % total
  const focused =
    focusedIndex === null ? null : products[((focusedIndex % total) + total) % total]
  const choice = (id) => choices[id] ?? { size: SIZES[0], color: COLORS[0] }
  const patchChoice = (id, patch) =>
    setChoices((prev) => ({ ...prev, [id]: { ...choice(id), ...patch } }))

  const go = useCallback(
    (dir) => {
      setSwing((s) => ({ n: s.n + 1, dir }))
      if (focusedIndex !== null) {
        // The pulled hoodie goes back on the rope exactly as it was.
        setFocusedIndex(null)
        setView('side')
        return
      }
      setActiveIndex((i) => i + dir)
    },
    [focusedIndex],
  )

  // After the rack has slid, bring the active slot back inside the middle copy.
  // The jump covers a whole number of copies, so nothing visibly changes.
  const handleTrackTransitionEnd = (e) => {
    if (e.target !== e.currentTarget || e.propertyName !== 'transform') return
    const normalized = ((activeIndex % total) + total) % total + total
    if (normalized === activeIndex) return
    const delta = normalized - activeIndex
    setSnapping(true)
    setActiveIndex(normalized)
    setFocusedIndex((f) => (f === null ? null : f + delta))
  }

  useLayoutEffect(() => {
    if (!snapping) return
    // Hold the "no transition" class long enough for the jump to be painted,
    // then let the rack animate again.
    const id = setTimeout(() => setSnapping(false), 60)
    return () => clearTimeout(id)
  }, [snapping])

  const select = (index) => {
    if (focusedIndex === null) {
      setFocusedIndex(index)
      setActiveIndex(index)
      setView('front')
    } else if (focusedIndex === index) {
      setView((v) => (v === 'front' ? 'back' : 'front'))
    }
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  useEffect(() => () => clearTimeout(addedTimer.current), [])

  useEffect(() => {
    canHover.current = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  }, [])

  useEffect(() => {
    setBubble(null)
  }, [focusedIndex, view])

  const onStagePointerMove = (e) => {
    if (!canHover.current || e.pointerType === 'touch') return
    const flip = e.target.closest?.('.flip')
    if (!flip) {
      setBubble(null)
      return
    }
    const next = { x: e.clientX, y: e.clientY, turn: flip.dataset.turn === 'true' }
    lastBubble.current = next
    setBubble(next)
  }

  const addToBag = () => {
    const { size, color } = choice(focused.id)
    add({ id: focused.id, name: focused.name, price: focused.price, size: size.id, color: color.id })
    setAddedId(focused.id)
    setAnnouncement(
      `${t('a11y.added', { name: focused.name })}. ${t('nav.bag', { count: count + 1 })}.`,
    )
    clearTimeout(addedTimer.current)
    addedTimer.current = setTimeout(() => setAddedId(null), 1800)
  }

  return (
    <section className="hero">
      <div
        className="stage"
        style={{ '--index': activeIndex }}
        onPointerMove={onStagePointerMove}
        onPointerLeave={() => setBubble(null)}
      >
        <img
          className="rope"
          src="/assets/corde.png"
          alt=""
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = '/assets/corde-placeholder.svg'
          }}
        />

        <ul
          className={`track ${snapping ? 'is-snapping' : ''}`}
          onTransitionEnd={handleTrackTransitionEnd}
        >
          {loopProducts.map((p, i) => (
            <PullSlot
              key={`${p.id}-${i}`}
              product={p}
              index={i}
              activeIndex={activeIndex}
              focusedIndex={focusedIndex}
              view={focusedIndex === i ? view : 'side'}
              size={choice(p.id).size}
              color={choice(p.id).color}
              swing={swing}
              onSelect={select}
            />
          ))}
        </ul>

        <button
          type="button"
          className="arrow-btn arrow-left"
          aria-label={t('hero.prev')}
          onClick={() => go(-1)}
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          className="arrow-btn arrow-right"
          aria-label={t('hero.next')}
          onClick={() => go(1)}
        >
          <ChevronRight />
        </button>

        <span
          className={`cursor-bubble ${bubble ? 'is-on' : ''}`}
          aria-hidden="true"
          style={{
            translate: `calc(${(bubble ?? lastBubble.current).x}px - 50%) calc(${
              (bubble ?? lastBubble.current).y
            }px - 50%)`,
          }}
        >
          {(bubble ?? lastBubble.current).turn ? t('cursor.turn') : t('cursor.view')}
        </span>
      </div>

      <div className="info">
        {focused ? (
          view === 'back' ? (
            <BackInfo
              product={focused}
              size={choice(focused.id).size}
              setSize={(size) => patchChoice(focused.id, { size })}
              color={choice(focused.id).color}
              setColor={(color) => patchChoice(focused.id, { color })}
              onAdd={addToBag}
              added={addedId === focused.id}
            />
          ) : (
            <FrontInfo product={focused} />
          )
        ) : (
          <div className="info-panel idle" key="idle">
            <p className="p-hint">{t('hero.hint')}</p>
            <p className="counter">
              {pad(currentIndex + 1)} <i /> {pad(total)}
            </p>
          </div>
        )}
      </div>

      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </section>
  )
}
