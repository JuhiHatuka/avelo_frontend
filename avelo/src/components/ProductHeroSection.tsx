// Product page hero — pg 14 (frame 378:500)
// All asset URLs from Figma MCP localhost server

const imgLogo        = "https://www.figma.com/api/mcp/asset/15826f3b-8069-4172-a6a9-5f672e2051bc";
const imgFlag        = "https://www.figma.com/api/mcp/asset/a3c2dcdf-1b88-4e13-817c-3f97a19b3c95";
const imgGlobe       = "http://localhost:3845/assets/705e945380a2c9667e2aa8a0770fbd37d9363112.svg";
const imgEllipse90   = "http://localhost:3845/assets/c85c7ae0e037aa140d6be88b6af16f211f1d69cd.svg";
const imgEllipse93   = "http://localhost:3845/assets/00c4e76ddb06726c997a29762c95c0ae29e1e903.svg";
const imgLine1       = "http://localhost:3845/assets/ec71f50af57269d76a6b3351990a5426a9a8f42f.svg";
const imgLine13      = "http://localhost:3845/assets/37b5811e177fe7e071ec702a58651121aaffc92e.svg";
const imgLine14      = "http://localhost:3845/assets/2087a8cf279d010406673788916b9885d7a6d77e.svg";
const imgImage9      = "https://www.figma.com/api/mcp/asset/15e21f8f-0c12-4569-bf2f-24d256289949"; // IndiGo
const imgImage10     = "https://www.figma.com/api/mcp/asset/93457128-c2f4-473c-8076-50c956421549"; // Adani
const imgImage11     = "https://www.figma.com/api/mcp/asset/8f244611-29fc-431b-bfb2-f56bfdb8dc53"; // Vivo
const imgImage12     = "https://www.figma.com/api/mcp/asset/8631b604-8454-492d-b913-923b6d8e0f63"; // Stake
const imgImage7logo  = "https://www.figma.com/api/mcp/asset/7d961e44-22aa-46d6-b844-d91ae6c593ce"; // WA icon logo strip
const imgImage24     = "http://localhost:3845/assets/80fd312ea23e25e5ae45259149e9a14db46a5362.png"; // ROI icon
const imgImage25     = "http://localhost:3845/assets/1feac61a1bcca3f3c8154855422664bfa395cb9a.png"; // Cost icon
const imgImage23     = "http://localhost:3845/assets/24b7820602784860c5f6e98cb76db874d9ae3db7.png"; // Leads icon

