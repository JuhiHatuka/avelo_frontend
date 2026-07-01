import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import FeaturePageAnimations from '@/components/FeaturePageAnimations';

// ── Assets: all from localhost Figma MCP server (fresh from get_design_context 393:100) ──
const imgGlobe        = "http://localhost:3845/assets/705e945380a2c9667e2aa8a0770fbd37d9363112.svg";
const imgEllipse90    = "http://localhost:3845/assets/c85c7ae0e037aa140d6be88b6af16f211f1d69cd.svg";
const imgEllipse93    = "http://localhost:3845/assets/00c4e76ddb06726c997a29762c95c0ae29e1e903.svg";
const imgImage9       = "http://localhost:3845/assets/70b4c7073d45782aab47f1c9cd5d188c5c66c6cb.png";   // IndiGo
const imgImage10      = "http://localhost:3845/assets/5f7ac1062702f751020b5143a70aa898e9144c52.png";   // Adani
const imgImage11      = "http://localhost:3845/assets/c449339648d2e8cc0d08d89234d2c59eb7ca09f8.png";   // Vivo
const imgImage13      = "http://localhost:3845/assets/7066ed8cb3beb844ddc42e4957016930855d532e.png";   // Stake
const imgImage7       = "http://localhost:3845/assets/a7b9aa077c071c240dabbe9e44eb368a1996d9fd.png";   // WA icon
const imgImage23      = "http://localhost:3845/assets/24b7820602784860c5f6e98cb76db874d9ae3db7.png";   // trend icon
const imgImage24      = "http://localhost:3845/assets/80fd312ea23e25e5ae45259149e9a14db46a5362.png";   // icon box
const imgImage25      = "http://localhost:3845/assets/1feac61a1bcca3f3c8154855422664bfa395cb9a.png";   // icon box
const imgLine13       = "http://localhost:3845/assets/37b5811e177fe7e071ec702a58651121aaffc92e.svg";
const imgLine14       = "http://localhost:3845/assets/2087a8cf279d010406673788916b9885d7a6d77e.svg";
const imgRectangle187 = "http://localhost:3845/assets/e15734813d815af1315bfd61ea1bc6704f81857a.png";   // dark card bg
const imgEllipse96    = "http://localhost:3845/assets/c3a17755d1594aa63ba98283fcf64bc6242ff011.svg";   // cream oval
const imgImage80      = "http://localhost:3845/assets/85e66f1a706435b5613befc078ba0516cfacbec9.png";   // rich media ss
const imgImage81      = "http://localhost:3845/assets/d0d1f4b1c56da898b9d1daf763aba3fd16937b06.png";   // scheduling ss
const imgEllipse3156  = "http://localhost:3845/assets/27af83915f181d71eb8cc86c7de4983d6fba3559.svg";
const imgEllipse3155  = "http://localhost:3845/assets/c4f2610d6cbf8783c1012a7bdd61911ae8781ca9.svg";
const imgLine1        = "http://localhost:3845/assets/ec71f50af57269d76a6b3351990a5426a9a8f42f.svg";

const F = 'Inter, sans-serif';

/** Vertical green ellipse dot — Figma uses rotate-180 + the ellipse SVG overflow trick */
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

/** Horizontal green ellipse dot — Figma uses rotate-90 */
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

