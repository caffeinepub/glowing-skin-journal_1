import { Instagram, Mail } from "lucide-react";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-16 sm:py-20"
      style={{ background: "#F2E6DC" }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-clay font-sans mb-4">
          Get In Touch
        </p>
        <h2
          className="font-serif text-2xl sm:text-3xl font-bold text-warm-brown mb-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Let's Connect
        </h2>
        <p className="font-sans text-base text-warm-gray mb-10 max-w-md mx-auto">
          Have questions about programs or want personalised advice? Reach out —
          I'd love to hear from you.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-10">
          {/* Instagram */}
          <a
            href="https://instagram.com/glowingskinjournal"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="contact.primary_button"
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 bg-clay text-white font-sans font-medium text-sm tracking-wide rounded-sm hover:bg-[#a3705f] hover:scale-[1.02] transition-all duration-200 shadow-card w-full sm:w-auto"
          >
            <Instagram size={18} />
            DM @glowingskinjournal
          </a>

          {/* Email */}
          <a
            href="mailto:glowingskinjournall@gmail.com"
            data-ocid="contact.secondary_button"
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 border-2 border-clay text-clay font-sans font-medium text-sm tracking-wide rounded-sm hover:bg-clay hover:text-white hover:scale-[1.02] transition-all duration-200 w-full sm:w-auto"
          >
            <Mail size={18} />
            glowingskinjournall@gmail.com
          </a>
        </div>

        <div className="inline-block bg-white/70 rounded-xl px-6 py-4 shadow-xs">
          <p className="text-xs text-warm-gray font-sans">
            💬 DM now to start — I reply within 24 hours
          </p>
        </div>
      </div>
    </section>
  );
}