export default function ProductHeroSection() {
  return (
    <>
      {/* Navbar bar background */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '1920px', height: '124px', backgroundColor: '#ffffff', boxShadow: '0px 4px 4px 0px rgba(50,216,81,0.4)' }} />

      {/* Left green accent line — Figma node 378:535: Ellipse90 SVG at top=468, left=0, w=10, h=200 */}
      <div style={{ position: 'absolute', top: '468px', left: '0', width: '10px', height: '200px' }}>
        <div style={{ position: 'absolute', inset: '-153% -3100% -157% -3100%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse90} />
        </div>
      </div>

      {/* Hero heading — "Official WhatsApp API" — Figma node 378:521 */}
      <div
        id="product-hero-title"
        style={{ position: 'absolute', top: '193px', left: '120px', width: '877px', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '100px', lineHeight: '120px', color: '#0f0f0d' }}
      >
        <span>Official </span>
        <span style={{ color: '#32d851' }}>WhatsApp </span>
        <span>API</span>
      </div>

      {/* Subtitle — Figma node 378:522 */}
      <p
        id="product-hero-subtitle"
        style={{ position: 'absolute', top: '397px', left: '120px', width: '408px', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '25px', lineHeight: '120px', color: 'rgba(15,15,13,0.8)', margin: 0 }}
      >
        Enterprise-Grade Infrastructure
      </p>

      {/* Right body text — Figma node 378:533 */}
      <p
        id="product-hero-body"
        style={{ position: 'absolute', top: '212px', left: '1170px', width: '750px', fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '25px', lineHeight: 'normal', color: 'rgba(15,15,13,0.7)', textAlign: 'right', margin: 0 }}
      >
        Scale your business with the secure and Official WhatsApp Business API. Automate your sales and support workflows, launch high-converting marketing campaigns, and handle unlimited messaging volume with enterprise-grade reliability. As an Official Meta Business Partner, Avelo provides direct access to the WhatsApp Cloud API infrastructure with full assistance for your Verified Green Tick application to build instant trust with every customer interaction.
      </p>

      {/* Globe / concentric ring — Figma node 378:501: Group1000003156 SVG, w=398 h=388.713, left=760, top=502 */}
      <div style={{ position: 'absolute', top: '502px', left: '760px', width: '398px', height: '388.713px', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: '-30.1% -49.25% -31.97% -56.78%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgGlobe} />
        </div>
      </div>

      {/* Metric badges floating around globe */}
      {/* ROI badge */}
      <div style={{ position: 'absolute', top: '668px', left: '718px', width: '235px', height: '70px', background: '#fff', border: '1px solid #ccc', borderRadius: '12px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }}>
        <div style={{ position: 'absolute', top: '10px', left: '11px', width: '23px', height: '16px', overflow: 'hidden' }}>
          <img alt="" style={{ position: 'absolute', height: '222.22%', left: '-29.89%', maxWidth: 'none', top: '-59.26%', width: '154.84%' }} src={imgImage23} />
        </div>
        <span style={{ position: 'absolute', top: '10px', left: '39px', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '12px', color: '#000' }}>ROI</span>
        <div style={{ position: 'absolute', top: '29px', left: '20px', width: '39px', height: '14px', background: '#dcfce7', borderRadius: '2px' }}>
          <span style={{ position: 'absolute', top: '3px', left: '4px', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '8px', color: '#005529' }}>$ 1.24</span>
        </div>
        <div style={{ position: 'absolute', top: '45px', left: '20px', width: '95px', height: '10px', overflow: 'hidden' }}>
          <div style={{ transform: 'rotate(-16.01deg)', transformOrigin: 'center' }}>
            <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgLine13} />
          </div>
        </div>
      </div>

      {/* Cost badge */}
      <div style={{ position: 'absolute', top: '777px', left: '1098px', width: '235px', height: '70px', background: '#fff', border: '1px solid #ccc', borderRadius: '12px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }}>
        <div style={{ position: 'absolute', top: '12px', left: '14px', width: '23px', height: '16px', overflow: 'hidden' }}>
          <img alt="" style={{ position: 'absolute', height: '222.22%', left: '-29.89%', maxWidth: 'none', top: '-59.26%', width: '154.84%' }} src={imgImage23} />
        </div>
        <span style={{ position: 'absolute', top: '12px', left: '42px', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '12px', color: '#000' }}>Cost</span>
        <div style={{ position: 'absolute', top: '29px', left: '20px', width: '39px', height: '14px', background: '#dcfce7', borderRadius: '2px' }}>
          <span style={{ position: 'absolute', top: '3px', left: '4px', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '8px', color: '#005529' }}>$ 8.42</span>
        </div>
      </div>

      {/* Leads badge */}
      <div style={{ position: 'absolute', top: '509px', left: '1068px', width: '235px', height: '70px', background: '#fff', border: '1px solid #ccc', borderRadius: '12px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }}>
        <div style={{ position: 'absolute', top: '12px', left: '21px', width: '23px', height: '16px', overflow: 'hidden' }}>
          <img alt="" style={{ position: 'absolute', height: '222.22%', left: '-29.89%', maxWidth: 'none', top: '-59.26%', width: '154.84%' }} src={imgImage23} />
        </div>
        <span style={{ position: 'absolute', top: '12px', left: '50px', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '12px', color: '#000' }}>Leads</span>
        <div style={{ position: 'absolute', top: '29px', left: '20px', width: '39px', height: '14px', background: '#dcfce7', borderRadius: '2px' }}>
          <span style={{ position: 'absolute', top: '3px', left: '4px', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '8px', color: '#005529' }}>$ 8.42</span>
        </div>
      </div>

      {/* Icon boxes */}
      <div style={{ position: 'absolute', top: '800px', left: '784px', width: '68px', height: '66px', background: '#fff', borderRadius: '12px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: '46px', height: '45px', overflow: 'hidden' }}>
          <img alt="" style={{ position: 'relative', left: '-18.66%', maxWidth: 'none', width: '138.06%', height: '138.06%', top: '-19.4%' }} src={imgImage24} />
        </div>
      </div>
      <div style={{ position: 'absolute', top: '570px', left: '751px', width: '68px', height: '66px', background: '#fff', borderRadius: '12px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: '55px', height: '55px', overflow: 'hidden' }}>
          <img alt="" style={{ position: 'relative', left: '-99.41%', maxWidth: 'none', width: '199.53%', height: '100%', top: '0' }} src={imgImage9} />
        </div>
      </div>
      <div style={{ position: 'absolute', top: '629px', left: '1129px', width: '68px', height: '66px', background: '#fff', borderRadius: '12px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: '46px', height: '44px', overflow: 'hidden' }}>
          <img alt="" style={{ position: 'relative', height: '218.8%', left: '-231.28%', maxWidth: 'none', top: '-5.98%', width: '637.04%' }} src={imgImage25} />
        </div>
      </div>

      {/* CTA — Book a Demo (dark button) */}
      <button
        id="product-btn-book-demo"
        className="gsap-btn"
        style={{ position: 'absolute', top: '651px', left: '135px', width: '324px', height: '76px', borderRadius: '30px', background: '#32d851', boxShadow: '0px 4px 3px 0px #32d851', border: 'none', padding: 0, cursor: 'pointer', overflow: 'visible' }}
      >
        <div style={{ position: 'absolute', inset: '2px', background: '#0f0f0d', borderRadius: '28px', boxShadow: '0px 4px 20px 0px #32d851', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '20px', color: '#fff', whiteSpace: 'nowrap' }}>Book a Demo</span>
        </div>
      </button>

      {/* CTA — Request a Quote (green gradient button) */}
      <button
        id="product-btn-request-quote"
        className="gsap-btn"
        style={{ position: 'absolute', top: '651px', left: '1459px', width: '324px', height: '76px', borderRadius: '30px', background: 'linear-gradient(103.92deg, rgb(50,216,81) 2.93%, rgba(47,211,78,0.76) 100.74%)', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)', border: 'none', padding: 0, cursor: 'pointer', overflow: 'visible' }}
      >
        <div style={{ position: 'absolute', inset: '2px', borderRadius: '28px', background: 'linear-gradient(97.03deg, rgb(50,216,81) 1.35%, rgb(42,184,69) 102.75%)', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '20px', color: '#fff', whiteSpace: 'nowrap' }}>Request a Quote</span>
        </div>
      </button>

      {/* Divider */}
      <div style={{ position: 'absolute', top: '937px', left: '245px', width: '1414px', height: '1px', background: '#d9d9d9' }} />

      {/* Trusted by text */}
      <p style={{ position: 'absolute', top: '974px', left: '654px', fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '20px', color: '#b7b7b7', textAlign: 'center', whiteSpace: 'nowrap' }}>
        TRUSTED BY 10.000+ BUSINESSES
      </p>

      {/* WA icon on trust strip */}
      <div style={{ position: 'absolute', top: '1027px', left: '1780px', width: '10px', height: '10px' }}>
        <img alt="" style={{ position: 'absolute', inset: 0, display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse93} />
      </div>

      {/* Partner logos */}
      <div className="product-hero-logo" style={{ position: 'absolute', top: '1069px', left: '448px', width: '203px', height: '54px', overflow: 'hidden' }}>
        <img alt="IndiGo" style={{ position: 'absolute', height: '405.8%', left: '-4.23%', maxWidth: 'none', top: '-157.97%', width: '107.69%' }} src={imgImage9} />
      </div>
      <div className="product-hero-logo" style={{ position: 'absolute', top: '1069px', left: '751px', width: '141px', height: '54px', overflow: 'hidden' }}>
        <img alt="Adani" style={{ position: 'absolute', height: '211.86%', left: '-17.22%', maxWidth: 'none', top: '-56.65%', width: '133.33%' }} src={imgImage10} />
      </div>
      <div className="product-hero-logo" style={{ position: 'absolute', top: '1062px', left: '1016px', width: '185px', height: '57px', overflow: 'hidden' }}>
        <img alt="Vivo" style={{ position: 'absolute', height: '182.39%', left: 0, maxWidth: 'none', top: '-40.26%', width: '99.87%' }} src={imgImage11} />
      </div>
      <div className="product-hero-logo" style={{ position: 'absolute', top: '1062px', left: '1339px', width: '130px', height: '66px', overflow: 'hidden' }}>
        <img alt="Stake" style={{ position: 'absolute', height: '195.12%', left: 0, maxWidth: 'none', top: '-48.17%', width: '100%' }} src={imgImage12} />
      </div>
      <div className="product-hero-logo" style={{ position: 'absolute', top: '1048px', left: '1707px', width: '74px', height: '75px', overflow: 'hidden' }}>
        <img alt="" style={{ position: 'absolute', height: '133.15%', left: '-154.24%', maxWidth: 'none', top: '-17.06%', width: '271.19%' }} src={imgImage7logo} />
      </div>
    </>
  );
}
