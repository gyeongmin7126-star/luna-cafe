import menus from '@/data/menus';

// GET /api/menus → 메뉴 목록 JSON
export async function GET() {
  // 로딩 화면을 시연하기 위한 0.5초 지연 (실제 서비스라면 제거)
  await new Promise((resolve) => setTimeout(resolve, 500));
  return Response.json(menus);
}
