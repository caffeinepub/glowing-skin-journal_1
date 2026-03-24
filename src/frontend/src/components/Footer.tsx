import { Heart, Instagram, Mail } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-[#1F1A17] text-white py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="text-peach text-xs mb-1">✿</div>
            <h3
              className="font-serif text-xl font-semibold mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Glowing Skin Journal
            </h3>
            <p className="text-sm text-white/50 font-sans leading-relaxed max-w-xs">
              Certified Face Yoga Coach helping women achieve natural,
              filter-free glow.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-peach font-sans mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "About", href: "#solution" },
                { label: "Programs", href: "#programs" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white font-sans transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-peach font-sans mb-4">
              Connect
            </h4>
            <div className="space-y-3">
              <a
                href="https://instagram.com/glowingskinjournal"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white font-sans transition-colors duration-200"
              >
                <Instagram size={15} />
                @glowingskinjournal
              </a>
              <a
                href="mailto:glowingskinjournall@gmail.com"
                className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white font-sans transition-colors duration-200"
              >
                <Mail size={15} />
                glowingskinjournall@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30 font-sans">
            © {year} Glowing Skin Journal. All rights reserved.
          </p>
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-white/30 hover:text-white/50 font-sans transition-colors duration-200 flex items-center gap-1"
          >
            Built with <Heart size={11} className="text-peach" /> using
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
