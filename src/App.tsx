import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HeroSpecBar } from './components/HeroSpecBar';
import { BrandPositioning } from './components/BrandPositioning';
import { TargetAudience } from './components/TargetAudience';
import { Methodology } from './components/Methodology';
import { Services } from './components/Services';
import { Technology } from './components/Technology';
import { FacilityGallery } from './components/FacilityGallery';
import { Team } from './components/Team';
import { SocialProofLocation } from './components/SocialProofLocation';
import { FAQ } from './components/FAQ';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { QuickWhatsAppFloat } from './components/QuickWhatsAppFloat';

export function App() {
  return (
    <div className="min-h-screen bg-brand-paper text-brand-ink flex flex-col selection:bg-brand-signal selection:text-brand-ink">
      <Header />
      <main className="flex-1">
        <Hero />
        <HeroSpecBar />
        <BrandPositioning />
        <TargetAudience />
        <Methodology />
        <Services />
        <Technology />
        <FacilityGallery />
        <Team />
        <SocialProofLocation />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
      <QuickWhatsAppFloat />
    </div>
  );
}

export default App;
