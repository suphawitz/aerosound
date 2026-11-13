import { createContext, useContext, useMemo, useState, useCallback } from 'react'
import { COLORS, PRODUCT } from './data'

const StoreCtx = createContext(null)

export function StoreProvider({ children }) {
  const [color, setColor] = useState(COLORS[0].id)
  const [cart, setCart] = useState([]) // [{ color, qty }]
  const [cartOpen, setCartOpen] = useState(false)

  const addToCart = useCallback((c = color) => {
    setCart((prev) => {
      const hit = prev.find((i) => i.color === c)
      if (hit) return prev.map((i) => (i.color === c ? { ...i, qty: i.qty + 1 } : i))
      return [...prev, { color: c, qty: 1 }]
    })
    setCartOpen(true)
  }, [color])

  const setQty = useCallback((c, qty) => {
    setCart((prev) => (qty <= 0 ? prev.filter((i) => i.color !== c) : prev.map((i) => (i.color === c ? { ...i, qty } : i))))
  }, [])

  const value = useMemo(() => {
    const count = cart.reduce((n, i) => n + i.qty, 0)
    return { color, setColor, cart, addToCart, setQty, count, total: count * PRODUCT.price, cartOpen, setCartOpen }
  }, [color, cart, addToCart, setQty, cartOpen])

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>
}

export const useStore = () => useContext(StoreCtx)
