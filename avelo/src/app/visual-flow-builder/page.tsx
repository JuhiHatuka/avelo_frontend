import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import SubPageAnimations from '@/components/SubPageAnimations';

// Assets — Figma node 382:98
const imgGlobe      = "https://www.figma.com/api/mcp/asset/9b694a5b-5007-4dc2-811e-5331f9fdc2a7";
const imgEllipse90  = "https://www.figma.com/api/mcp/asset/db1a8fee-c9c6-48ec-8829-46bfa7414ec4";
const imgEllipse93  = "https://www.figma.com/api/mcp/asset/34dbb1fd-88cd-4c8e-9174-d718878dcdba";
const imgImage9     = "https://www.figma.com/api/mcp/asset/9977b807-f584-41af-abfe-f7ed158efc2c"; // IndiGo
const imgImage10    = "https://www.figma.com/api/mcp/asset/9996fb11-e188-4e42-b1de-74fe9a642ce1"; // Adani
const imgImage11    = "https://www.figma.com/api/mcp/asset/23bb9c60-5998-4077-9f43-c83c1629226e"; // Vivo
const imgImage13    = "https://www.figma.com/api/mcp/asset/3e2e3082-bbcc-4d6c-b21f-3a59c992b8e3"; // Stake
const imgImage7     = "https://www.figma.com/api/mcp/asset/c7e9efd7-29b3-4d18-9e0a-d0319c36dc1e"; // WA icon
const imgImage23    = "https://www.figma.com/api/mcp/asset/38245f9a-f856-4373-a798-816f3edca249"; // arrow icon
const imgImage24    = "https://www.figma.com/api/mcp/asset/b0bcc199-955f-4d58-9d09-833e60c57461"; // ROI icon
const imgImage25    = "https://www.figma.com/api/mcp/asset/04c59c72-9d8e-4627-856e-bcb57361d81c"; // Cost icon
const imgLine13     = "https://www.figma.com/api/mcp/asset/b577c3a6-b6ef-4bd2-aa45-d76647020168";
const imgLine14     = "https://www.figma.com/api/mcp/asset/26afe100-3ad3-44e2-ab45-9bfc0f43a630";
const imgEllipse3156 = "https://www.figma.com/api/mcp/asset/9ff52a60-0c58-46d9-a542-7e10ac10b9ed";
const imgEllipse3155 = "https://www.figma.com/api/mcp/asset/37793541-392d-472f-9745-83bd94198f0f";
const imgImage78    = "https://www.figma.com/api/mcp/asset/f0314b5c-3a6b-4973-af6e-47d7297983e6"; // feature screenshot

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

export default function VisualFlowBuilderPage() {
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
        <p style={{ fontSize: '100px', color: '#0f0f0d', margin: 0 }}>
          <span style={{ color: '#0f0f0d' }}>Visual </span>
          <span style={{ color: '#32d851' }}>Flow Builder</span>
        </p>
      </div>

      {/* Subtitle */}
      <p id="sp-subtitle" style={{ position: 'absolute', top: '397px', left: '120px', width: '408px', fontFamily: F, fontWeight: 600, fontSize: '25px', lineHeight: '120px', color: 'rgba(15,15,13,0.8)', margin: 0 }}>
        Automate Without Code
      </p>

      {/* Right body */}
      <p id="sp-right-body" style={{ position: 'absolute', top: '212px', left: '1050px', width: '750px', fontFamily: F, fontWeight: 400, fontSize: '25px', lineHeight: 'normal', color: 'rgba(15,15,13,0.7)', textAlign: 'right', margin: 0 }}>
        Build robust, intelligent chatbots and multi-step automation flows using the ultimate visual drag-and-drop whatsapp automation tool. Create complex customer journeys, handle logic branching effortlessly, and deploy powerful conversational experiences in minutes—absolutely no coding skills required.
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
          <img alt="" style={{ position: 'absolute', height: '100%', left: '-99.41%', maxWidth: 'none', top: 0, width: '199.53%' }} src={imgImage7} />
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
          <div id="sp-heading" style={{ fontFamily: F, fontWeight: 700, fontSize: '80px', lineHeight: '1.32', letterSpacing: '-1.6px', marginBottom: '40px', whiteSpace: 'pre-wrap' }}>
            <p style={{ margin: 0 }}>
              <span style={{ color: '#000' }}>{'Visual Logic for \n'}</span>
              <span style={{ color: '#32d851' }}>Complex Automation</span>
            </p>
          </div>
          <div id="sp-body" style={{ fontFamily: F, fontWeight: 400, fontSize: '25px', color: '#000', letterSpacing: '-0.5px' }}>
            <p style={{ margin: 0, lineHeight: '1.32' }}>
              See your entire marketing strategy at a glance with our industry-leading whatsapp automation tool.{' '}
              <span style={{ fontWeight: 600 }}>Easily connect logic blocks, set up dynamic conversational flows, and visually map out engaging customer journeys</span>
              {' '}to guide users seamlessly from their first message to final purchase.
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
