import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContactForm from "@/components/ContactForm";
import { CartProvider } from "@/components/merch/CartProvider";
import CartDrawer from "@/components/merch/CartDrawer";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact | Bradley Gaskin" };

export default function ContactPage() {
  return (
    <CartProvider>
      <SiteHeader />
      <main className="bg-black px-6 pb-24 pt-36 md:pt-44">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-title text-5xl leading-none md:text-6xl">{site.contact.heading}</h1>
          <p className="mt-5 text-lg text-cream/85">{site.contact.text}</p>
          <ContactForm />
        </div>
      </main>
      <SiteFooter />
      <CartDrawer />
    </CartProvider>
  );
}
