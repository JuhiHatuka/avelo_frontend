import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import SubPageAnimations from '@/components/SubPageAnimations';

// Assets — Figma node 378:933
const imgGlobe      = "https://www.figma.com/api/mcp/asset/f4f1e34e-b73c-4721-b5c7-a505135e8a59";
const imgEllipse90  = "https://www.figma.com/api/mcp/asset/ae981ed6-0cda-4c39-999c-ca5e8c6f7fa2";
const imgEllipse93  = "https://www.figma.com/api/mcp/asset/fa0c6dec-c5f2-4bd1-bda7-c42a81205d4a";
const imgImage9     = "https://www.figma.com/api/mcp/asset/e9161673-d6f5-4948-a856-21d3429c30be"; // IndiGo
const imgImage10    = "https://www.figma.com/api/mcp/asset/1d3740c0-da34-461e-861e-517cd99201f8"; // Adani
const imgImage11    = "https://www.figma.com/api/mcp/asset/6889c549-9434-44ff-86f6-e62631d6cee9"; // Vivo
const imgImage13    = "https://www.figma.com/api/mcp/asset/8051b60e-7551-4e3d-86b0-40cc09d1e6c5"; // Stake
const imgImage7     = "https://www.figma.com/api/mcp/asset/ce279856-9696-4036-9ed9-029a91adf61e"; // WA icon
const imgImage23    = "https://www.figma.com/api/mcp/asset/cda90d89-c5be-42d2-8e13-4805a94cad4f"; // arrow icon
const imgImage24    = "https://www.figma.com/api/mcp/asset/2cee9c9f-19a9-4cc6-925b-80c40e1dd0d2"; // ROI icon
const imgImage25    = "https://www.figma.com/api/mcp/asset/3f43b393-38fb-45b2-9ca5-ae9ccda92cda"; // Cost icon
const imgLine13     = "https://www.figma.com/api/mcp/asset/e3e8417b-2668-4359-ac79-4eed20097134"; // ROI sparkline
const imgLine14     = "https://www.figma.com/api/mcp/asset/f9d28371-1c72-494f-a78b-a91698fb0793"; // sparkline
const imgEllipse3156 = "https://www.figma.com/api/mcp/asset/7d21cba3-b111-4c1e-a0d7-1e0cb6903ba8";
const imgEllipse3155 = "https://www.figma.com/api/mcp/asset/482f9938-bc2f-4b05-a164-4c6042dbeff8";
const imgImage78    = "https://www.figma.com/api/mcp/asset/23f6b03c-835c-4cad-96ee-0cafa576bc10"; // feature screenshot

const F = 'Inter, sans-serif';

function GreenDotV({ left, top, className }: { left: number; top: number; className?: string }) {
  return (
    <div className={className} style={{ position: 'absolute', top, left, width: 10, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ transform: 'rotate(180deg)', flexShrink: 0 }}>
        <div style={{ position: 'relative', width: 10, height: 200 }}>
          <div style={{ position: 'absolute', top: '-153%', right: '-3100%', bottom: '-157%', left: '-3100%' }}>
            <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse3156} />
          </div>
        </div>
      </div>
    </div>
  );
}

