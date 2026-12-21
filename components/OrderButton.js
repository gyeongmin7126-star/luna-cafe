'use client';

import { useCart } from '@/components/CartProvider';

export default function OrderButton({ menu }) {
  const { addItem } = useCart();

  return (
    <button className="order-btn" onClick={() => addItem(menu)} disabled={menu.soldOut}>
      {menu.soldOut ? '품절' : '담기'}
    </button>
  );
}
