import MenuBoard from '@/components/MenuBoard';
import StampCard from '@/components/StampCard';

export default function Home() {
  return (
    <main>
      <h1>오늘의 메뉴</h1>
      <StampCard />
      <MenuBoard />
    </main>
  );
}
