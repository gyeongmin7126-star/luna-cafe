'use client';

import { useEffect, useState } from 'react';
import MenuCard from '@/components/MenuCard';

const categories = [
  { key: 'all', label: '전체' },
  { key: 'coffee', label: '☕ 커피' },
  { key: 'drink', label: '🧃 음료' },
  { key: 'dessert', label: '🍰 디저트' },
];

export default function MenuBoard() {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('all');

  // 처음 화면에 나타날 때 API에서 메뉴 데이터 불러오기
  useEffect(() => {
    fetch('/api/menus')
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setMenus(data))
      .catch(() => setError('메뉴를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'))
      .finally(() => setLoading(false));
  }, []);

  // 파생 데이터: state 2개(keyword, category)로부터 계산
  const filtered = menus
    .filter((menu) => category === 'all' || menu.category === category)
    .filter((menu) => menu.name.includes(keyword.trim()));

  if (loading) return <p className="loading">☕ 메뉴를 불러오는 중...</p>;
  if (error) return <p className="notice">{error}</p>;

  return (
    <section>
      <input
        className="search"
        type="text"
        placeholder="메뉴 이름을 입력하세요"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <div className="tabs">
        {categories.map((cat) => (
          <button
            key={cat.key}
            className={category === cat.key ? 'tab active' : 'tab'}
            onClick={() => setCategory(cat.key)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <p>전체 {menus.length}개 중 {filtered.length}개</p>

      {filtered.length === 0 ? (
        <p className="empty">조건에 맞는 메뉴가 없습니다.</p>
      ) : (
        <div className="menu-grid">
          {filtered.map((menu) => (
            <MenuCard key={menu.id} menu={menu} />
          ))}
        </div>
      )}
    </section>
  );
}
