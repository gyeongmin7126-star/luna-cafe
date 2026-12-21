'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);

// 여러 페이지(홈, 상세, 장바구니)가 같은 장바구니 state를 쓰도록 Context로 공유
export default function CartProvider({ children }) {
  const [items, setItems] = useState([]);   // [{ id, name, emoji, price, qty }]
  const [loaded, setLoaded] = useState(false);

  // 새로고침해도 유지되도록 localStorage에서 불러오기 (브라우저에서만 실행)
  // (서버 렌더링 결과와 맞추려고 첫 렌더 이후에 읽어야 하므로 effect 안 setState가 의도된 동작)
  useEffect(() => {
    try {
      const saved = localStorage.getItem('luna-cart');
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setItems(JSON.parse(saved));
    } catch {
      localStorage.removeItem('luna-cart');   // 저장값이 깨졌으면 버림
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem('luna-cart', JSON.stringify(items));
  }, [items, loaded]);

  function addItem(menu) {
    const found = items.find((item) => item.id === menu.id);
    if (found) {
      setItems(items.map((item) =>
        item.id === menu.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      const { id, name, emoji, price } = menu;
      setItems([...items, { id, name, emoji, price, qty: 1 }]);
    }
  }

  function changeQty(id, diff) {
    setItems(items
      .map((item) => (item.id === id ? { ...item, qty: item.qty + diff } : item))
      .filter((item) => item.qty > 0));       // 0개가 되면 목록에서 제거
  }

  function clear() {
    setItems([]);
  }

  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider value={{ items, count, total, loaded, addItem, changeQty, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
