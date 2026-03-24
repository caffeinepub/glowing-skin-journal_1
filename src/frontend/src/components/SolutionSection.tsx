const pillars = [
  {
    icon: "🌿",
    title: "Natural & Chemical-Free",
    desc: "No serums, no injections, no side effects. Just the power of your own muscles and intentional movement.",
  },
  {
    icon: "🔬",
    title: "Clinically Proven",
    desc: "Studies show facial exercises increase muscle thickness and improve skin elasticity, producing visible lift and tone.",
  },
  {
    icon: "🛡️",
    title: "Safe Alternative to Treatments",
    desc: "Skip the botox, skip the fillers. Face yoga is a gentle, sustainable practice that ages beautifully with you.",
  },
];

export function SolutionSection() {
  return (
    <section
      id="solution"
      className="py-16 sm:py-24"
      style={{ background: "#F7F1EA" }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-clay font-sans mb-4">
            The Answer You've Been Looking For
          </p>
          <h2
            className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-warm-brown mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Face Yoga Is Your{" "}
            <em className="italic text-clay">Natural Answer</em>
          </h2>
          <p className="text-warm-gray font-sans text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            A centuries-old practice, backed by modern science — and it costs
            nothing but 15 minutes of your day.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-white rounded-xl p-6 sm:p-8 shadow-card hover:shadow-card-hover transition-shadow duration-300 text-center"
            >
              <div className="text-4xl mb-4">{pillar.icon}</div>
              <h3
                className="font-serif text-xl font-semibold text-warm-brown mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {pillar.title}
              </h3>
              <p className="text-sm text-warm-gray font-sans leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