function GreenDotH({ left, top, className }: { left: number; top: number; className?: string }) {
  return (
    <div className={className} style={{ position: 'absolute', top, left, width: 200, height: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ transform: 'rotate(90deg)', flexShrink: 0 }}>
        <div style={{ position: 'relative', width: 10, height: 200 }}>
          <div style={{ position: 'absolute', top: '-153%', right: '-3100%', bottom: '-157%', left: '-3100%' }}>
            <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse3155} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TeamInboxPage() {
  return (
    <div style={{ width: '1920px', height: '3537px', position: 'relative', backgroundColor: '#ffffff', overflow: 'hidden' }}>
      <Navbar />

      {/* Left green accent */}
      <div style={{ position: 'absolute', top: '468px', left: 0, width: 10, height: 200 }}>
        <div style={{ position: 'absolute', top: '-153%', right: '-3100%', bottom: '-157%', left: '-3100%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse90} />
        </div>
      </div>

      {/* Title */}
      <div id="sp-hero-title" style={{ position: 'absolute', top: '193px', left: '120px', width: '877px', fontFamily: F, fontWeight: 700, lineHeight: '120px' }}>
        <p style={{ fontSize: '100px', color: '#0f0f0d', margin: 0 }}>Shared </p>
        <p style={{ fontSize: '100px', color: '#32d851', margin: 0 }}>Team Inbox</p>
      </div>

      {/* Subtitle */}
      <p id="sp-subtitle" style={{ position: 'absolute', top: '397px', left: '120px', width: '408px', fontFamily: F, fontWeight: 600, fontSize: '25px', lineHeight: '120px', color: 'rgba(15,15,13,0.8)', margin: 0 }}>
        Collaborate Seamlessly
      </p>

      {/* Right body */}
      <p id="sp-right-body" style={{ position: 'absolute', top: '212px', left: '1050px', width: '750px', fontFamily: F, fontWeight: 400, fontSize: '25px', lineHeight: 'normal', color: 'rgba(15,15,13,0.7)', textAlign: 'right', margin: 0 }}>
        Scale your business with the secure and Official WhatsApp Business API. Automate your sales and support workflows, launch high-converting marketing campaigns, and handle unlimited messaging volume with enterprise-grade reliability. As an Official Meta Business Partner, Avelo provides direct access to the WhatsApp Cloud API infrastructure with full assistance for your Verified Green Tick application to build instant trust with every customer interaction.
      </p>

      {/* Globe */}
      <div id="sp-globe" style={{ position: 'absolute', top: '502px', left: '761px', width: '398px', height: '389px' }}>
        <div style={{ position: 'absolute', top: '-30.1%', right: '-49.25%', bottom: '-31.97%', left: '-56.78%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgGlobe} />
        </div>
      </div>

      {/* ROI card */}
      <div className="gsap-sp-card" style={{ position: 'absolute', top: '668px', left: '598px', width: '235px', height: '70px', background: '#fff', border: '1px solid #ccc', borderRadius: '12px', boxShadow: '0 4px 4px rgba(0,0,0,.25)' }}>
        <div style={{ position: 'absolute', top: '10px', left: '13px', width: '23px', height: '16px', overflow: 'hidden' }}>
          <img alt="" style={{ position: 'absolute', height: '222.22%', left: '-29.89%', maxWidth: 'none', top: '-59.26%', width: '154.84%' }} src={imgImage23} />
        </div>
        <span style={{ position: 'absolute', top: '10px', left: '41px', fontFamily: F, fontWeight: 600, fontSize: '12px', color: '#000' }}>ROI</span>
        <div style={{ position: 'absolute', top: '29px', left: '20px', width: '39px', height: '14px', background: '#dcfce7', borderRadius: '2px' }}>
          <span style={{ position: 'absolute', top: '3px', left: '4px', fontFamily: F, fontWeight: 600, fontSize: '8px', color: '#005529' }}>$ 1.24</span>
        </div>
      </div>
      <div style={{ position: 'absolute', top: '688px', left: '644px', width: '125px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ transform: 'rotate(-16.01deg)', flexShrink: 0, position: 'relative', width: '127px', height: '10px' }}>
          <div style={{ position: 'absolute', top: '-10.23%', right: '-0.79%', bottom: '-10.23%', left: '-0.79%' }}>
            <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgLine13} />
          </div>
        </div>
      </div>

      {/* Cost card */}
      <div className="gsap-sp-card" style={{ position: 'absolute', top: '777px', left: '1098px', width: '235px', height: '70px', background: '#fff', border: '1px solid #ccc', borderRadius: '12px', boxShadow: '0 4px 4px rgba(0,0,0,.25)' }}>
        <div style={{ position: 'absolute', top: '12px', left: '16px', width: '23px', height: '16px', overflow: 'hidden' }}>
          <img alt="" style={{ position: 'absolute', height: '222.22%', left: '-29.89%', maxWidth: 'none', top: '-59.26%', width: '154.84%' }} src={imgImage23} />
        </div>
        <span style={{ position: 'absolute', top: '12px', left: '44px', fontFamily: F, fontWeight: 600, fontSize: '12px', color: '#000' }}>Cost</span>
        <div style={{ position: 'absolute', top: '29px', left: '20px', width: '39px', height: '14px', background: '#dcfce7', borderRadius: '2px' }}>
          <span style={{ position: 'absolute', top: '3px', left: '4px', fontFamily: F, fontWeight: 600, fontSize: '8px', color: '#005529' }}>$ 8.42</span>
        </div>
      </div>
      <div style={{ position: 'absolute', top: '795px', left: '1169px', width: '95px', height: '41px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ transform: 'rotate(-14.38deg)', flexShrink: 0, position: 'relative', width: '93px', height: '18px' }}>
          <div style={{ position: 'absolute', top: '-4.13%', right: '-0.8%', bottom: '-4.12%', left: '-0.8%' }}>
            <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgLine14} />
          </div>
        </div>
      </div>

      {/* Leads card */}
      <div className="gsap-sp-card" style={{ position: 'absolute', top: '509px', left: '1028px', width: '235px', height: '70px', background: '#fff', border: '1px solid #ccc', borderRadius: '12px', boxShadow: '0 4px 4px rgba(0,0,0,.25)' }}>
        <div style={{ position: 'absolute', top: '10px', left: '21px', width: '23px', height: '16px', overflow: 'hidden' }}>
          <img alt="" style={{ position: 'absolute', height: '222.22%', left: '-29.89%', maxWidth: 'none', top: '-59.26%', width: '154.84%' }} src={imgImage23} />
        </div>
        <span style={{ position: 'absolute', top: '10px', left: '50px', fontFamily: F, fontWeight: 600, fontSize: '12px', color: '#000' }}>Leads</span>
        <div style={{ position: 'absolute', top: '29px', left: '20px', width: '39px', height: '14px', background: '#dcfce7', borderRadius: '2px' }}>
          <span style={{ position: 'absolute', top: '3px', left: '4px', fontFamily: F, fontWeight: 600, fontSize: '8px', color: '#005529' }}>$ 8.42</span>
        </div>
      </div>
      <div style={{ position: 'absolute', top: '525px', left: '1095px', width: '95px', height: '41px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ transform: 'rotate(-14.38deg)', flexShrink: 0, position: 'relative', width: '93px', height: '18px' }}>
          <div style={{ position: 'absolute', top: '-4.13%', right: '-0.8%', bottom: '-4.12%', left: '-0.8%' }}>
            <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgLine14} />
          </div>
        </div>
      </div>

      {/* Icon boxes */}
      <div className="gsap-sp-icon" style={{ position: 'absolute', top: '800px', left: '784px', width: '68px', height: '66px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 4px rgba(0,0,0,.25)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'relative', width: '46px', height: '45px', overflow: 'hidden' }}>
          <img alt="" style={{ position: 'absolute', left: '-18.66%', maxWidth: 'none', width: '138.06%', height: '138.06%', top: '-19.4%' }} src={imgImage24} />
        </div>
      </div>
      <div className="gsap-sp-icon" style={{ position: 'absolute', top: '570px', left: '751px', width: '68px', height: '66px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 4px rgba(0,0,0,.25)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'relative', width: '55px', height: '55px', overflow: 'hidden' }}>
          <img alt="" style={{ position: 'absolute', height: '100%', left: '-99.41%', maxWidth: 'none', top: '0', width: '199.53%' }} src={imgImage7} />
        </div>
      </div>
      <div className="gsap-sp-icon" style={{ position: 'absolute', top: '629px', left: '1129px', width: '68px', height: '66px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 4px rgba(0,0,0,.25)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'relative', width: '46px', height: '44px', overflow: 'hidden' }}>
          <img alt="" style={{ position: 'absolute', height: '218.8%', left: '-231.28%', maxWidth: 'none', top: '-5.98%', width: '637.04%' }} src={imgImage25} />
        </div>
      </div>

      {/* CTA: Book a Demo */}
      <button id="sp-btn-demo" className="gsap-sp-btn" style={{ position: 'absolute', top: '651px', left: '135px', width: '324px', height: '76px', borderRadius: '30px', background: '#32d851', boxShadow: '0 4px 3px #32d851', border: 'none', padding: 0, cursor: 'pointer', overflow: 'visible' }}>
        <div style={{ position: 'absolute', inset: '2px', background: '#0f0f0d', borderRadius: '28px', boxShadow: '0 4px 20px #32d851', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: '20px', color: '#fff' }}>Book a Demo</span>
        </div>
      </button>

      {/* CTA: Request a Quote */}
      <button className="gsap-sp-btn" style={{ position: 'absolute', top: '651px', left: '1459px', width: '324px', height: '76px', borderRadius: '30px', background: 'linear-gradient(103.92deg,rgb(50,216,81) 2.93%,rgba(47,211,78,.76) 100.74%)', boxShadow: '0 4px 4px rgba(0,0,0,.25)', border: 'none', padding: 0, cursor: 'pointer', overflow: 'visible' }}>
        <div style={{ position: 'absolute', inset: '2px', borderRadius: '28px', background: 'linear-gradient(97.03deg,rgb(50,216,81) 1.35%,rgb(42,184,69) 102.75%)', boxShadow: '0 4px 4px rgba(0,0,0,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: '20px', color: '#fff' }}>Request a Quote</span>
        </div>
      </button>

      {/* Divider */}
      <div style={{ position: 'absolute', top: '937px', left: '245px', width: '1414px', height: '1px', background: '#d9d9d9' }} />

      {/* Trusted by */}
      <p style={{ position: 'absolute', top: '974px', left: '654px', width: '750px', fontFamily: F, fontWeight: 500, fontSize: '25px', color: '#b7b7b7', textAlign: 'center', margin: 0 }}>
        TRUSTED BY 10.000+ BUSINESSES
      </p>

      {/* Green dot */}
      <div style={{ position: 'absolute', top: '1027px', left: '1780px', width: '10px', height: '10px' }}>
        <img alt="" style={{ position: 'absolute', inset: 0, display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse93} />
      </div>

      {/* Partner logos */}
      <div className="gsap-sp-logo" style={{ position: 'absolute', top: '1069px', left: '448px', width: '203px', height: '54px', overflow: 'hidden' }}>
        <img alt="IndiGo" style={{ position: 'absolute', height: '405.8%', left: '-4.23%', maxWidth: 'none', top: '-157.97%', width: '107.69%' }} src={imgImage9} />
      </div>
      <div className="gsap-sp-logo" style={{ position: 'absolute', top: '1069px', left: '751px', width: '141px', height: '54px', overflow: 'hidden' }}>
        <img alt="Adani" style={{ position: 'absolute', height: '211.86%', left: '-17.22%', maxWidth: 'none', top: '-56.65%', width: '133.33%' }} src={imgImage10} />
      </div>
      <div className="gsap-sp-logo" style={{ position: 'absolute', top: '1062px', left: '1016px', width: '185px', height: '57px', overflow: 'hidden' }}>
        <img alt="Vivo" style={{ position: 'absolute', height: '182.39%', left: 0, maxWidth: 'none', top: '-40.26%', width: '99.87%' }} src={imgImage11} />
      </div>
      <div className="gsap-sp-logo" style={{ position: 'absolute', top: '1062px', left: '1339px', width: '130px', height: '66px', overflow: 'hidden' }}>
        <img alt="Stake" style={{ position: 'absolute', height: '195.12%', left: 0, maxWidth: 'none', top: '-48.17%', width: '100%' }} src={imgImage13} />
      </div>
      <div className="gsap-sp-logo" style={{ position: 'absolute', top: '1048px', left: '1707px', width: '74px', height: '75px', overflow: 'hidden' }}>
        <img alt="" style={{ position: 'absolute', height: '133.15%', left: '-154.24%', maxWidth: 'none', top: '-17.06%', width: '271.19%' }} src={imgImage7} />
      </div>

      {/* ─── Main content section ─────────────────────────────────── */}
      <div style={{ position: 'absolute', top: '1380px', left: '120px', width: '1680px', display: 'flex', alignItems: 'center', gap: '80px' }}>
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div style={{ position: 'absolute', bottom: '-40px', left: '50%', transform: 'translateX(-50%)', width: '520px', height: '80px', background: 'radial-gradient(ellipse at center, rgba(50,216,81,0.5) 0%, transparent 70%)', filter: 'blur(25px)', zIndex: 0, pointerEvents: 'none' }} />
          <div id="sp-feature-img" style={{ position: 'relative', width: '649px', height: '361px', borderRadius: '60px', overflow: 'hidden', zIndex: 1 }}>
            <img alt="" style={{ position: 'absolute', height: '100%', left: '-1.9%', maxWidth: 'none', top: 0, width: '103.61%', pointerEvents: 'none' }} src={imgImage78} />
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div id="sp-heading" style={{ fontFamily: F, fontWeight: 700, fontSize: '80px', lineHeight: '1.32', letterSpacing: '-1.6px', marginBottom: '40px' }}>
            <p style={{ margin: 0 }}>
              <span style={{ color: '#000' }}>Zero Inbox Confusion with </span>
              <span style={{ color: '#32d851' }}>Real-Time Collaboration</span>
            </p>
          </div>
          <div id="sp-body" style={{ fontFamily: F, fontWeight: 400, fontSize: '25px', color: '#000', letterSpacing: '-0.5px' }}>
            <p style={{ margin: 0, lineHeight: '1.32' }}>
              <span style={{ fontWeight: 600 }}>Eliminate duplicate responses</span>
              {' '}and ensure your team is always perfectly synced.{' '}
              <span style={{ fontWeight: 600 }}>Prevent multiple agents</span>
              {' '}from replying to the same customer simultaneously with our{' '}
              <span style={{ fontWeight: 600 }}>smart collision detection, and instantly see who is typing in real-time</span>
              {' '}to streamline your support workflows.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ position: 'absolute', top: '2690px', left: '120px', width: '1680px', height: '847px' }}>
        <FooterSection />
      </div>

      <SubPageAnimations />
    </div>
  );
}
