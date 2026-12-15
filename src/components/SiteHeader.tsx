import Link from "next/link";
import Image from "next/image";
import CartButton from "./merch/CartButton";
import MobileMenu from "./MobileMenu";

const links = [
  ["Music", "/#welcome"],
  ["Tour", "/#tour"],
  ["Videos", "/#stories"],
  ["Merch", "/#goods"],
  ["About", "/#about"],
  ["Contact", "/contact"],
] as const;

// Matches the black bar on Bradley's current site.
export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-black/90 backdrop-blur-sm">
      <nav className="relative mx-auto flex h-16 max-w-7xl items-center gap-4 px-5 md:h-20 md:gap-10 md:px-10" aria-label="Main">
        <MobileMenu links={links} />
        <Link href="/" aria-label="Bradley Gaskin, home">
          <Image src="/brand/bradley-gaskin-logo-02.png" alt="Bradley Gaskin" width={3762} height={1379} preload className="h-9 w-auto md:h-11" />
        </Link>
        <ul className="hidden gap-8 text-[15px] tracking-[0.08em] text-cream/85 md:flex">
          {links.map(([label, href]) => (
            <li key={label}><Link href={href} className="underline-offset-8 hover:text-cream hover:underline">{label}</Link></li>
          ))}
        </ul>
        <CartButton />
      </nav>
    </header>
  );
}