export default function FeaturesPage1() {
  return (
    <div style={{ width: '1920px', height: '5584px', position: 'relative', backgroundColor: '#ffffff', overflow: 'hidden' }}>
      <Navbar />

      {/* ── Left green ellipse accent — Figma node 393:135 ─────────────── */}
      <div style={{ position: 'absolute', top: '468px', left: 0, width: '10px', height: '200px' }}>
        <div style={{ position: 'absolute', top: '-153%', right: '-3100%', bottom: '-157%', left: '-3100%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse90} />
        </div>
      </div>

      {/* ── Globe — Figma node 393:101: left=calc(33.33%+121px)=761px, top=502 ── */}
      <div id="sp-globe" style={{ position: 'absolute', top: '502px', left: '761px', width: '398px', height: '388.713px', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-30.1%', right: '-49.25%', bottom: '-31.97%', left: '-56.78%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgGlobe} />
        </div>
      </div>

      {/* ── Hero Title — Figma node 393:121: top=193, left=120, w=877 ── */}
      {/*
        Figma: two spans on same <p> with leading-[100px].
        "WhatsApp " is #0f0f0d, "Broadcasting and Bulk Messaging " is #32d851.
        Together they wrap to ~3 lines at 100px. No translateY needed.
      */}
      <div id="sp-hero-title" style={{ position: 'absolute', top: '193px', left: '120px', width: '877px', fontFamily: F, fontWeight: 700, fontSize: '100px', lineHeight: '100px', color: '#0f0f0d', margin: 0 }}>
        <span style={{ color: '#0f0f0d' }}>WhatsApp </span>
        <span style={{ color: '#32d851' }}>Broadcasting and Bulk Messaging </span>
      </div>

      {/* ── Subtitle — Figma node 393:122: top=460, left=120, h=69, w=408 ── */}
      <p id="sp-subtitle" style={{ position: 'absolute', top: '460px', left: '120px', width: '408px', height: '69px', fontFamily: F, fontWeight: 600, fontSize: '25px', lineHeight: '120px', color: 'rgba(15,15,13,0.8)', margin: 0 }}>
        Reach thousands in one click
      </p>

      {/* ── Right body text — Figma node 393:133: left=calc(50%+840px)=-translateX-full → net=1170, top=212, w=750 ── */}
      <p id="sp-right-body" style={{ position: 'absolute', top: '212px', left: '1170px', width: '750px', fontFamily: F, fontWeight: 400, fontSize: '25px', lineHeight: 'normal', color: 'rgba(15,15,13,0.7)', textAlign: 'right', margin: 0 }}>
        Transform your marketing strategy with powerful WhatsApp broadcasting and bulk messaging tools. Send highly personalized campaigns and mass notifications to unlimited users instantly. Achieve industry-leading open rates of up to 98%, drive massive engagement, and supercharge your sales pipeline with targeted, interactive messages that your customers actually want to read.
      </p>

      {/* ── Floating metric badge containers ── */}

      {/* ROI card bg — Figma node 393:157: left=calc(25%+118px)=598, top=668, w=235, h=70 */}
      <div className="gsap-sp-card" style={{ position: 'absolute', top: '668px', left: '598px', width: '235px', height: '70px', background: '#fff', border: '1px solid #ccc', borderRadius: '12px', boxShadow: '0 4px 4px rgba(0,0,0,.25)' }}>
        {/* image 23 icon — node 393:164: left=calc(25%+131px)=611, top=676, w=23, h=16 */}
        <div style={{ position: 'absolute', top: '8px', left: '13px', width: '23px', height: '16px', overflow: 'hidden', pointerEvents: 'none' }}>
          <img alt="" style={{ position: 'absolute', height: '222.22%', left: '-29.89%', maxWidth: 'none', top: '-59.26%', width: '154.84%' }} src={imgImage23} />
        </div>
        {/* "ROI" — node 393:165: left=calc(25%+159px)=639, top=676 */}
        <span style={{ position: 'absolute', top: '8px', left: '41px', fontFamily: F, fontWeight: 600, fontSize: '12px', color: '#000' }}>ROI</span>
        {/* green chip — node 393:168: left=calc(33.33%+140px)=780, top=679 → relative: left=182, top=11 */}
        <div style={{ position: 'absolute', top: '11px', left: '182px', width: '39px', height: '14px', background: '#dcfce7', borderRadius: '2px' }}>
          <span style={{ position: 'absolute', top: '3px', left: '4px', fontFamily: F, fontWeight: 600, fontSize: '8px', color: '#005529' }}>$ 1.24</span>
        </div>
      </div>
      {/* ROI line — node 393:174: left=calc(25%+164px)=644, top=688, w=124.695, h=44.394 */}
      <div style={{ position: 'absolute', top: '688px', left: '644px', width: '124.695px', height: '44.394px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ transform: 'rotate(-16.01deg)', flexShrink: 0, position: 'relative', width: '126.921px', height: '9.773px' }}>
          <div style={{ position: 'absolute', top: '-10.23%', right: '-0.79%', bottom: '-10.23%', left: '-0.79%' }}>
            <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgLine13} />
          </div>
        </div>
      </div>

      {/* Cost card bg — Figma node 393:156: left=calc(58.33%-22px)=1098, top=777, w=235, h=70 */}
      <div className="gsap-sp-card" style={{ position: 'absolute', top: '777px', left: '1098px', width: '235px', height: '70px', background: '#fff', border: '1px solid #ccc', borderRadius: '12px', boxShadow: '0 4px 4px rgba(0,0,0,.25)' }}>
        {/* image 23 — node 393:163: left=calc(58.33%-6px)=1114, top=789 → relative: left=16, top=12 */}
        <div style={{ position: 'absolute', top: '12px', left: '16px', width: '23px', height: '16px', overflow: 'hidden', pointerEvents: 'none' }}>
          <img alt="" style={{ position: 'absolute', height: '222.22%', left: '-29.89%', maxWidth: 'none', top: '-59.26%', width: '154.84%' }} src={imgImage23} />
        </div>
        {/* "Cost" — node 393:166 */}
        <span style={{ position: 'absolute', top: '12px', left: '44px', fontFamily: F, fontWeight: 600, fontSize: '12px', color: '#000' }}>Cost</span>
        {/* green chip — node 393:169: left=calc(66.67%+1px)=1281, top=789 → relative: left=183, top=12 */}
        <div style={{ position: 'absolute', top: '12px', left: '183px', width: '39px', height: '14px', background: '#dcfce7', borderRadius: '2px' }}>
          <span style={{ position: 'absolute', top: '3px', left: '4px', fontFamily: F, fontWeight: 600, fontSize: '8px', color: '#005529' }}>$ 8.42</span>
        </div>
      </div>
      {/* Cost line — node 393:175: left=calc(58.33%+49px)=1169, top=795, w=94.711, h=40.589 */}
      <div style={{ position: 'absolute', top: '795px', left: '1169px', width: '94.711px', height: '40.589px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ transform: 'rotate(-14.38deg)', flexShrink: 0, position: 'relative', width: '93.157px', height: '18.012px' }}>
          <div style={{ position: 'absolute', top: '-4.13%', right: '-0.8%', bottom: '-4.12%', left: '-0.8%' }}>
            <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgLine14} />
          </div>
        </div>
      </div>

      {/* Leads card bg — Figma node 393:158: left=calc(50%+68px)=1028, top=509, w=235, h=70 */}
      <div className="gsap-sp-card" style={{ position: 'absolute', top: '509px', left: '1028px', width: '235px', height: '70px', background: '#fff', border: '1px solid #ccc', borderRadius: '12px', boxShadow: '0 4px 4px rgba(0,0,0,.25)' }}>
        {/* image 23 — node 393:162: left=calc(50%+81px)=1041, top=519 → relative: left=13, top=10 */}
        <div style={{ position: 'absolute', top: '10px', left: '13px', width: '23px', height: '16px', overflow: 'hidden', pointerEvents: 'none' }}>
          <img alt="" style={{ position: 'absolute', height: '222.22%', left: '-29.89%', maxWidth: 'none', top: '-59.26%', width: '154.84%' }} src={imgImage23} />
        </div>
        {/* "Leads" — node 393:167 */}
        <span style={{ position: 'absolute', top: '10px', left: '42px', fontFamily: F, fontWeight: 600, fontSize: '12px', color: '#000' }}>Leads</span>
        {/* green chip — node 393:170: left=calc(58.33%+87px)=1207, top=519 → relative: left=179, top=10 */}
        <div style={{ position: 'absolute', top: '10px', left: '179px', width: '39px', height: '14px', background: '#dcfce7', borderRadius: '2px' }}>
          <span style={{ position: 'absolute', top: '3px', left: '4px', fontFamily: F, fontWeight: 600, fontSize: '8px', color: '#005529' }}>$ 8.42</span>
        </div>
      </div>
      {/* Leads line — node 393:176: left=calc(58.33%-25px)=1095, top=525, w=94.711, h=40.589 */}
      <div style={{ position: 'absolute', top: '525px', left: '1095px', width: '94.711px', height: '40.589px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ transform: 'rotate(-14.38deg)', flexShrink: 0, position: 'relative', width: '93.157px', height: '18.012px' }}>
          <div style={{ position: 'absolute', top: '-4.13%', right: '-0.8%', bottom: '-4.12%', left: '-0.8%' }}>
            <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgLine14} />
          </div>
        </div>
      </div>

      {/* ── White icon boxes ── */}
      {/* Box 1 (image 24 icon) — node 393:153: left=calc(33.33%+144px)=784, top=800, w=68, h=66 */}
      <div className="gsap-sp-icon" style={{ position: 'absolute', top: '800px', left: '784px', width: '68px', height: '66px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 4px rgba(0,0,0,.25)' }}>
        {/* image 24 — node 393:159: left=calc(33.33%+155px)=795, top=810, w=46, h=45 */}
        <div style={{ position: 'absolute', top: '10px', left: '11px', width: '46px', height: '45px', overflow: 'hidden', pointerEvents: 'none' }}>
          <img alt="" style={{ position: 'absolute', left: '-18.66%', maxWidth: 'none', width: '138.06%', height: '138.06%', top: '-19.4%' }} src={imgImage24} />
        </div>
      </div>
      {/* Box 2 (image 7/WA icon) — node 393:154: left=calc(33.33%+111px)=751, top=570, w=68, h=66 */}
      <div className="gsap-sp-icon" style={{ position: 'absolute', top: '570px', left: '751px', width: '68px', height: '66px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 4px rgba(0,0,0,.25)' }}>
        {/* image 67 — node 393:160: left=calc(33.33%+117px)=757, top=575, w=55, h=55 */}
        <div style={{ position: 'absolute', top: '5px', left: '6px', width: '55px', height: '55px', overflow: 'hidden', pointerEvents: 'none' }}>
          <img alt="" style={{ position: 'absolute', height: '100%', left: '-99.41%', maxWidth: 'none', top: '0', width: '199.53%' }} src={imgImage7} />
        </div>
      </div>
      {/* Box 3 (image 25 icon) — node 393:155: left=calc(58.33%+9px)=1129, top=629, w=68, h=66 */}
      <div className="gsap-sp-icon" style={{ position: 'absolute', top: '629px', left: '1129px', width: '68px', height: '66px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 4px rgba(0,0,0,.25)' }}>
        {/* image 25 — node 393:161: left=calc(58.33%+20px)=1140, top=640, w=46, h=44 */}
        <div style={{ position: 'absolute', top: '11px', left: '11px', width: '46px', height: '44px', overflow: 'hidden', pointerEvents: 'none' }}>
          <img alt="" style={{ position: 'absolute', height: '218.8%', left: '-231.28%', maxWidth: 'none', top: '-5.98%', width: '637.04%' }} src={imgImage25} />
        </div>
      </div>

      {/* ── CTAs ── */}
      {/* Book a Demo — Figma node 393:125-128: left=135, top=651, w=324, h=76 */}
      <button id="sp-btn-demo" className="gsap-sp-btn" style={{ position: 'absolute', top: '651px', left: '135px', width: '324px', height: '76px', borderRadius: '30px', background: '#32d851', boxShadow: '0 4px 3px #32d851', border: 'none', padding: 0, cursor: 'pointer', overflow: 'visible' }}>
        <div style={{ position: 'absolute', inset: '2px', background: '#0f0f0d', borderRadius: '28px', boxShadow: '0 4px 20px #32d851', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: '20px', color: '#fff' }}>Book a Demo</span>
        </div>
      </button>

      {/* Request a Quote — Figma node 393:129-132: left=calc(75%+19px)=1459, top=651, w=324, h=76 */}
      <button className="gsap-sp-btn" style={{ position: 'absolute', top: '651px', left: '1459px', width: '324px', height: '76px', borderRadius: '30px', background: 'linear-gradient(103.922deg,rgb(50,216,81) 2.93%,rgba(47,211,78,.76) 100.74%)', boxShadow: '0 4px 4px rgba(0,0,0,.25)', border: 'none', padding: 0, cursor: 'pointer', overflow: 'visible' }}>
        <div style={{ position: 'absolute', inset: '2px', borderRadius: '28px', background: 'linear-gradient(97.028deg,rgb(50,216,81) 1.35%,rgb(42,184,69) 102.75%)', boxShadow: '0 4px 4px rgba(0,0,0,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: '20px', color: '#fff' }}>Request a Quote</span>
        </div>
      </button>

      {/* ── Divider — Figma node 393:147: left=245, top=937, w=1414.043 ── */}
      <div style={{ position: 'absolute', top: '937px', left: '245px', width: '1414.043px', height: '0' }}>
        <div style={{ position: 'absolute', inset: '-2px 0 0 0' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '2px' }} src={imgLine1} />
        </div>
      </div>

      {/* ── Trusted by — Figma node 393:134: left=calc(25%+549px)=1029, top=974, translateX(-50%) → center ~654 ── */}
      <p style={{ position: 'absolute', top: '974px', left: '654px', width: '750px', fontFamily: F, fontWeight: 500, fontSize: '25px', color: '#b7b7b7', textAlign: 'center', margin: 0 }}>
        TRUSTED BY 10.000+ BUSINESSES
      </p>

      {/* ── Green dot — Figma node 393:149: left=calc(91.67%+20px)=1780, top=1027, size=10 ── */}
      <div style={{ position: 'absolute', top: '1027px', left: '1780px', width: '10px', height: '10px' }}>
        <img alt="" style={{ position: 'absolute', inset: 0, display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse93} />
      </div>

      {/* ── Partner logos ── */}
      {/* image 9 IndiGo — Figma node 393:150: left=calc(16.67%+128px)=448, top=1069.23, w=203.076, h=53.893 */}
      <div className="gsap-sp-logo" style={{ position: 'absolute', top: '1069px', left: '448px', width: '203.076px', height: '53.893px', overflow: 'hidden', pointerEvents: 'none' }}>
        <img alt="IndiGo" style={{ position: 'absolute', height: '405.8%', left: '-4.23%', maxWidth: 'none', top: '-157.97%', width: '107.69%' }} src={imgImage9} />
      </div>
      {/* image 10 Adani — Figma node 393:151: left=calc(33.33%+111.21px)=751, top=1069.23, w=140.591, h=53.893 */}
      <div className="gsap-sp-logo" style={{ position: 'absolute', top: '1069px', left: '751px', width: '140.591px', height: '53.893px', overflow: 'hidden', pointerEvents: 'none' }}>
        <img alt="Adani" style={{ position: 'absolute', height: '211.86%', left: '-17.22%', maxWidth: 'none', top: '-56.65%', width: '133.33%' }} src={imgImage10} />
      </div>
      {/* image 11 Vivo — Figma node 393:152: left=calc(50%+56.2px)=1016, top=1062.28, w=185.116, h=57.016 */}
      <div className="gsap-sp-logo" style={{ position: 'absolute', top: '1062px', left: '1016px', width: '185.116px', height: '57.016px', overflow: 'hidden', pointerEvents: 'none' }}>
        <img alt="Vivo" style={{ position: 'absolute', height: '182.39%', left: 0, maxWidth: 'none', top: '-40.26%', width: '99.87%' }} src={imgImage11} />
      </div>
      {/* image 13 Stake — Figma node 393:177: left=calc(66.67%+59px)=1339, top=1062, w=129.451, h=66.344 */}
      <div className="gsap-sp-logo" style={{ position: 'absolute', top: '1062px', left: '1339px', width: '129.451px', height: '66.344px', overflow: 'hidden', pointerEvents: 'none' }}>
        <img alt="Stake" style={{ position: 'absolute', height: '195.12%', left: 0, maxWidth: 'none', top: '-48.17%', width: '100%' }} src={imgImage13} />
      </div>
      {/* image 7 WA icon — Figma node 393:148: left=calc(91.67%-53.39px)=1707, top=1048, w=73.648, h=75 */}
      <div className="gsap-sp-logo" style={{ position: 'absolute', top: '1048px', left: '1707px', width: '73.648px', height: '75px', overflow: 'hidden', pointerEvents: 'none' }}>
        <img alt="" style={{ position: 'absolute', height: '133.15%', left: '-154.24%', maxWidth: 'none', top: '-17.06%', width: '271.19%' }} src={imgImage7} />
      </div>

      {/* ─────────────────────────────────────────────────────────────── */}
      {/* ── STAT CARDS ────────────────────────────────────────────────── */}

      {/* Card 1 — dark image — Figma node 393:178/179: left=121, top=1368, w=450, h=484, rounded=35 */}
      <div className="gsap-stat-card" style={{ position: 'absolute', top: '1368px', left: '121px', width: '450px', height: '484px', borderRadius: '35px', overflow: 'hidden' }}>
        <img alt="" style={{ position: 'absolute', inset: 0, maxWidth: 'none', objectFit: 'cover', pointerEvents: 'none', width: '100%', height: '100%' }} src={imgRectangle187} />
        {/* Center text — Figma node 393:180: -translate-x-1/2 -translate-y-1/2, left=340.66, top=1634.37 → center of card: left=219.66, top=266.37 */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0' }}>
          <p style={{ fontFamily: F, fontWeight: 700, fontSize: '55px', lineHeight: '1.32', color: '#fff', letterSpacing: '-1.1px', textAlign: 'center', margin: 0 }}>99.99%</p>
          <p style={{ fontFamily: F, fontWeight: 700, fontSize: '55px', lineHeight: '1.32', color: '#fff', letterSpacing: '-1.1px', textAlign: 'center', margin: 0 }}>Message Delivery</p>
        </div>
      </div>

      {/* Card 3 — dark green gradient — Figma node 393:181/182: left=calc(66.67%+70px)=1350, top=1311, w=450, h=541, rounded=35 */}
      <div className="gsap-stat-card" style={{ position: 'absolute', top: '1311px', left: '1350px', width: '450px', height: '541px', borderRadius: '35px', background: 'linear-gradient(to bottom, #26714a 0%, rgba(19,99,58,0.9) 62.5%, #0f0f0f 100%)' }}>
        {/* Center text — Figma node 393:183: left=calc(75%+135px)=1575, top=1626, translate -1/2 each → center of card */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ fontFamily: F, fontWeight: 700, fontSize: '55px', lineHeight: '1.32', color: '#fbf5dd', letterSpacing: '-1.1px', textAlign: 'center', margin: 0 }}>98%</p>
          <p style={{ fontFamily: F, fontWeight: 700, fontSize: '55px', lineHeight: '1.32', color: '#fbf5dd', letterSpacing: '-1.1px', textAlign: 'center', margin: 0 }}>Open Rate</p>
        </div>
      </div>

      {/* Card 2 — cream — Figma node 393:187/188: left=calc(33.33%+93px)=733, top=1394, w=450, h=468, rounded=35 */}
      <div className="gsap-stat-card" style={{ position: 'absolute', top: '1394px', left: '733px', width: '450px', height: '468px', borderRadius: '35px', background: '#f6f2e9', overflow: 'hidden' }}>
        {/* Ellipse96 oval — Figma node 393:189: left=calc(33.33%+106.47px)=746, top=1569, w=332.886, h=388.418 → relative: left=13, top=175 */}
        <div style={{ position: 'absolute', top: '175px', left: '13px', width: '332.886px', height: '388.418px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ transform: 'rotate(39.36deg) scaleY(0.99) skewX(5.89deg)', flexShrink: 0 }}>
            <div style={{ position: 'relative', width: '215.045px', height: '302.135px' }}>
              <img alt="" style={{ position: 'absolute', inset: 0, display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse96} />
            </div>
          </div>
        </div>
        {/* Center text — Figma node 393:190: left=calc(33.33%+320px)=960, top=1610, -translate-x-1/2 -translate-y-1/2 → center of card */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ fontFamily: F, fontWeight: 700, fontSize: '55px', lineHeight: '1.32', color: '#000', letterSpacing: '-1.1px', textAlign: 'center', margin: 0 }}>Unlimited</p>
          <p style={{ fontFamily: F, fontWeight: 700, fontSize: '55px', lineHeight: '1.32', color: '#000', letterSpacing: '-1.1px', textAlign: 'center', margin: 0 }}>Daily Volume</p>
        </div>
      </div>

      {/* ── SECTION 1: Rich Media Support ── */}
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
              <span style={{ color: '#000' }}>Rich </span>
              <span style={{ color: '#32d851' }}>Media Support</span>
            </p>
          </div>
          <div id="sp-body" style={{ fontFamily: F, fontWeight: 400, fontSize: '25px', color: '#000', letterSpacing: '-0.5px' }}>
            <p style={{ margin: 0, lineHeight: '1.32' }}>
              Capture your audience&apos;s attention instantly by{' '}
              <span style={{ fontWeight: 600 }}>broadcasting stunning images, engaging videos, and informative PDFs directly to their WhatsApp.</span>
              {' '}Supercharge your conversions by adding interactive Quick Reply buttons and Call-to-Action (CTA) links that drive{' '}
              <span style={{ fontWeight: 600 }}>immediate click-throughs and effortless sales.</span>
            </p>
          </div>
        </div>
      </div>

      {/* ── SECTION 2: Smart Scheduling ── */}
      <div style={{ position: 'absolute', top: '3500px', left: '120px', width: '1680px', display: 'flex', alignItems: 'center', gap: '80px' }}>
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div style={{ position: 'absolute', bottom: '-40px', left: '50%', transform: 'translateX(-50%)', width: '340px', height: '80px', background: 'radial-gradient(ellipse at center, rgba(50,216,81,0.5) 0%, transparent 70%)', filter: 'blur(25px)', zIndex: 0, pointerEvents: 'none' }} />
          <div id="sp-feature-img-2" style={{ position: 'relative', width: '425px', height: '367px', borderRadius: '40px', overflow: 'hidden', zIndex: 1 }}>
            <img alt="" style={{ position: 'absolute', height: '100%', left: '-1.12%', maxWidth: 'none', top: 0, width: '101.12%', pointerEvents: 'none' }} src={imgImage81} />
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div id="sp-heading-2" style={{ fontFamily: F, fontWeight: 700, fontSize: '80px', lineHeight: '1.32', letterSpacing: '-1.6px', color: '#32d851', marginBottom: '40px' }}>
            <p style={{ margin: 0 }}>Smart Scheduling</p>
          </div>
          <div id="sp-body-2" style={{ fontFamily: F, fontWeight: 400, fontSize: '25px', color: '#000', letterSpacing: '-0.5px' }}>
            <p style={{ margin: 0, lineHeight: '1.32' }}>
              Maximize your open rates by{' '}
              <span style={{ fontWeight: 600 }}>scheduling campaigns</span>
              {' '}to deliver at the exact moment your customers are most active.{' '}
              <span style={{ fontWeight: 600 }}>Effortlessly manage global time zones and automate your sending strategy so your messages</span>
              {' '}always arrive when they are guaranteed to convert.
            </p>
          </div>
        </div>
      </div>

      {/* ── FOOTER ───────────────────────────────────────────────────── */}
      {/* Figma node 393:323: left=120, top=4737, w=1680, h=847 */}
      <div style={{ position: 'absolute', top: '4737px', left: '120px', width: '1680px', height: '847px' }}>
        <FooterSection />
      </div>

      <FeaturePageAnimations />
    </div>
  );
}
