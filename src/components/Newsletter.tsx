import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";

// The live site's form shows no back-end. Wire this to a mailing service (e.g. Mailchimp, Brevo) when ready.
export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
    setEmail("");
  };
  return (
    <section className="bg-brand py-16 text-white">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold md:text-4xl">Stay Updated</h2>
        <p className="mt-4 text-lg text-white/85">
          Subscribe to our newsletter to receive updates on our projects, events, and opportunities to get involved.
        </p>
        <form onSubmit={submit} className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
          <label className="relative flex-1">
            <span className="sr-only">Your email address</span>
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="w-full rounded-full bg-white py-3.5 pl-12 pr-4 text-ink outline-none focus:ring-4 focus:ring-lime/50"
            />
          </label>
          <button
            type="submit"
            className="rounded-full bg-accent px-8 py-3.5 font-semibold text-white shadow transition hover:bg-accent-dark"
          >
            Subscribe
          </button>
        </form>
        {done && <p className="mt-4 font-medium text-lime">Thank you for subscribing!</p>}
        <p className="mt-4 text-sm text-white/70">
          We respect your privacy. Your information will not be shared with third parties.
        </p>
      </div>
    </section>
  );
}
