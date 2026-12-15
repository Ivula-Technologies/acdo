import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "../data";
import SectionHeading from "./SectionHeading";

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

export default function Testimonials() {
  const [i, setI] = useState(0);
  const n = testimonials.length;
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % n), 6000);
    return () => clearInterval(t);
  }, [i, n]);
  const t = testimonials[i];

  return (
    <section className="bg-mist py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="What People Say"
          text="Hear from the communities and individuals who have benefited from our programs."
        />
        <div className="relative rounded-2xl bg-white p-8 shadow-lg md:p-12">
          <span className="absolute -top-6 left-8 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white shadow-lg">
            <Quote className="h-5 w-5" />
          </span>
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
            {t.photo ? (
              <img src={t.photo} alt={t.name} className="h-24 w-24 shrink-0 rounded-full object-cover ring-4 ring-lime" />
            ) : (
              <span className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-brand font-display text-2xl font-bold text-white ring-4 ring-lime">
                {initials(t.name)}
              </span>
            )}
            <div>
              <p className="text-lg italic leading-relaxed text-gray-700">"{t.quote}"</p>
              <p className="mt-4 font-display text-lg font-semibold text-brand">{t.name}</p>
              <p className="text-sm text-gray-500">{t.role}</p>
            </div>
          </div>
        </div>
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => setI((x) => (x - 1 + n) % n)}
            aria-label="Previous testimonial"
            className="rounded-full bg-white p-2 text-brand shadow hover:bg-brand hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          {testimonials.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`Testimonial ${k + 1}`}
              className={`h-2.5 rounded-full transition-all ${k === i ? "w-6 bg-brand" : "w-2.5 bg-gray-300"}`}
            />
          ))}
          <button
            onClick={() => setI((x) => (x + 1) % n)}
            aria-label="Next testimonial"
            className="rounded-full bg-white p-2 text-brand shadow hover:bg-brand hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
