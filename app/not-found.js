import Link from 'next/link';

export default function NotFound() {
  return (
    <main>
      <h1>😢 페이지를 찾을 수 없어요</h1>
      <p className="empty">존재하지 않는 메뉴이거나 잘못된 주소입니다.</p>
      <Link href="/" className="back">← 메뉴로 돌아가기</Link>
    </main>
  );
}
