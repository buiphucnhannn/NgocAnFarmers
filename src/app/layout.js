import { Suspense } from "react";
import { Be_Vietnam_Pro, Fraunces } from "next/font/google";
import { SITE } from "@/constants/site";
import SmoothScroll from "@/components/providers/SmoothScroll";
import CartProvider from "@/components/providers/CartProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/FloatingContact";
import CartDrawer from "@/components/cart/CartDrawer";
import ConsultModal from "@/components/layout/ConsultModal";
import "./globals.css";

const body = Be_Vietnam_Pro({
  variable: "--font-body",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const display = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} – Hoa tươi, Trái cây Việt, Quà tặng & Mâm lễ`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    locale: SITE.locale,
    siteName: SITE.name,
    images: ["/images/brand/mockup-5.jpg"],
  },
};

export const viewport = {
  themeColor: "#fffaf0",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={`${body.variable} ${display.variable}`}>
      <body className="flex min-h-svh flex-col overflow-x-clip">
        <SmoothScroll>
          <CartProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <Suspense fallback={null}>
              <FloatingContact />
            </Suspense>
            <CartDrawer />
            <ConsultModal />
          </CartProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
