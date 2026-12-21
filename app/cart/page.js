'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/CartProvider';

export default function CartPage() {
  const { items, total, loaded, changeQty, clear } = useCart();
  const [ordered, setOrdered] = useState(false);

  function handleOrder() {
    clear();
    setOrdered(true);
  }

  // localStorage에서 불러오기 전 (로딩 상태)
  if (!loaded) return <main><p className="loading">장바구니를 불러오는 중...</p></main>;

  return (
    <main>
      <h1>🛒 장바구니</h1>

      {ordered && <p className="notice">🎉 주문이 완료되었습니다! 잠시만 기다려 주세요.</p>}

      {items.length === 0 ? (
        <div className="empty-box">
          <p className="empty">장바구니가 비어 있습니다.</p>
          <Link href="/" className="back">메뉴 보러 가기 →</Link>
        </div>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <li key={item.id} className="cart-item">
                <span>{item.emoji} {item.name}</span>
                <span className="qty">
                  <button onClick={() => changeQty(item.id, -1)}>−</button>
                  {item.qty}
                  <button onClick={() => changeQty(item.id, 1)}>+</button>
                </span>
                <span className="price">{(item.price * item.qty).toLocaleString()}원</span>
              </li>
            ))}
          </ul>
          <p className="total">합계 <strong>{total.toLocaleString()}원</strong></p>
          <div className="card-actions">
            <button className="like-btn" onClick={clear}>비우기</button>
            <button className="order-btn" onClick={handleOrder}>주문하기</button>
          </div>
        </>
      )}
    </main>
  );
}
