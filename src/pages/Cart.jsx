import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useI18n } from '../i18n/LanguageContext.jsx'
import { COLORS } from '../data/products.js'
import './Pages.css'

export default function Cart() {
  const { items, total, setQty, remove } = useCart()
  const { t, formatPrice } = useI18n()

  return (
    <section className="page-stub cart-page">
      <h1>{t('cart.title')}</h1>

      {items.length === 0 ? (
        <>
          <p>{t('cart.empty')}</p>
          <Link to="/" className="cart-back">
            {t('cart.back')}
          </Link>
        </>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item) => {
              const color = COLORS.find((c) => c.id === item.color)
              return (
                <li key={`${item.id}|${item.size}|${item.color}`} className="cart-row">
                  <span className="cart-dot" style={{ background: color?.swatch }} />
                  <div className="cart-info">
                    <strong>{item.name}</strong>
                    <small>
                      {t('cart.line', { size: item.size, color: t(`color.${item.color}`) })}
                    </small>
                  </div>
                  <div className="cart-qty">
                    <button onClick={() => setQty(item, item.qty - 1)} aria-label={t('cart.dec')}>
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button onClick={() => setQty(item, item.qty + 1)} aria-label={t('cart.inc')}>
                      +
                    </button>
                  </div>
                  <span className="cart-price">{formatPrice(item.price * item.qty)}</span>
                  <button className="cart-remove" onClick={() => remove(item)}>
                    {t('cart.remove')}
                  </button>
                </li>
              )
            })}
          </ul>
          <div className="cart-total">
            <span>{t('cart.total')}</span>
            <strong>{formatPrice(total)}</strong>
          </div>
        </>
      )}
    </section>
  )
}
