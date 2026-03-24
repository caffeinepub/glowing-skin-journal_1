const painPoints = [
  {
    emoji: "🫠",
    title: "Puffy Face",
    desc: "You wake up looking swollen, tired, and older than you feel inside.",
  },
  {
    emoji: "😶",
    title: "No Jawline",
    desc: "That defined, sculpted look feels impossible without expensive treatments.",
  },
  {
    emoji: "😐",
    title: "Dull Skin",
    desc: "Your skin looks lifeless in photos and you reach for filters every time.",
  },
  {
    emoji: "😟",
    title: "Wrinkles & Pigmentation",
    desc: "Fine lines and dark spots are stealing your confidence one day at a time.",
  },
];

export function PainPointSection() {
  return (
    <section className="bg-[#1F1A17] py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-peach font-sans mb-4">
            Sound familiar?
          </p>
          <h2
            className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-[1.3] max-w-2xl mx-auto"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            "How many times have you looked in the mirror and felt{" "}
            <em className="italic text-peach">something is missing</em>?"
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {painPoints.map((point) => (
            <div
              key={point.title}
              className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/8 transition-colors duration-200"
            >
              <div className="text-3xl mb-3">{point.emoji}</div>
              <h3 className="font-serif text-lg font-semibold text-white mb-2">
                {point.title}
              </h3>
              <p className="text-sm text-white/60 font-sans leading-relaxed">
                {point.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="font-serif text-xl italic text-peach">
            You're not alone. And it's not your fault.
          </p>
        </div>
      </div>
    </section>
  );
}
