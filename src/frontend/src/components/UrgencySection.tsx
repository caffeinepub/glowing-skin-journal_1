export function UrgencySection() {
  return (
    <section
      className="py-16 sm:py-24 text-center"
      style={{ background: "#1F1A17" }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-peach font-sans mb-6">
          The Clock Is Ticking
        </p>
        <h2
          className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.2] mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Start today or <em className="italic text-peach">stay the same.</em>
        </h2>
        <p className="font-sans text-base sm:text-lg text-white/60 mb-10 max-w-xl mx-auto leading-relaxed">
          Your glow won't come from waiting. Every day you delay is a day your
          face doesn't transform. The women who started last month are already
          seeing results.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#programs"
            data-ocid="urgency.primary_button"
            className="inline-flex items-center justify-center min-h-[56px] px-10 py-4 bg-clay text-white font-sans font-medium text-base tracking-wide rounded-sm hover:bg-[#a3705f] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-featured"
          >
            Begin Your Transformation Now ✨
          </a>
          <a
            href="#programs"
            data-ocid="urgency.secondary_button"
            className="inline-flex items-center justify-center min-h-[56px] px-10 py-4 border-2 border-peach text-peach font-sans font-medium text-base tracking-wide rounded-sm hover:bg-peach hover:text-white hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            Begin Transformation
          </a>
        </div>
        <p className="text-xs text-white/30 font-sans mt-5">
          Join 1500+ women who chose their glow
        </p>
      </div>
    </section>
  );
}
