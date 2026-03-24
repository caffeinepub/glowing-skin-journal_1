export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #F7F1EA 0%, #F2E6DC 50%, #EBC2AA 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: copy */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            {/* eyebrow */}
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-clay font-sans font-medium mb-5">
              <span className="w-8 h-px bg-clay inline-block" />
              Face Yoga · Face Fitness · Face Massage
              <span className="w-8 h-px bg-clay inline-block" />
            </p>

            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-warm-brown leading-[1.15] mb-5"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Get a Naturally{" "}
              <em className="italic text-clay">Sculpted Face</em> Without
              Filters or Expensive Treatments
            </h2>

            <p className="font-sans text-base sm:text-lg text-warm-gray mb-6 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Just{" "}
              <strong className="text-warm-brown font-semibold">
                15 minutes a day
              </strong>{" "}
              can transform your face naturally — no needles, no chemicals, no
              filters.
            </p>

            {/* Micro social proof pill */}
            <div className="flex justify-center lg:justify-start mb-6">
              <span className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-clay/20 rounded-full px-4 py-1.5 text-xs font-sans font-medium text-clay shadow-sm">
                <span className="text-base">💗</span> Loved by 1500+ students
                worldwide
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a
                href="#programs"
                data-ocid="hero.primary_button"
                className="inline-flex items-center justify-center min-h-[52px] px-8 py-3.5 bg-clay text-white font-sans font-medium text-sm tracking-wide rounded-sm hover:bg-[#a3705f] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-card"
              >
                Start Your Glow Today ✨
              </a>
              <a
                href="#programs"
                data-ocid="hero.secondary_button"
                className="inline-flex items-center justify-center min-h-[52px] px-8 py-3.5 border-2 border-clay text-clay font-sans font-medium text-sm tracking-wide rounded-sm hover:bg-clay hover:text-white hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                View Programs
              </a>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 mt-8">
              {[
                { icon: "⭐", text: "1500+ Happy Students" },
                { icon: "🏆", text: "Certified Face Yoga Coach" },
                { icon: "🌍", text: "Trusted by Global Clients" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-1.5">
                  <span className="text-base">{item.icon}</span>
                  <span className="text-xs text-warm-gray font-sans">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: hero image */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-[360px] lg:max-w-none">
              {/* Decorative ring */}
              <div
                className="absolute -inset-3 rounded-[2rem] opacity-40"
                style={{
                  background:
                    "radial-gradient(ellipse at center, #E9B59D 0%, transparent 70%)",
                }}
              />
              <img
                src="/assets/generated/hero-woman.dim_800x1000.jpg"
                alt="Woman with natural glowing skin after face yoga practice"
                className="relative w-full rounded-[1.5rem] object-cover object-top shadow-featured"
                style={{ aspectRatio: "4/5", maxHeight: "540px" }}
                loading="eager"
              />
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 sm:-left-8 bg-white rounded-xl shadow-card px-4 py-3">
                <p className="font-serif text-sm font-bold text-warm-brown">
                  "Filter-free glow"
                </p>
                <p className="text-xs text-warm-gray font-sans mt-0.5">
                  Real results · Real faces
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
