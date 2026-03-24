const programs = [
  {
    id: "7day",
    badge: "Perfect for Beginners",
    title: "7-Day Face Fitness Program",
    price: "₹699",
    priceNote: "one-time payment",
    features: [
      "✓ Beginner friendly — no experience needed",
      "✓ Quick visible glow from Day 3",
      "✓ Just 15–20 mins daily",
      "✓ Video-guided routines",
    ],
    cta: "Start 7-Day Glow",
    ctaSubtext: "See Results in 7 Days",
    href: "https://superprofile.bio/course/ab350f54-5279-489a-880a-a1c4c38bcdbe",
    external: true,
    urgency: null,
    featured: false,
  },
  {
    id: "90day",
    badge: "🔥 Most Popular",
    title: "90-Day Ultimate Face Sculpt",
    price: "₹3,000",
    priceNote: "full program",
    features: [
      "✓ Complete face transformation",
      "✓ Jawline + cheekbone sculpting",
      "✓ Anti-aging + collagen boost",
      "✓ Lifetime access to materials",
    ],
    cta: "Start Full Transformation",
    ctaSubtext: null,
    href: "https://superprofile.bio/course/9ad36c1f-c543-4555-ae1d-2d6c10ff834a",
    external: true,
    urgency: "⚡ Most popular — spots limited",
    featured: true,
  },
  {
    id: "live",
    badge: "🔴 LIVE",
    title: "Live Face Yoga Classes",
    price: "₹1,800",
    priceNote: "per month",
    features: [
      "🔴 This Month Fully Booked",
      "📅 Next Batch Coming Soon",
      "⏳ Limited Seats Only",
      "✓ 12 Sessions included",
      "✓ Personal Guidance",
    ],
    cta: "DM to Join Waitlist",
    ctaSubtext: "Message now to get priority access for next batch",
    href: "https://instagram.com/glowingskinjournal",
    external: true,
    urgency: "⚡ Spots fill fast every month",
    featured: false,
  },
];

export function ProgramsSection() {
  return (
    <section
      id="programs"
      className="py-16 sm:py-24"
      style={{ background: "#F2E6DC" }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-clay font-sans mb-4">
            Choose Your Transformation
          </p>
          <h2
            className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-warm-brown mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Programs Designed to{" "}
            <em className="italic text-clay">Transform You</em>
          </h2>
          <p className="text-warm-gray font-sans text-base max-w-xl mx-auto">
            Whether you're a beginner or ready for a full journey — there's a
            program for you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-start">
          {programs.map((prog) => (
            <div
              key={prog.id}
              data-ocid={`programs.${prog.id}.card`}
              className={`relative bg-white rounded-2xl overflow-hidden transition-all duration-300 ${
                prog.featured
                  ? "shadow-featured scale-[1.02] sm:scale-[1.04] border-2 border-clay"
                  : "shadow-card hover:shadow-card-hover"
              }`}
            >
              {prog.featured && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-peach via-clay to-peach-dark" />
              )}

              <div className="p-6 sm:p-7">
                {/* Badge */}
                <div className="mb-4">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-sans font-medium tracking-wide ${
                      prog.featured
                        ? "bg-clay text-white"
                        : prog.id === "live"
                          ? "bg-red-100 text-red-700 border border-red-200"
                          : "bg-secondary text-warm-brown border border-border"
                    }`}
                  >
                    {prog.badge}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="font-serif text-xl font-bold text-warm-brown mb-2 leading-tight"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {prog.title}
                </h3>

                {/* Price */}
                <div className="flex items-baseline gap-1.5 mb-5">
                  <span className="text-3xl font-sans font-bold text-clay">
                    {prog.price}
                  </span>
                  <span className="text-xs text-warm-gray font-sans">
                    {prog.priceNote}
                  </span>
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {prog.features.map((f) => (
                    <li
                      key={f}
                      className="text-sm font-sans text-warm-gray leading-relaxed"
                    >
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Urgency */}
                {prog.urgency && (
                  <p className="text-xs font-sans font-medium text-clay mb-4">
                    {prog.urgency}
                  </p>
                )}

                {/* CTA */}
                <a
                  href={prog.href}
                  data-ocid={`programs.${prog.id}.primary_button`}
                  target={prog.external ? "_blank" : undefined}
                  rel={prog.external ? "noopener noreferrer" : undefined}
                  className={`block w-full text-center min-h-[52px] leading-[52px] rounded-sm font-sans font-medium text-sm tracking-wide transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] ${
                    prog.featured
                      ? "bg-clay text-white hover:bg-[#a3705f] shadow-card"
                      : prog.id === "live"
                        ? "bg-[#1F1A17] text-white hover:bg-[#2e2720]"
                        : "border-2 border-clay text-clay hover:bg-clay hover:text-white"
                  }`}
                >
                  {prog.cta}
                </a>

                {/* CTA subtext */}
                {prog.ctaSubtext && (
                  <p className="text-center text-xs text-warm-gray font-sans mt-2 leading-snug">
                    {prog.ctaSubtext}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
