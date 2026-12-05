import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'hoddytrade-cart'

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage unavailable, ignore */
    }
  }, [items])

  const value = useMemo(() => {
    const key = (i) => `${i.id}|${i.size}|${i.color}`
    return {
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      total: items.reduce((n, i) => n + i.qty * i.price, 0),
      add: (item) =>
        setItems((prev) => {
          const found = prev.find((p) => key(p) === key(item))
          if (found) return prev.map((p) => (key(p) === key(item) ? { ...p, qty: p.qty + 1 } : p))
          return [...prev, { ...item, qty: 1 }]
        }),
      setQty: (item, qty) =>
        setItems((prev) =>
          prev
            .map((p) => (key(p) === key(item) ? { ...p, qty } : p))
            .filter((p) => p.qty > 0),
        ),
      remove: (item) => setItems((prev) => prev.filter((p) => key(p) !== key(item))),
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
