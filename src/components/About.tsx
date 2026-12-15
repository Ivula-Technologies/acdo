export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-12 bg-lime" />
            <span className="font-semibold uppercase tracking-wide text-lime">About Us</span>
          </div>
          <h3 className="mt-4 text-3xl font-bold text-brand md:text-4xl">Empowering West Kenya Communities</h3>
          <p className="mt-6 text-lg leading-relaxed text-gray-600">
            Adventist Community Development Organization – West Kenya is a registered NGO with its head office in
            Kisumu, working in Kisumu, Homa Bay, Nyamira, Vihiga and Migori counties.
          </p>
          <div className="mt-8 space-y-5">
            <div className="rounded-lg border-l-4 border-brand bg-mist p-6 shadow-sm">
              <h4 className="text-xl font-semibold text-brand">Our Mission</h4>
              <p className="mt-2 text-gray-600">
                To build resilient grassroots communities through participatory, human-centered approaches that
                foster sustainable development.
              </p>
            </div>
            <div className="rounded-lg border-l-4 border-accent bg-mist p-6 shadow-sm">
              <h4 className="text-xl font-semibold text-accent">Our Vision</h4>
              <p className="mt-2 text-gray-600">Resilient individuals and communities enjoying fullness of life.</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -left-6 -top-6 h-32 w-32 rounded-full bg-lime/20" />
          <div className="absolute -bottom-6 -right-6 h-40 w-40 rounded-full bg-accent/15" />
          <img
            src="/images/about.jpg"
            alt="ACDO West Kenya community work"
            className="relative w-full rounded-2xl object-cover shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
