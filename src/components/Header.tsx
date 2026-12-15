import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#focus-areas", label: "Focus Areas" },
  { href: "#team", label: "Our Team" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 bg-white/95 backdrop-blur transition-shadow ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href={import.meta.env.BASE_URL} className="flex items-center" aria-label="ACDO West Kenya home">
          <img src="logo.png" alt="ACDO West Kenya" className="h-14 w-auto" />
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="font-medium text-gray-700 transition hover:text-brand">
              {l.label}
            </a>
          ))}
          <a
            href="#donate"
            className="rounded-full bg-accent px-6 py-2.5 font-semibold text-white shadow transition hover:bg-accent-dark"
          >
            Donate
          </a>
        </nav>
        <button
          className="rounded-md p-2 text-brand md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="border-t bg-white px-4 pb-4 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 font-medium text-gray-700 hover:text-brand"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#donate"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-accent px-6 py-2.5 text-center font-semibold text-white"
          >
            Donate
          </a>
        </nav>
      )}
    </header>
  );
}
