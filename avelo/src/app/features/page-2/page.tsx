import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import FeaturePageAnimations from '@/components/FeaturePageAnimations';

// Assets  Figma node 393:324 (pg 20)
const imgGlobe      = "http://localhost:3845/assets/705e945380a2c9667e2aa8a0770fbd37d9363112.svg";
const imgEllipse90  = "http://localhost:3845/assets/c85c7ae0e037aa140d6be88b6af16f211f1d69cd.svg";
const imgEllipse93  = "http://localhost:3845/assets/00c4e76ddb06726c997a29762c95c0ae29e1e903.svg";
const imgImage9     = "http://localhost:3845/assets/70b4c7073d45782aab47f1c9cd5d188c5c66c6cb.png";
const imgImage10    = "http://localhost:3845/assets/5f7ac1062702f751020b5143a70aa898e9144c52.png";
const imgImage11    = "http://localhost:3845/assets/c449339648d2e8cc0d08d89234d2c59eb7ca09f8.png";
const imgImage13    = "http://localhost:3845/assets/7066ed8cb3beb844ddc42e4957016930855d532e.png";
const imgImage7     = "http://localhost:3845/assets/a7b9aa077c071c240dabbe9e44eb368a1996d9fd.png";
const imgImage23    = "http://localhost:3845/assets/24b7820602784860c5f6e98cb76db874d9ae3db7.png";
const imgImage24    = "http://localhost:3845/assets/80fd312ea23e25e5ae45259149e9a14db46a5362.png";
const imgImage25    = "http://localhost:3845/assets/1feac61a1bcca3f3c8154855422664bfa395cb9a.png";
const imgLine13     = "http://localhost:3845/assets/37b5811e177fe7e071ec702a58651121aaffc92e.svg";
const imgLine14     = "http://localhost:3845/assets/2087a8cf279d010406673788916b9885d7a6d77e.svg";
const imgRectangle187 = "http://localhost:3845/assets/e15734813d815af1315bfd61ea1bc6704f81857a.png";
const imgEllipse96  = "http://localhost:3845/assets/c3a17755d1594aa63ba98283fcf64bc6242ff011.svg";
const imgImage80    = "http://localhost:3845/assets/85e66f1a706435b5613befc078ba0516cfacbec9.png";
const imgImage81    = "http://localhost:3845/assets/13735109f6a19d4c75c0ba723571356cf7426b0a.png";
const imgEllipse3156 = "http://localhost:3845/assets/27af83915f181d71eb8cc86c7de4983d6fba3559.svg";
const imgEllipse3155 = "http://localhost:3845/assets/c4f2610d6cbf8783c1012a7bdd61911ae8781ca9.svg";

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

