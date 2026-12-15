import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { board, management, type Member } from "../data";
import SectionHeading from "./SectionHeading";

function MemberCard({ m }: { m: Member }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative rounded-2xl bg-white p-8 text-center shadow-md transition hover:shadow-xl">
      <div className="mx-auto h-40 w-40 rounded-full border-4 border-lime p-1">
        <img src={m.photo} alt={m.name} className="h-full w-full rounded-full object-cover" loading="lazy" />
      </div>
      <h4 className="mt-5 text-xl font-bold text-ink">{m.name}</h4>
      <p className="mt-1 font-medium text-lime">{m.role}</p>
      <div className="mx-auto my-5 h-px w-16 bg-gray-200" />
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="rounded-full bg-brand px-6 py-2 font-semibold text-white transition hover:bg-brand-dark"
      >
        Expertise Profile
      </button>
      {open && (
        <div className="absolute inset-x-2 top-full z-30 mt-2 max-h-96 overflow-y-auto rounded-xl border bg-white p-5 text-left shadow-2xl">
          <button
            onClick={() => setOpen(false)}
            aria-label="Close profile"
            className="absolute right-3 top-3 rounded-full p-1 text-gray-500 hover:bg-gray-100"
          >
            <X className="h-4 w-4" />
          </button>
          <h5 className="pr-6 font-display text-lg font-bold text-brand">{m.name}</h5>
          <p className="text-sm font-medium text-lime">{m.role}</p>
          <div className="mt-3 space-y-2 text-sm text-gray-700">
            {m.profile.map((p) => (
              <p key={p.label}>
                <strong className="text-ink">{p.label}:</strong> {p.text}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Team() {
  return (
    <section id="team" className="bg-mist py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Team"
          text="Meet the dedicated professionals working to make a difference in West Kenya communities."
        />
        <h3 className="mb-8 text-center text-2xl font-semibold text-brand">Board Members</h3>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {board.map((m) => (
            <MemberCard key={m.name} m={m} />
          ))}
        </div>
        <h3 className="mb-8 mt-16 text-center text-2xl font-semibold text-brand">Management Team</h3>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {management.map((m) => (
            <MemberCard key={m.name} m={m} />
          ))}
        </div>
      </div>
    </section>
  );
}
