const benefits = [
  {
    icon: "✨",
    title: "Natural Glow",
    desc: "Boost circulation and lymphatic drainage for skin that radiates from within — no highlighter needed.",
  },
  {
    icon: "🌿",
    title: "Zero Chemicals",
    desc: "Completely clean practice. No creams, no supplements, nothing but your hands and intention.",
  },
  {
    icon: "🏋️",
    title: "Face Lifting",
    desc: "Tone and strengthen facial muscles to naturally lift sagging skin and define your features.",
  },
  {
    icon: "💫",
    title: "Confidence Boost",
    desc: "When you feel good in your skin, it shows. Step out with a new sense of radiance and self-assurance.",
  },
];

export function BenefitsSection() {
  return (
    <section className="py-16 sm:py-24" style={{ background: "#F7F1EA" }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-clay font-sans mb-4">
            Why It Works
          </p>
          <h2
            className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-warm-brown"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            What Face Yoga Does <em className="italic text-clay">For You</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-peach/40 text-3xl mb-4 group-hover:bg-peach/70 transition-colors duration-300">
                {benefit.icon}
              </div>
              <h3
                className="font-serif text-lg font-semibold text-warm-brown mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {benefit.title}
              </h3>
              <p className="text-sm text-warm-gray font-sans leading-relaxed">
                {benefit.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#programs"
            data-ocid="benefits.primary_button"
            className="inline-flex items-center justify-center min-h-[52px] px-10 py-3.5 bg-clay text-white font-sans font-medium text-sm tracking-wide rounded-sm hover:bg-[#a3705f] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-card"
          >
            Start Your Glow ✨
          </a>
        </div>
      </div>
    </section>
  );
}
