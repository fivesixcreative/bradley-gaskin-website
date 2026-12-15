import Hero from "@/components/Hero";
import SiteHeader from "@/components/SiteHeader";
import Listen from "@/components/Listen";
import Singles from "@/components/Singles";
import Tour from "@/components/Tour";
import Merch from "@/components/merch/Merch";
import About from "@/components/About";
import Newsletter from "@/components/Newsletter";
import SiteFooter from "@/components/SiteFooter";
import { CartProvider } from "@/components/merch/CartProvider";
import CartDrawer from "@/components/merch/CartDrawer";

export default function Home() {
  return (
    <CartProvider>
      <SiteHeader />
      <main>
        <Hero />
        <Listen />
        <Singles />
        <Newsletter />
        <Tour />
        <Merch />
        <About />
      </main>
      <SiteFooter />
      <CartDrawer />
    </CartProvider>
  );
}
