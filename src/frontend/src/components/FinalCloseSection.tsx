export function FinalCloseSection() {
  return (
    <section
      className="py-16 sm:py-24 text-center"
      style={{
        background:
          "linear-gradient(160deg, #F7F1EA 0%, #EBC2AA 50%, #E9B59D 100%)",
      }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="mb-4">
          <span className="text-4xl">✿</span>
        </div>
        <h2
          className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-warm-brown leading-[1.2] mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          You don't need filters. <br />
          <em className="italic">You need the right routine.</em>
        </h2>
        <p className="font-sans text-base sm:text-lg text-warm-brown/70 mb-10 max-w-md mx-auto">
          Your natural glow is waiting. It's 15 minutes away, every single day.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#programs"
            data-ocid="finalclose.primary_button"
            className="inline-flex items-center justify-center min-h-[56px] px-10 py-4 bg-clay text-white font-sans font-medium text-sm tracking-wide rounded-sm hover:bg-[#a3705f] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-card w-full sm:w-auto"
          >
            Start 7-Day Program — ₹699
          </a>
          <a
            href="https://superprofile.bio/course/9ad36c1f-c543-4555-ae1d-2d6c10ff834a"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="finalclose.secondary_button"
            className="inline-flex items-center justify-center min-h-[56px] px-10 py-4 bg-[#1F1A17] text-white font-sans font-medium text-sm tracking-wide rounded-sm hover:bg-[#2e2720] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 w-full sm:w-auto"
          >
            Start 90-Day Program — ₹3,000
          </a>
        </div>
      </div>
    </section>
  );
}
