import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gallery } from "../data";
import SectionHeading from "./SectionHeading";

function usePerView() {
  const get = () => (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
  const [n, setN] = useState(get);
  useEffect(() => {
    const onResize = () => setN(get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return n;
}

export default function Gallery() {
  const perView = usePerView();
  const [index, setIndex] = useState(0);
  const count = gallery.length;
  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [index]); // eslint-disable-line react-hooks/exhaustive-deps

  const visible = Array.from({ length: perView }, (_, k) => gallery[(index + k) % count]);

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Our Gallery" text="Featured Events" />
        <div className="grid gap-6" style={{ gridTemplateColumns: `repeat(${perView}, minmax(0, 1fr))` }}>
          {visible.map((img, k) => (
            <div key={`${index}-${k}`} className="overflow-hidden rounded-2xl shadow-md">
              <img src={img.src} alt={img.alt} className="h-72 w-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            onClick={prev}
            className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2 font-semibold text-white hover:bg-brand-dark"
          >
            <ArrowLeft className="h-4 w-4" /> Previous
          </button>
          <div className="flex gap-2">
            {gallery.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to image ${i + 1}`}
                className={`h-2.5 rounded-full transition-all ${i === index ? "w-6 bg-brand" : "w-2.5 bg-gray-300"}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2 font-semibold text-white hover:bg-brand-dark"
          >
            Next <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
