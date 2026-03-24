import { AnnouncementBar } from "./components/AnnouncementBar";
import { BenefitsSection } from "./components/BenefitsSection";
import { ContactSection } from "./components/ContactSection";
import { FinalCloseSection } from "./components/FinalCloseSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { MeetSonalSection } from "./components/MeetSonalSection";
import { Navigation } from "./components/Navigation";
import { PainPointSection } from "./components/PainPointSection";
import { ProgramsSection } from "./components/ProgramsSection";
import { SolutionSection } from "./components/SolutionSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { TrustSection } from "./components/TrustSection";
import { UrgencySection } from "./components/UrgencySection";

export default function App() {
  return (
    <div className="min-h-screen bg-ivory">
      <AnnouncementBar />
      <Navigation />
      <main>
        <HeroSection />
        <MeetSonalSection />
        <PainPointSection />
        <SolutionSection />
        <ProgramsSection />
        <TrustSection />
        <BenefitsSection />
        <TestimonialsSection />
        <UrgencySection />
        <ContactSection />
        <FinalCloseSection />
      </main>
      <Footer />
    </div>
  );
}
