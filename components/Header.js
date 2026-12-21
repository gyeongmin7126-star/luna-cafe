'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/components/CartProvider';

const links = [
  { href: '/', label: '메뉴' },
  { href: '/cart', label: '🛒 장바구니' },
];

// 메뉴 상세(/menu/3)에 있을 때도 '메뉴' 탭이 선택되어 보이도록
function isActive(pathname, href) {
  if (href === '/') return pathname === '/' || pathname.startsWith('/menu/');
  return pathname === href;
}

export default function Header() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <header className="header">
      <Link href="/" className="logo">☕ 루나 카페</Link>
      <nav className="nav">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={isActive(pathname, link.href) ? 'nav-link active' : 'nav-link'}
          >
            {link.label}
            {link.href === '/cart' && count > 0 && <span className="cart-count">{count}</span>}
          </Link>
        ))}
      </nav>
    </header>
  );
}
