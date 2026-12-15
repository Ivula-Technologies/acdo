export default function Hero() {
  return (
    <section className="relative flex min-h-[640px] items-center overflow-hidden pt-20">
      <img src="/images/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand/90 via-brand/70 to-brand/40" />
      <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl font-bold leading-tight md:text-6xl">Building Resilient Communities</h1>
          <p className="mt-6 text-xl text-white/90 md:text-2xl">
            Adventist Community Development Organization - West Kenya
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#donate"
              className="rounded-full bg-accent px-8 py-3.5 font-semibold text-white shadow-lg transition hover:bg-accent-dark"
            >
              Support Our Work
            </a>
            <a
              href="#focus-areas"
              className="rounded-full bg-white px-8 py-3.5 font-semibold text-brand shadow-lg transition hover:bg-gray-100"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
      <svg
        className="absolute bottom-0 left-0 w-full text-white"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path fill="currentColor" d="M0,64 C360,140 1080,0 1440,64 L1440,120 L0,120 Z" />
      </svg>
    </section>
  );
}
