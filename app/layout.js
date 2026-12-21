import CartProvider from '@/components/CartProvider';
import Header from '@/components/Header';
import "./globals.css";

export const metadata = {
  title: "루나 카페",
  description: "루나 카페 메뉴 주문 웹앱",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <CartProvider>
          <Header />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
