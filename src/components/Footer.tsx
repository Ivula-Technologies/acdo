import { focusAreas, contact } from "../data";
import Social from "./Social";

const quick = [
  { href: "#about", label: "About Us" },
  { href: "#team", label: "Our Team" },
  { href: "#focus-areas", label: "Focus Areas" },
  { href: "#donate", label: "Donate" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <h3 className="text-xl font-bold text-white">ACDO West Kenya</h3>
          <p className="mt-4 text-sm leading-relaxed">
            Building resilience of grassroot communities through participatory approaches on sustainable livelihoods
            and climate resilience.
          </p>
          <Social className="mt-6" />
        </div>
        <div>
          <h4 className="text-lg font-semibold text-white">Focus Areas</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {focusAreas.map((f) => (
              <li key={f.id}>
                <a href="#focus-areas" className="hover:text-lime">
                  {f.footerLabel}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {quick.map((q) => (
              <li key={q.href}>
                <a href={q.href} className="hover:text-lime">
                  {q.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold text-white">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>{contact.addressLine1}</li>
            <li>{contact.addressLine2}</li>
            <li>Tel: {contact.phone}</li>
            <li>Email: {contact.email}</li>
            <li>Website: {contact.website}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm sm:flex-row sm:px-6 lg:px-8">
          <p>Powered by Ivula Technologies</p>
          <p>© {new Date().getFullYear()} Adventist Community Development Organization - West Kenya. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
