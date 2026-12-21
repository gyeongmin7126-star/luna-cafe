import Link from 'next/link';
import { notFound } from 'next/navigation';
import menus from '@/data/menus';
import OrderButton from '@/components/OrderButton';
import LikeButton from '@/components/LikeButton';

// 빌드할 때 모든 메뉴 상세 페이지(/menu/1, /menu/2 ...)를 미리 만들어 둠
export function generateStaticParams() {
  return menus.map((menu) => ({ id: String(menu.id) }));
}

// 동적 라우트: /menu/1, /menu/2 ...
export default async function MenuDetail({ params }) {
  const { id } = await params;
  const menu = menus.find((m) => m.id === Number(id));
  if (!menu) notFound();   // 없는 id → 404 페이지

  return (
    <main>
      <Link href="/" className="back">← 메뉴로 돌아가기</Link>
      <div className={menu.soldOut ? 'detail soldout' : 'detail'}>
        <div className="detail-emoji">{menu.emoji}</div>
        <h1>
          {menu.name}
          {menu.isNew && <span className="badge">NEW</span>}
        </h1>
        {menu.soldOut ? (
          <p className="soldout-label">품절</p>
        ) : (
          <p className="price">{menu.price.toLocaleString()}원</p>
        )}
        <p>{menu.desc}</p>
        <div className="card-actions">
          <OrderButton menu={menu} />
          <LikeButton />
        </div>
      </div>
    </main>
  );
}
