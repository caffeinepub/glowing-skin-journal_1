const testimonials = [
  {
    quote:
      "I stopped wearing foundation after just 3 weeks. My skin has never looked better.",
    name: "Priya S.",
    detail: "30-Day Student",
  },
  {
    quote:
      "People keep asking if I got a treatment done. I just did face yoga for 30 days!",
    name: "Meera K.",
    detail: "90-Day Graduate",
  },
  {
    quote:
      "Feel confident without makeup for the first time in years. This program changed me.",
    name: "Anjali R.",
    detail: "Live Class Member",
  },
];

const stars = [1, 2, 3, 4, 5];

const socialProofChips = [
  "Loved by 1500+ students",
  "Feel confident without makeup",
  "Real glow, real results",
];

export function TestimonialsSection() {
  return (
    <section
      className="py-16 sm:py-24"
      style={{
        background:
          "linear-gradient(135deg, #EBC2AA 0%, #F2E6DC 60%, #EBC2AA 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-clay font-sans mb-4">
            Student Stories
          </p>
          <h2
            className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-warm-brown"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Real Women. <em className="italic">Real Glow.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              data-ocid={`testimonials.item.${i + 1}`}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 sm:p-7 shadow-card"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {stars.map((s) => (
                  <span key={s} className="text-clay text-sm">
                    ★
                  </span>
                ))}
              </div>
              <blockquote className="font-serif text-base italic text-warm-brown leading-relaxed mb-5">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-peach flex items-center justify-center">
                  <span className="font-serif font-bold text-clay text-sm">
                    {t.name[0]}
                  </span>
                </div>
                <div>
                  <p className="font-sans font-semibold text-sm text-warm-brown">
                    {t.name}
                  </p>
                  <p className="font-sans text-xs text-warm-gray">{t.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="font-serif text-lg italic text-warm-brown mb-4">
            &ldquo;Real glow, real results — feel confident without
            makeup&rdquo;
          </p>
          {/* Social proof chips */}
          <div className="flex flex-wrap justify-center gap-2 mt-3">
            {socialProofChips.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center px-4 py-1.5 bg-white/70 backdrop-blur-sm border border-clay/20 rounded-full text-xs font-sans font-medium text-clay shadow-sm"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
