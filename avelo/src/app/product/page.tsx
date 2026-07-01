import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import ProductAPISection from '@/components/ProductAPISection';
import ProductGSAPAnimations from '@/components/ProductGSAPAnimations';

// Restructured: Shared Team Inbox hero + Supported Businesses removed from Frame 2.
// Zero Confusion section moved to before FAQ (FAQ shifted +1500px).
// Footer at 13701px; total height 14548px.
export default function ProductPage() {
  return (
    <div style={{ width: '1920px', height: '13048px', position: 'relative', backgroundColor: '#ffffff', overflow: 'hidden' }}>
      <Navbar />
      <ProductAPISection />

      <div id="gsap-footer" style={{ position: 'absolute', top: '12201px', left: '120px', width: '1680px', height: '847px' }}>
        <FooterSection />
      </div>

      <ProductGSAPAnimations />
    </div>
  );
}
