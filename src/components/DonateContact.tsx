import { CreditCard, MapPin, Phone, Mail } from "lucide-react";
import { contact } from "../data";
import Social from "./Social";

export default function DonateContact() {
  return (
    <section id="donate" className="bg-gradient-to-br from-brand to-lime py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="text-white">
          <h2 className="text-3xl font-bold md:text-4xl">Support Our Work</h2>
          <p className="mt-4 text-lg text-white/90">
            Your donation can help us continue our mission of building resilient communities in West Kenya. Every
            contribution makes a difference.
          </p>
          <div className="mt-8 rounded-2xl border border-white/30 bg-white/15 p-8 backdrop-blur">
            <div className="flex items-center gap-3">
              <CreditCard className="h-7 w-7" />
              <h3 className="text-2xl font-semibold">Donation Details</h3>
            </div>
            <dl className="mt-6 space-y-3 text-lg">
              <div className="flex gap-2">
                <dt className="font-semibold">PayBill:</dt>
                <dd>{contact.paybill}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-semibold">Account No:</dt>
                <dd>{contact.account}</dd>
              </div>
            </dl>
          </div>
        </div>
        <div id="contact" className="rounded-2xl bg-white p-8 shadow-xl md:p-10">
          <h2 className="text-3xl font-bold text-brand">Contact Us</h2>
          <ul className="mt-8 space-y-6">
            <li className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-ink">Address</p>
                <p className="text-gray-600">{contact.address}</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-ink">Phone</p>
                <a href={contact.phoneHref} className="text-gray-600 hover:text-brand">
                  {contact.phone}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-ink">Email</p>
                <a href={`mailto:${contact.email}`} className="text-gray-600 hover:text-brand">
                  {contact.email}
                </a>
              </div>
            </li>
          </ul>
          <h3 className="mt-10 text-xl font-semibold text-brand">Follow Us</h3>
          <Social className="mt-4" />
        </div>
      </div>
    </section>
  );
}
