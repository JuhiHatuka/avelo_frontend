import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import OmnichannelSection from '@/components/OmnichannelSection';
import AISection from '@/components/AISection';
import MarketingSection from '@/components/MarketingSection';
import IntegrationsSection from '@/components/IntegrationsSection';
import FeaturesSection from '@/components/FeaturesSection';
import FooterSection from '@/components/FooterSection';
import GSAPAnimations from '@/components/GSAPAnimations';
import HomePopupTrigger from '@/components/HomePopupTrigger';

export default function Home() {
  return (
    <div style={{ width: '1920px', height: '15613px', position: 'relative', backgroundColor: '#ffffff', overflow: 'hidden' }}>

      {/* Navbar + Hero: direct children of root frame (y=0 to ~1134) */}
      <Navbar />
      <HeroSection />

      {/* pg 9 — WhatsApp at the core (y=1134, h=2623) */}
      <div style={{ position: 'absolute', top: '1134px', left: '0', width: '1920px', height: '2623px' }}>
        <OmnichannelSection />
      </div>

      {/* pg 3 — 10X performance (y=3637, h=1480) */}
      <div style={{ position: 'absolute', top: '3637px', left: '0', width: '1920px', height: '1480px' }}>
        <AISection />
      </div>

      {/* pg 4 — Marketing + Sales + Delight (y=5117, h=4490) */}
      <div style={{ position: 'absolute', top: '5117px', left: '0', width: '1920px', height: '4490px' }}>
        <MarketingSection />
      </div>

      {/* pg 5 — Integrations (y=9378, h=1218) */}
      <div style={{ position: 'absolute', top: '9378px', left: '0', width: '1920px', height: '1218px' }}>
        <IntegrationsSection />
      </div>

      {/* pg 6 — Features + Social proof (y=10596, h=4023) */}
      <div style={{ position: 'absolute', top: '10596px', left: '0', width: '1920px', height: '4023px' }}>
        <FeaturesSection />
      </div>

      {/* Footer (y=14619, w=1680, h=847 centered in 1920) */}
      <div id="gsap-footer" style={{ position: 'absolute', top: '14619px', left: '120px', width: '1680px', height: '847px' }}>
        <FooterSection />
      </div>

      {/* GSAP animations — client-only, renders nothing to DOM */}
      <GSAPAnimations />
      <HomePopupTrigger />

    </div>
  );
}
