// Frame 382:2 — pg 16: "Shared Team Inbox"
// Layout: hero section (same structure as hero section in pg 14 but with different text)
// Then "Zero Inbox Confusion" section: image LEFT (927×515, left=303, top=622 relative to section)
// text RIGHT (Figma: left=calc(50%+47px), top=2359.5, w=765)

const imgEllipse90    = "http://localhost:3845/assets/c85c7ae0e037aa140d6be88b6af16f211f1d69cd.svg";
const imgEllipse3156  = "http://localhost:3845/assets/27af83915f181d71eb8cc86c7de4983d6fba3559.svg";
const imgEllipse3155  = "http://localhost:3845/assets/c4f2610d6cbf8783c1012a7bdd61911ae8781ca9.svg";
const imgImage78      = "http://localhost:3845/assets/0a6ce238546852e2a0615581ffce4ce3582b50b9.png";
const imgImage9       = "https://www.figma.com/api/mcp/asset/15e21f8f-0c12-4569-bf2f-24d256289949";
const imgImage10      = "https://www.figma.com/api/mcp/asset/93457128-c2f4-473c-8076-50c956421549";
const imgImage11      = "https://www.figma.com/api/mcp/asset/8f244611-29fc-431b-bfb2-f56bfdb8dc53";
const imgImage12      = "https://www.figma.com/api/mcp/asset/8631b604-8454-492d-b913-923b6d8e0f63";
const imgImage7logo   = "https://www.figma.com/api/mcp/asset/7d961e44-22aa-46d6-b844-d91ae6c593ce";
const imgLine1        = "http://localhost:3845/assets/ec71f50af57269d76a6b3351990a5426a9a8f42f.svg";
const imgEllipse93    = "http://localhost:3845/assets/00c4e76ddb06726c997a29762c95c0ae29e1e903.svg";
const imgImage24      = "http://localhost:3845/assets/80fd312ea23e25e5ae45259149e9a14db46a5362.png";
const imgImage25      = "http://localhost:3845/assets/1feac61a1bcca3f3c8154855422664bfa395cb9a.png";
const imgImage23      = "http://localhost:3845/assets/24b7820602784860c5f6e98cb76db874d9ae3db7.png";
const imgLine13       = "http://localhost:3845/assets/37b5811e177fe7e071ec702a58651121aaffc92e.svg";
const imgLine14       = "http://localhost:3845/assets/2087a8cf279d010406673788916b9885d7a6d77e.svg";
const imgGroup1000003156 = "http://localhost:3845/assets/705e945380a2c9667e2aa8a0770fbd37d9363112.svg";
const imgImage13      = "http://localhost:3845/assets/7066ed8cb3beb844ddc42e4957016930855d532e.png";

