const trustPoints = [
  {
    icon: "🏆",
    title: "Certified Face Yoga Coach",
    desc: "Trained and certified — not just a wellness influencer.",
  },
  {
    icon: "🌿",
    title: "Natural & Safe Methods",
    desc: "Zero chemicals. Zero side effects. Just your face and 15 minutes.",
  },
  {
    icon: "✨",
    title: "Visible Results in Days",
    desc: "Students notice a difference by Day 3. Not weeks — days.",
  },
  {
    icon: "🌍",
    title: "Global Student Community",
    desc: "1500+ students across India, UAE, UK, and beyond.",
  },
];

export function TrustSection() {
  return (
    <section className="py-16 sm:py-24" style={{ background: "#F7F1EA" }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-clay font-sans mb-4">
            Certified · Trusted · Proven
          </p>
          <h2
            className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-warm-brown"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Why <em className="italic text-clay">1500+ Students</em> Trust Us
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12">
          {trustPoints.map((point) => (
            <div
              key={point.title}
              className="bg-white rounded-2xl p-6 text-center shadow-card hover:shadow-card-hover transition-shadow duration-300"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-peach/40 text-2xl mb-4">
                {point.icon}
              </div>
              <h3
                className="font-serif text-base font-bold text-warm-brown mb-2 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {point.title}
              </h3>
              <p className="text-xs text-warm-gray font-sans leading-relaxed">
                {point.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#programs"
            data-ocid="trust.primary_button"
            className="inline-flex items-center justify-center min-h-[52px] px-10 py-3.5 bg-clay text-white font-sans font-medium text-sm tracking-wide rounded-sm hover:bg-[#a3705f] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-card"
          >
            Begin Transformation ✨
          </a>
        </div>
      </div>
    </section>
  );
}
