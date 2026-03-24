import { motion } from "motion/react";

export function MeetSonalSection() {
  return (
    <section
      id="meet-sonal"
      className="py-16 sm:py-24 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #F7F1EA 0%, #F2E6DC 100%)",
      }}
    >
      {/* Subtle background orb */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.88 0.06 50) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <motion.div
            className="relative flex justify-center lg:justify-start"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="relative inline-flex flex-col items-center">
              {/* Glow ring behind image */}
              <div
                className="absolute rounded-full"
                style={{
                  width: "11rem",
                  height: "11rem",
                  boxShadow:
                    "0 0 40px 16px oklch(0.80 0.08 50 / 0.40), 0 10px 40px oklch(0.70 0.10 40 / 0.25)",
                }}
              />
              <img
                src="/assets/uploads/whatsapp_image_2026-03-24_at_9.05.11_am-019d1df0-de64-705f-83e8-64c4e68a515a-1.jpeg"
                alt="Sonal — Certified Face Yoga Coach"
                className="relative rounded-full object-cover object-top w-44 h-44 border-4"
                style={{ borderColor: "oklch(0.90 0.05 50)" }}
              />

              {/* Floating badge */}
              <motion.div
                className="mt-4 bg-white rounded-2xl px-4 py-3 shadow-lg flex items-center gap-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
                style={{ boxShadow: "0 8px 32px oklch(0.70 0.10 40 / 0.18)" }}
              >
                <span className="text-base">✨</span>
                <div>
                  <p
                    className="text-xs font-semibold"
                    style={{ color: "oklch(0.45 0.10 45)" }}
                  >
                    Certified Face Yoga Coach
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "oklch(0.60 0.05 45)" }}
                  >
                    1500+ Students Globally
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Copy Side */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          >
            {/* Eyebrow */}
            <p
              className="text-xs uppercase tracking-[0.2em] font-semibold"
              style={{ color: "oklch(0.55 0.10 45)" }}
            >
              Meet Your Glow Coach
            </p>

            {/* Headline */}
            <h2
              className="font-serif text-4xl sm:text-5xl font-bold leading-tight"
              style={{ color: "oklch(0.35 0.08 45)" }}
            >
              Hi, I'm Sonal ✨
            </h2>

            {/* Credential Pills */}
            <div className="flex flex-wrap gap-2">
              {[
                "🏆 Certified Face Yoga Coach",
                "🌍 1500+ Students Globally",
                "🌿 Natural Methods Only",
              ].map((pill) => (
                <span
                  key={pill}
                  className="inline-block px-4 py-2 rounded-full text-sm font-medium border"
                  style={{
                    background: "oklch(0.93 0.04 50)",
                    color: "oklch(0.40 0.09 45)",
                    borderColor: "oklch(0.80 0.07 45)",
                  }}
                >
                  {pill}
                </span>
              ))}
            </div>

            {/* Story */}
            <p
              className="text-base sm:text-lg leading-relaxed"
              style={{ color: "oklch(0.50 0.05 45)" }}
            >
              I help women feel confident in their natural skin — without
              filters, without expensive treatments, just the right routine.
              Face yoga changed my life and it can change yours too.
            </p>

            {/* Trust Stats */}
            <div
              className="grid grid-cols-3 gap-4 py-5 px-4 rounded-2xl"
              style={{ background: "oklch(0.96 0.02 50 / 0.8)" }}
            >
              {[
                { value: "1500+", label: "Happy Students" },
                { value: "Real Results", label: "Real Glow" },
                { value: "Natural", label: "Methods Only" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p
                    className="text-lg sm:text-xl font-bold leading-tight"
                    style={{ color: "oklch(0.45 0.12 45)" }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="text-xs mt-1"
                    style={{ color: "oklch(0.58 0.06 45)" }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="#programs"
                data-ocid="meet_sonal.primary_button"
                className="inline-flex items-center justify-center px-7 py-4 rounded-full font-semibold text-base transition-all duration-200 hover:opacity-90 hover:scale-[1.02] active:scale-95"
                style={{
                  background: "oklch(0.55 0.13 45)",
                  color: "oklch(0.98 0.01 50)",
                  boxShadow: "0 4px 20px oklch(0.55 0.13 45 / 0.35)",
                }}
              >
                Start Your Glow Journey
              </a>
              <a
                href="#programs"
                data-ocid="meet_sonal.secondary_button"
                className="inline-flex items-center justify-center px-7 py-4 rounded-full font-semibold text-base border-2 transition-all duration-200 hover:bg-opacity-10 hover:scale-[1.02] active:scale-95"
                style={{
                  borderColor: "oklch(0.55 0.13 45)",
                  color: "oklch(0.45 0.12 45)",
                  background: "transparent",
                }}
              >
                Join 1500+ Students
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