export default function ProductTeamInboxSection() {
  return (
    <div id="product-team-inbox" style={{ position: 'relative', width: '1920px' }}>

      {/* ─────────────── HERO SECTION — exact match to Figma 382:2 layout ─────────────── */}
      {/*
        Frame height: the "Shared Team Inbox" hero uses same 1200px structure as pg14 hero.
        Navbar area (top=0..124) is rendered by Navbar component; this section starts at top=0
        within its own stacking context.
      */}
      <div style={{ position: 'relative', width: '1920px', height: '1200px', background: '#fff' }}>

        {/* Navbar white bar + green shadow — Figma node 382:25 */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '1920px', height: '124px', background: '#fff', boxShadow: '0px 4px 4px 0px rgba(50,216,81,0.4)' }} />

        {/* Left green ellipse accent — Figma node 382:37 */}
        <div style={{ position: 'absolute', top: '468px', left: 0, width: '10px', height: '200px' }}>
          <div style={{ position: 'absolute', inset: '-153% -3100% -157% -3100%' }}>
            <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse90} />
          </div>
        </div>

        {/* Globe decorative — Figma node 382:3 */}
        <div style={{ position: 'absolute', top: '502px', left: '760px', width: '398px', height: '388.713px', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: '-30.1% -49.25% -31.97% -56.78%' }}>
            <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgGroup1000003156} />
          </div>
        </div>

        {/* Hero heading — "Shared\nTeam Inbox" — Figma node 382:23 */}
        <div
          id="product-team-inbox-title"
          style={{ position: 'absolute', top: '193px', left: '120px', width: '877px', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '100px', lineHeight: '120px', color: '#0f0f0d' }}
        >
          <p style={{ margin: 0, lineHeight: '120px' }}>Shared</p>
          <p style={{ margin: 0, lineHeight: '120px', color: '#32d851' }}>Team Inbox</p>
        </div>

        {/* Subtitle — Figma node 382:24 */}
        <p style={{ position: 'absolute', top: '462px', left: '120px', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '25px', lineHeight: '120px', color: 'rgba(15,15,13,0.8)', margin: 0 }}>
          Collaborate Seamlessly
        </p>

        {/* Right body text — Figma node 382:35 */}
        <p
          id="product-team-inbox-body"
          style={{ position: 'absolute', top: '212px', left: '1170px', width: '750px', fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '25px', lineHeight: 'normal', color: 'rgba(15,15,13,0.7)', textAlign: 'right', margin: 0 }}
        >
          Scale your business with the secure and Official WhatsApp Business API. Automate your sales and support workflows, launch high-converting marketing campaigns, and handle unlimited messaging volume with enterprise-grade reliability. As an Official Meta Business Partner, Avelo provides direct access to the WhatsApp Cloud API infrastructure with full assistance for your Verified Green Tick application to build instant trust with every customer interaction.
        </p>

        {/* Floating metric badges — identical to pg14 hero */}
        {/* ROI badge — Figma node 382:59 */}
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

        {/* Cost badge — Figma node 382:58 */}
        <div style={{ position: 'absolute', top: '777px', left: '1098px', width: '235px', height: '70px', background: '#fff', border: '1px solid #ccc', borderRadius: '12px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }}>
          <div style={{ position: 'absolute', top: '12px', left: '14px', width: '23px', height: '16px', overflow: 'hidden' }}>
            <img alt="" style={{ position: 'absolute', height: '222.22%', left: '-29.89%', maxWidth: 'none', top: '-59.26%', width: '154.84%' }} src={imgImage23} />
          </div>
          <span style={{ position: 'absolute', top: '12px', left: '42px', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '12px', color: '#000' }}>Cost</span>
          <div style={{ position: 'absolute', top: '29px', left: '20px', width: '39px', height: '14px', background: '#dcfce7', borderRadius: '2px' }}>
            <span style={{ position: 'absolute', top: '3px', left: '4px', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '8px', color: '#005529' }}>$ 8.42</span>
          </div>
        </div>

        {/* Leads badge — Figma node 382:60 */}
        <div style={{ position: 'absolute', top: '509px', left: '1068px', width: '235px', height: '70px', background: '#fff', border: '1px solid #ccc', borderRadius: '12px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }}>
          <div style={{ position: 'absolute', top: '12px', left: '21px', width: '23px', height: '16px', overflow: 'hidden' }}>
            <img alt="" style={{ position: 'absolute', height: '222.22%', left: '-29.89%', maxWidth: 'none', top: '-59.26%', width: '154.84%' }} src={imgImage23} />
          </div>
          <span style={{ position: 'absolute', top: '12px', left: '50px', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '12px', color: '#000' }}>Leads</span>
          <div style={{ position: 'absolute', top: '29px', left: '20px', width: '39px', height: '14px', background: '#dcfce7', borderRadius: '2px' }}>
            <span style={{ position: 'absolute', top: '3px', left: '4px', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '8px', color: '#005529' }}>$ 8.42</span>
          </div>
          <div style={{ position: 'absolute', top: '45px', left: '20px', width: '75px', height: '10px', overflow: 'hidden' }}>
            <div style={{ transform: 'rotate(-14.38deg)', transformOrigin: 'center' }}>
              <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgLine14} />
            </div>
          </div>
        </div>

        {/* Icon boxes (rounded white boxes with icons) — Figma nodes 382:55, 382:56, 382:57 */}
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

        {/* CTA — Book a Demo (dark) — Figma node 382:27/28/29/30 */}
        <button
          id="product-ti-btn-book-demo"
          className="gsap-btn"
          style={{ position: 'absolute', top: '651px', left: '135px', width: '324px', height: '76px', borderRadius: '30px', background: '#32d851', boxShadow: '0px 4px 3px 0px #32d851', border: 'none', padding: 0, cursor: 'pointer', overflow: 'visible' }}
        >
          <div style={{ position: 'absolute', inset: '2px', background: '#0f0f0d', borderRadius: '28px', boxShadow: '0px 4px 20px 0px #32d851', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '20px', color: '#fff', whiteSpace: 'nowrap' }}>Book a Demo</span>
          </div>
        </button>

        {/* CTA — Request a Quote (green gradient) — Figma node 382:31/32/33/34 */}
        <button
          id="product-ti-btn-request-quote"
          className="gsap-btn"
          style={{ position: 'absolute', top: '651px', left: '1459px', width: '324px', height: '76px', borderRadius: '30px', background: 'linear-gradient(103.92deg, rgb(50,216,81) 2.93%, rgba(47,211,78,0.76) 100.74%)', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)', border: 'none', padding: 0, cursor: 'pointer', overflow: 'visible' }}
        >
          <div style={{ position: 'absolute', inset: '2px', borderRadius: '28px', background: 'linear-gradient(97.03deg, rgb(50,216,81) 1.35%, rgb(42,184,69) 102.75%)', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '20px', color: '#fff', whiteSpace: 'nowrap' }}>Request a Quote</span>
          </div>
        </button>

        {/* Divider — Figma node 382:49 */}
        <div style={{ position: 'absolute', top: '937px', left: '245px', width: '1414px', height: '0' }}>
          <div style={{ position: 'absolute', inset: '-2px 0 0 0' }}>
            <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '2px' }} src={imgLine1} />
          </div>
        </div>

        {/* Trusted by text — Figma node 382:36 */}
        <p style={{ position: 'absolute', top: '974px', left: '654px', fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '25px', color: '#b7b7b7', textAlign: 'center', whiteSpace: 'nowrap', margin: 0 }}>
          TRUSTED BY 10.000+ BUSINESSES
        </p>

        {/* Small green dot — Figma node 382:51 */}
        <div style={{ position: 'absolute', top: '1027px', left: '1780px', width: '10px', height: '10px' }}>
          <img alt="" style={{ position: 'absolute', display: 'block', inset: 0, maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse93} />
        </div>

        {/* Partner logos — Figma nodes 382:52/53/54/50/79 */}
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
        <div className="product-hero-logo" style={{ position: 'absolute', top: '1062px', left: '1339px', width: '130px', height: '66px', overflow: 'hidden' }}>
          <img alt="" style={{ position: 'absolute', height: '195.12%', left: 0, maxWidth: 'none', top: '-48.17%', width: '100%' }} src={imgImage13} />
        </div>

      </div>

      {/* ─────────────── ZERO INBOX CONFUSION SECTION ─────────────── */}
      {/*
        Figma layout (relative to pg 16 frame = 382:2):
          Heading: left=149, top=1438 (adjusted to -translate-y-1/2 in Figma = visual center)
          Body text: left=calc(50%+47px)=1007px, top=2359.5, w=765
          Dashboard image: left=calc(16.67%+102px)=422px, top=1622, w=927, h=515, rounded-60

        We render this as a separate positioned section below the hero band.
      */}
      <div
        id="product-zero-inbox"
        style={{ position: 'relative', width: '1920px', minHeight: '1400px', background: '#fff' }}
      >

        {/* Heading — Figma node 382:80: 80px, bold, left=149, w=1031 */}
        <div
          style={{
            position: 'absolute',
            top: '200px',
            left: '149px',
            width: '1031px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 700,
            fontSize: '80px',
            lineHeight: '1.32',
            color: '#000',
            letterSpacing: '-1.6px',
          }}
        >
          <span>Zero Inbox Confusion with </span>
          <span style={{ color: '#32d851' }}>Real-Time Collaboration</span>
        </div>

        {/* Dashboard image — Figma node 382:96: left=422, top=622, w=927, h=515, rounded-60 */}
        <div
          id="product-ti-dashboard"
          style={{
            position: 'absolute',
            top: '422px',
            left: '303px',
            width: '927px',
            height: '515px',
            borderRadius: '60px',
            overflow: 'hidden',
          }}
        >
          <img
            alt="Team Inbox Dashboard"
            style={{ position: 'absolute', top: 0, left: '-1.9%', maxWidth: 'none', width: '103.61%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
            src={imgImage78}
          />
        </div>

        {/* Decorative dots — Figma nodes 382:82,83,84,85 */}
        <div style={{ position: 'absolute', top: '490px', left: '474px', width: '10px', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ transform: 'rotate(180deg)', width: '10px', height: '200px' }}>
            <div style={{ position: 'absolute', inset: '-153% -3100% -157% -3100%' }}>
              <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse3156} />
            </div>
          </div>
        </div>
        <div style={{ position: 'absolute', top: '702px', left: '637px', width: '200px', height: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ transform: 'rotate(90deg)', width: '200px', height: '10px' }}>
            <div style={{ position: 'absolute', inset: '-153% -3100% -157% -3100%' }}>
              <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse3155} />
            </div>
          </div>
        </div>

        {/* Body text — Figma node 382:81: left=calc(50%+47px)=1007px, w=765 */}
        <div
          style={{
            position: 'absolute',
            top: '931px',
            left: '1007px',
            width: '765px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 400,
            fontSize: '25px',
            lineHeight: '1.32',
            color: '#000',
            letterSpacing: '-0.5px',
          }}
        >
          <p style={{ margin: 0 }}>
            <strong>Eliminate duplicate responses</strong> and ensure your team is always perfectly synced.{' '}
            <strong>Prevent multiple agents</strong> from replying to the same customer simultaneously with our{' '}
            <strong>smart collision detection, and instantly see who is typing in real-time</strong> to streamline your support workflows.
          </p>
        </div>

      </div>

    </div>
  );
}
