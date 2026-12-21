import Link from 'next/link';
import OrderButton from '@/components/OrderButton';
import LikeButton from '@/components/LikeButton';

export default function MenuCard({ menu }) {
  const { id, emoji = '☕', name, price, desc, isNew = false, soldOut = false } = menu;

  return (
    <div className={soldOut ? 'card soldout' : 'card'}>
      <h3>
        <Link href={`/menu/${id}`}>{emoji} {name}</Link>
        {isNew && <span className="badge">NEW</span>}
      </h3>
      {soldOut ? (
        <p className="soldout-label">품절</p>
      ) : (
        <p className="price">{price.toLocaleString()}원</p>
      )}
      <p className="desc">{desc}</p>
      <div className="card-actions">
        <OrderButton menu={menu} />
        <LikeButton />
      </div>
    </div>
  );
}