export default function FeaturesPage2() {
  return (
    <div style={{ width: '1920px', height: '5584px', position: 'relative', backgroundColor: '#ffffff', overflow: 'hidden' }}>
      <Navbar />

      {/* Left green accent */}
      <div style={{ position: 'absolute', top: '468px', left: 0, width: '10px', height: '200px' }}>
        <div style={{ position: 'absolute', top: '-153%', right: '-3100%', bottom: '-157%', left: '-3100%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse90} />
        </div>
      </div>

      {/* Title  inline spans (green AI, black WhatsApp, green Chatbot) */}
      <div id="sp-hero-title" style={{ position: 'absolute', top: '193px', left: '120px', width: '877px', fontFamily: F, fontWeight: 700, lineHeight: '100px' }}>
        <p style={{ fontSize: '100px', margin: 0 }}>
          <span style={{ color: '#32d851' }}>AI</span>
          <span style={{ color: '#0f0f0d' }}> WhatsApp </span>
          <span style={{ color: '#32d851' }}>Chatbot</span>
        </p>
      </div>

      {/* Subtitle */}
      <p id="sp-subtitle" style={{ position: 'absolute', top: '460px', left: '120px', width: '408px', fontFamily: F, fontWeight: 600, fontSize: '25px', lineHeight: '120px', color: 'rgba(15,15,13,0.8)', margin: 0 }}>
        Reach thousands in one click
      </p>

      {/* Right body */}
      <p id="sp-right-body" style={{ position: 'absolute', top: '212px', left: '1114px', width: '686px', fontFamily: F, fontWeight: 400, fontSize: '25px', lineHeight: 'normal', color: 'rgba(15,15,13,0.7)', textAlign: 'right', margin: 0 }}>
        Revolutionize your customer support with an intelligent AI WhatsApp Chatbot that never sleeps. Train your custom AI agent directly on your website and business documents to answer queries, capture high-quality leads, and instantly book appointments 24/7 without human intervention.
      </p>

      {/* Globe */}
      <div id="sp-globe" style={{ position: 'absolute', top: '502px', left: '761px', width: '398px', height: '389px', overflow: 'hidden' }}>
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

      {/* CTAs */}
      <button id="sp-btn-demo" className="gsap-sp-btn" style={{ position: 'absolute', top: '651px', left: '135px', width: '324px', height: '76px', borderRadius: '30px', background: '#32d851', boxShadow: '0 4px 3px #32d851', border: 'none', padding: 0, cursor: 'pointer', overflow: 'visible' }}>
        <div style={{ position: 'absolute', inset: '2px', background: '#0f0f0d', borderRadius: '28px', boxShadow: '0 4px 20px #32d851', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: '20px', color: '#fff' }}>Book a Demo</span>
        </div>
      </button>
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

      {/*  Stat cards  */}

      {/* Card 1  dark image */}
      <div className="gsap-stat-card" style={{ position: 'absolute', top: '1368px', left: '121px', width: '450px', height: '484px', borderRadius: '35px', overflow: 'hidden' }}>
        <img alt="" style={{ position: 'absolute', inset: 0, maxWidth: 'none', objectFit: 'cover', pointerEvents: 'none', borderRadius: '35px', width: '100%', height: '100%' }} src={imgRectangle187} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: '55px', lineHeight: '1.32', color: '#fff', letterSpacing: '-1.1px', textAlign: 'center' }}>80%</span>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: '22px', lineHeight: '1.3', color: 'rgba(255,255,255,0.9)', textAlign: 'center' }}>Automation Rate</span>
        </div>
      </div>

      {/* Card 3  dark green gradient */}
      <div className="gsap-stat-card" style={{ position: 'absolute', top: '1311px', left: '1350px', width: '450px', height: '541px', borderRadius: '35px', background: 'linear-gradient(to bottom, #26714a, rgba(19,99,58,0.9) 62.5%, #0f0f0f)' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: '55px', lineHeight: '1.32', color: '#fbf5dd', letterSpacing: '-1.1px', textAlign: 'center' }}>Yes</span>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: '22px', lineHeight: '1.3', color: '#fbf5dd', textAlign: 'center' }}>24/7 Availability</span>
        </div>
      </div>

      {/* Card 2  cream */}
      <div className="gsap-stat-card" style={{ position: 'absolute', top: '1394px', left: '733px', width: '450px', height: '468px', borderRadius: '35px', background: '#f6f2e9', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: '13px', top: '175px', width: '333px', height: '388px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ flexShrink: 0, transform: 'rotate(39.36deg) scaleY(0.99) skewX(5.89deg)' }}>
            <div style={{ position: 'relative', width: '215px', height: '302px' }}>
              <img alt="" style={{ display: 'block', position: 'absolute', inset: 0, maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse96} />
            </div>
          </div>
        </div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: '55px', lineHeight: '1.32', color: '#000', letterSpacing: '-1.1px', textAlign: 'center' }}>5 mins</span>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: '22px', lineHeight: '1.3', color: '#000', textAlign: 'center' }}>Setup Time</span>
        </div>
      </div>

      {/* ── SECTION 1: No-Code Chatbot Builder ── */}
      <div style={{ position: 'absolute', top: '2050px', left: '120px', width: '1680px', display: 'flex', alignItems: 'center', gap: '80px' }}>
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div style={{ position: 'absolute', bottom: '-40px', left: '50%', transform: 'translateX(-50%)', width: '344px', height: '80px', background: 'radial-gradient(ellipse at center, rgba(50,216,81,0.5) 0%, transparent 70%)', filter: 'blur(25px)', zIndex: 0, pointerEvents: 'none' }} />
          <div id="sp-feature-img" style={{ position: 'relative', width: '430px', height: '372px', borderRadius: '60px', overflow: 'hidden', zIndex: 1 }}>
            <img alt="" style={{ position: 'absolute', height: '100%', left: '-1.1%', maxWidth: 'none', top: 0, width: '101.1%', pointerEvents: 'none' }} src={imgImage80} />
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div id="sp-heading" style={{ fontFamily: F, fontWeight: 700, fontSize: '80px', lineHeight: '1.32', letterSpacing: '-1.6px', marginBottom: '40px' }}>
            <p style={{ margin: 0 }}>
              <span style={{ color: '#000' }}>No-Code WhatsApp </span>
              <span style={{ color: '#32d851' }}>Chatbot Builder</span>
            </p>
          </div>
          <div id="sp-body" style={{ fontFamily: F, fontWeight: 400, fontSize: '25px', color: '#000', letterSpacing: '-0.5px' }}>
            <p style={{ margin: 0, lineHeight: '1.32' }}>
              Create sophisticated conversational experiences effortlessly with our powerful{' '}
              <span style={{ fontWeight: 600 }}>No-Code WhatsApp Chatbot Builder.</span>
              {' '}Train your intelligent agent in seconds by simply uploading a PDF, pasting a website URL, or adding plain text. The{' '}
              <span style={{ fontWeight: 600 }}>AI will instantly learn your business logic and start answering questions with flawless accuracy.</span>
            </p>
          </div>
        </div>
      </div>

      {/* ── SECTION 2: Seamless Human Handoff ── */}
      <div style={{ position: 'absolute', top: '3500px', left: '120px', width: '1680px', display: 'flex', alignItems: 'center', gap: '80px' }}>
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div style={{ position: 'absolute', bottom: '-40px', left: '50%', transform: 'translateX(-50%)', width: '340px', height: '80px', background: 'radial-gradient(ellipse at center, rgba(50,216,81,0.5) 0%, transparent 70%)', filter: 'blur(25px)', zIndex: 0, pointerEvents: 'none' }} />
          <div id="sp-feature-img-2" style={{ position: 'relative', width: '425px', height: '367px', borderRadius: '40px', overflow: 'hidden', zIndex: 1 }}>
            <img alt="" style={{ position: 'absolute', height: '100%', left: '-1.12%', maxWidth: 'none', top: 0, width: '101.12%', pointerEvents: 'none' }} src={imgImage81} />
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div id="sp-heading-2" style={{ fontFamily: F, fontWeight: 700, fontSize: '80px', lineHeight: '1.32', letterSpacing: '-1.6px', marginBottom: '40px' }}>
            <p style={{ margin: 0 }}>
              <span style={{ color: '#000' }}>Seamless </span>
              <span style={{ color: '#32d851' }}>Human Handoff</span>
            </p>
          </div>
          <div id="sp-body-2" style={{ fontFamily: F, fontWeight: 400, fontSize: '25px', color: '#000', letterSpacing: '-0.5px' }}>
            <p style={{ margin: 0, lineHeight: '1.32' }}>
              Maintain the perfect{' '}
              <span style={{ fontWeight: 600 }}>balance between automation and human empathy.</span>
              {' '}Our smart routing system automatically detects frustrated customers or complex inquiries, seamlessly pausing the AI and escalating the conversation to a{' '}
              <span style={{ fontWeight: 600 }}>live support agent</span>
              {' '}with full context history.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ position: 'absolute', top: '4737px', left: '120px', width: '1680px', height: '847px' }}>
        <FooterSection />
      </div>

      <FeaturePageAnimations />
    </div>
  );
}




