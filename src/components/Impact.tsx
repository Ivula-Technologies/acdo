import { Users, Leaf, Monitor, Award } from "lucide-react";
import SectionHeading from "./SectionHeading";

const stats = [
  { value: "15,000+", label: "People Impacted", icon: Users, tone: "bg-brand/10 text-brand" },
  { value: "25,000+", label: "Trees Planted", icon: Leaf, tone: "bg-lime/15 text-lime" },
  { value: "5", label: "Counties Served", icon: Monitor, tone: "bg-accent/15 text-accent" },
  { value: "3+", label: "Years of Service", icon: Award, tone: "bg-brand/10 text-brand" },
];

export default function Impact() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Impact"
          text="Since our establishment, we have made significant progress in building resilient communities across West Kenya."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ value, label, icon: Icon, tone }) => (
            <div key={label} className="rounded-2xl bg-white p-8 text-center shadow-md transition hover:shadow-xl">
              <span className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${tone}`}>
                <Icon className="h-8 w-8" />
              </span>
              <div className="mt-5 font-display text-4xl font-bold text-brand">{value}</div>
              <div className="mt-2 font-medium text-gray-600">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
