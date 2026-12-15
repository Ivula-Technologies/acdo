import { useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { focusAreas, type FocusArea } from "../data";
import SectionHeading from "./SectionHeading";

function FocusModal({ area, onClose }: { area: FocusArea; onClose: () => void }) {
  const Icon = area.icon;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`focus-${area.id}`}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between border-b bg-white px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/10 text-brand">
              <Icon className="h-5 w-5" />
            </span>
            <h3 id={`focus-${area.id}`} className="text-xl font-bold text-brand">
              {area.title}
            </h3>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-full p-2 text-gray-500 hover:bg-gray-100">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-4 px-6 py-6 leading-relaxed text-gray-700">
          <img src={area.image} alt={area.title} className="mb-2 h-64 w-full rounded-xl object-cover" />
          {area.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {area.bullets && (
            <>
              <p>{area.bullets.intro}</p>
              <ul className="list-disc space-y-1 pl-6">
                {area.bullets.items.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </>
          )}
          {area.closing && <p>{area.closing}</p>}
        </div>
        <div className="flex justify-end border-t px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-full bg-brand px-6 py-2 font-semibold text-white transition hover:bg-brand-dark"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default function FocusAreas() {
  const [active, setActive] = useState<FocusArea | null>(null);
  return (
    <section id="focus-areas" className="bg-mist py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Focus Areas"
          text="We thematically focus on climate adaptation and mitigation, health promotion and policy advocacy, economic empowerment, smart agriculture and education."
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area) => {
            const Icon = area.icon;
            return (
              <article
                key={area.id}
                className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={area.image}
                    alt={area.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="relative p-6 pt-10">
                  <span className="absolute -top-7 left-6 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-xl font-semibold text-brand">{area.title}</h3>
                  <p className="mt-3 text-gray-600">{area.summary}</p>
                  <button
                    onClick={() => setActive(area)}
                    className="mt-4 inline-flex items-center gap-1 font-semibold text-lime transition hover:gap-2 hover:text-brand"
                  >
                    Learn more <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      {active && <FocusModal area={active} onClose={() => setActive(null)} />}
    </section>
  );
}
