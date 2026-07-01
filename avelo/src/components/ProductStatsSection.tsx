// Product page stat cards section — 4 cards below hero
// 99.99% Uptime | 500/sec Throughput | 10,000+ Businesses | 100+ Countries

const imgRectangle187  = "http://localhost:3845/assets/e15734813d815af1315bfd61ea1bc6704f81857a.png";
const imgRectangle190  = "http://localhost:3845/assets/38e1735ec543f39d7745ba905cfdcb4d08e80f7a.png";
const imgEllipse96     = "http://localhost:3845/assets/c3a17755d1594aa63ba98283fcf64bc6242ff011.svg";

export default function ProductStatsSection() {
  return (
    // Section container — sits at y=1200 within the product page (below hero trust strip)
    <div style={{ position: 'relative', width: '1920px', height: '700px' }}>

      {/* Section heading */}
      <div
        id="product-scale-heading"
        style={{ position: 'absolute', top: '96px', left: '121px', width: '1031px', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '80px', lineHeight: '105.6px', color: '#000', letterSpacing: '-1.6px' }}
      >
        <span>Scale Without Limits with Official </span>
        <span style={{ color: '#32d851' }}>WhatsApp Business API</span>
      </div>

      {/* ── Card 1: 99.99% Uptime (image background, white text) ── */}
      <div
        className="gsap-product-stat-card"
        style={{ position: 'absolute', top: '267px', left: '121px', width: '360px', height: '484px', borderRadius: '35px', overflow: 'hidden' }}
      >
        <img
          alt="99.99% Uptime"
          style={{ position: 'absolute', inset: 0, maxWidth: 'none', objectFit: 'cover', borderRadius: '35px', width: '100%', height: '100%' }}
          src={imgRectangle187}
        />
        <div style={{ position: 'absolute', bottom: '60px', left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '55px', color: '#fff', textAlign: 'center', letterSpacing: '-1.1px' }}>
          <p style={{ lineHeight: 1.32, marginBottom: 0 }}>99.99%</p>
          <p style={{ lineHeight: 1.32 }}>Uptime</p>
        </div>
      </div>

      {/* ── Card 2: 500/sec Throughput (cream bg, black text, circle SVG) ── */}
      <div
        className="gsap-product-stat-card"
        style={{ position: 'absolute', top: '283px', left: '561px', width: '360px', height: '468px', borderRadius: '35px', background: '#f6f2e9', overflow: 'hidden' }}
      >
        <div style={{ position: 'absolute', top: '175px', left: '-14px', width: '333px', height: '388px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ transform: 'rotate(39.36deg) scaleY(0.99) skewX(5.89deg)', transformOrigin: 'center' }}>
            <img alt="" style={{ display: 'block', width: '215px', height: '302px' }} src={imgEllipse96} />
          </div>
        </div>
        <div style={{ position: 'absolute', top: '161px', left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '55px', color: '#000', textAlign: 'center', letterSpacing: '-1.1px' }}>
          <p style={{ lineHeight: 1.32, marginBottom: 0 }}>500/sec</p>
          <p style={{ lineHeight: 1.32 }}>Throughput</p>
        </div>
      </div>

      {/* ── Card 3: 10,000+ Businesses Served (rotated image, white text) ── */}
      <div
        className="gsap-product-stat-card"
        style={{ position: 'absolute', top: '351px', left: '1001px', width: '360px', height: '400px', borderRadius: '35px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <div style={{ transform: 'rotate(180deg)', width: '100%', height: '100%' }}>
          <img
            alt="10000+ Businesses"
            style={{ position: 'absolute', inset: 0, maxWidth: 'none', objectFit: 'cover', borderRadius: '35px', width: '100%', height: '100%', objectPosition: 'bottom' }}
            src={imgRectangle190}
          />
        </div>
        <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '55px', color: '#fff', textAlign: 'center', letterSpacing: '-1.1px' }}>
          <p style={{ lineHeight: 1.32, marginBottom: 0 }}>10,000+</p>
          <p style={{ lineHeight: 1.32 }}>Businesses Served</p>
        </div>
      </div>

      {/* ── Card 4: 100+ Countries (dark gradient, cream text) ── */}
      <div
        className="gsap-product-stat-card"
        style={{ position: 'absolute', top: '210px', left: '1441px', width: '360px', height: '541px', borderRadius: '35px', background: 'linear-gradient(to bottom, #26714a 0%, rgba(19,99,58,0.9) 62.5%, #0f0f0f 100%)' }}
      >
        <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '55px', color: '#fbf5dd', textAlign: 'center', letterSpacing: '-1.1px' }}>
          <p style={{ lineHeight: 1.32, marginBottom: 0 }}>100+</p>
          <p style={{ lineHeight: 1.32 }}>Countries</p>
        </div>
      </div>

    </div>
  );
}
