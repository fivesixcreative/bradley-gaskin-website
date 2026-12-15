"use client";

import Link from "next/link";
import { useState } from "react";

export default function MobileMenu({ links }: { links: readonly (readonly [string, string])[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="grid h-10 w-10 place-items-center text-cream">
        <span className="text-2xl leading-none">{open ? "✕" : "☰"}</span>
      </button>
      {open && (
        <ul className="absolute inset-x-0 top-full border-t border-white/10 bg-black px-6 py-4">
          {links.map(([label, href]) => (
            <li key={label}>
              <Link href={href} onClick={() => setOpen(false)} className="block py-3 text-lg tracking-[0.06em] text-cream/90">{label}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
