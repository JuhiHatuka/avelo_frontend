import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import IntegrationPageAnimations from '@/components/IntegrationPageAnimations';

const F = 'Inter, sans-serif';
const STEP_BG = 'linear-gradient(115.7deg, rgb(0,85,41) 0.54%, rgb(0,136,66) 49.73%, rgb(0,187,90) 98.93%)';
const CTA2_OUT = 'linear-gradient(103.92deg, rgb(50,216,81) 2.93%, rgba(47,211,78,0.76) 100.74%)';
const CTA2_IN  = 'linear-gradient(97.03deg, rgb(50,216,81) 1.35%, rgb(42,184,69) 102.75%)';

const imgGroup1000003156 = "https://www.figma.com/api/mcp/asset/798bc69c-298a-438a-ae6f-0f04c5903d65";
const imgEllipse90 = "https://www.figma.com/api/mcp/asset/31070d8e-7dd8-43ca-bb4f-13a7914599a2";
const imgLine1 = "https://www.figma.com/api/mcp/asset/301140a8-ef5e-430d-b95d-79377a56ec78";
const imgEllipse93 = "https://www.figma.com/api/mcp/asset/316de3e7-d5fa-4d8f-af05-167b873e1fa7";
const imgEllipse94 = "https://www.figma.com/api/mcp/asset/3bc1f0fe-07f8-4cd7-9796-be3ce65cb91a";
const imgImage7 = "https://www.figma.com/api/mcp/asset/563d2746-2440-4587-ba51-aa3f24794761";
const imgImage9 = "https://www.figma.com/api/mcp/asset/603886b2-9732-4609-880c-81cc5a31616f";
const imgImage10 = "https://www.figma.com/api/mcp/asset/595a4a82-d8ad-4f42-9674-a0b13615b480";
const imgImage11 = "https://www.figma.com/api/mcp/asset/ac0b9f4b-0653-4edd-95e3-cefb430ce3f1";
const imgImage13 = "https://www.figma.com/api/mcp/asset/4ee7a0e9-ac1e-46f0-8472-10d503671c2a";
const imgImage90 = "https://www.figma.com/api/mcp/asset/f3d9beba-d986-4b23-9748-b188396a4c54";
const imgGroup1000003140 = "https://www.figma.com/api/mcp/asset/d41c1bfd-5017-4765-bd46-cac3aeac503b";
const imgGroup1000003158 = "https://www.figma.com/api/mcp/asset/ddf16c81-89e7-4212-9072-10b1f3a3bdd3";
const imgArrow1 = "https://www.figma.com/api/mcp/asset/87be3119-88d1-4599-8407-5a907c6a72fb";
const imgArrow2 = "https://www.figma.com/api/mcp/asset/df76fea3-0b55-404e-a0a2-6b67a4d9f491";
const imgVector = "https://www.figma.com/api/mcp/asset/b93f7a79-19de-45b2-a609-feb2f2d17424";
const imgVector1 = "https://www.figma.com/api/mcp/asset/076ba0f6-ab5f-4535-8f6a-0e0b9d9b225c";
const imgArrow13 = "https://www.figma.com/api/mcp/asset/c325d86e-fde9-4d52-bfcd-2cea4b3af97c";

export default function Page() {
  return (
    <div style={{ width: '1920px', height: '4285px', position: 'relative', backgroundColor: '#fff', overflow: 'hidden', fontFamily: F }}>
      <Navbar />
      <IntegrationPageAnimations />

      {/* Globe */}
      <div id="sp-globe" style={{ position: 'absolute', left: 'calc(33.33% + 121px)', top: '502px', width: '398px', height: '388.713px' }}>
        <div style={{ position: 'absolute', top: '-30.1%', right: '-49.25%', bottom: '-31.97%', left: '-56.78%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgGroup1000003156} />
        </div>
      </div>

      <div style={{ position: 'absolute', left: '-8px', top: '217px', width: '1920px', height: '1076px', backgroundColor: 'rgba(255,255,255,0.1)' }} />

      {/* H1 */}
      <div id="int-title" style={{ position: 'absolute', left: '120px', top: '193px', width: '691px', fontWeight: 700, fontSize: '100px', lineHeight: 0, color: '#0f0f0d', wordBreak: 'break-word' }}>
        <p style={{ lineHeight: '100px', marginBottom: 0 }}>WhatsApp +</p>
        <p style={{ lineHeight: '100px', color: '#117e4c', margin: 0 }}>Pipedrive</p>
      </div>

      {/* CTA 1 */}
      <div style={{ position: 'absolute', left: '135px', top: '651px', width: '324px', height: '76px', backgroundColor: '#32d851', borderRadius: '30px', boxShadow: '0px 4px 3px 0px #32d851' }} />
      <div id="sp-btn-demo" style={{ position: 'absolute', left: '137px', top: '653px', width: '320px', height: '72px', backgroundColor: '#0f0f0d', borderRadius: '30px', boxShadow: '0px 4px 20px 0px #32d851' }} />
      <p style={{ position: 'absolute', left: '233px', top: '677px', margin: 0, fontWeight: 700, fontSize: '20px', color: 'white', whiteSpace: 'nowrap', transform: 'translateX(-50%)' }}>Book a Demo</p>

      {/* CTA 2 */}
      <div style={{ position: 'absolute', left: 'calc(75% + 19px)', top: '651px', width: '324px', height: '76px', borderRadius: '30px', backgroundImage: CTA2_OUT }} />
      <div style={{ position: 'absolute', left: 'calc(75% + 21px)', top: '653px', width: '320px', height: '72px', borderRadius: '30px', backgroundImage: CTA2_IN }} />
      <p style={{ position: 'absolute', left: 'calc(83.33% - 82px)', top: '677px', margin: 0, fontWeight: 700, fontSize: '20px', color: 'white', whiteSpace: 'nowrap', transform: 'translateX(-50%)' }}>View Documentation</p>

      {/* Right body text */}
      <p id="int-right-body" style={{ position: 'absolute', left: 'calc(58.33% + 680px)', top: '212px', width: '686px', margin: 0, fontSize: '25px', color: 'rgba(15,15,13,0.7)', textAlign: 'right', transform: 'translateX(-100%)', wordBreak: 'break-word' }}>
        Keep your pipeline moving with our Pipedrive WhatsApp integration. Automatically log activity, sync contacts, and accelerate deal velocity — without ever leaving Pipedrive.
      </p>

      <p style={{ position: 'absolute', left: 'calc(25% + 549px)', top: '974px', width: '750px', margin: 0, fontWeight: 500, fontSize: '25px', color: '#b7b7b7', textAlign: 'center', transform: 'translateX(-50%)' }}>TRUSTED BY 10.000+ BUSINESSES</p>

      {/* Left glow */}
      <div style={{ position: 'absolute', left: 0, top: '516px', width: '10px', height: '200px' }}>
        <div style={{ position: 'absolute', top: '-153%', right: '-3100%', bottom: '-157%', left: '-3100%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse90} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 'calc(100% - 10px)', top: '489px', width: '10px', height: '200px' }}>
        <div style={{ position: 'absolute', top: '-153%', right: '-3100%', bottom: '-157%', left: '-3100%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse94} />
        </div>
      </div>

      {/* Divider */}
      <div style={{ position: 'absolute', left: 'calc(8.33% + 85px)', top: '937px', width: '1414.043px', height: 0 }}>
        <div style={{ position: 'absolute', top: '-2px', right: 0, bottom: 0, left: 0 }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgLine1} />
        </div>
      </div>

      <div style={{ position: 'absolute', left: 'calc(91.67% - 53.39px)', top: '1048px', width: '73.648px', height: '75px', overflow: 'hidden' }}>
        <img alt="" style={{ position: 'absolute', height: '133.15%', left: '-154.24%', maxWidth: 'none', top: '-17.06%', width: '271.19%' }} src={imgImage7} />
      </div>
      <div style={{ position: 'absolute', left: 'calc(91.67% + 20px)', top: '1027px', width: '10px', height: '10px' }}>
        <img alt="" style={{ position: 'absolute', display: 'block', inset: 0, maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse93} />
      </div>

      <div className="gsap-sp-logo" style={{ position: 'absolute', left: 'calc(16.67% + 128px)', top: '1069.23px', width: '203.076px', height: '53.893px', overflow: 'hidden' }}>
        <img alt="" style={{ position: 'absolute', height: '405.8%', left: '-4.23%', maxWidth: 'none', top: '-157.97%', width: '107.69%' }} src={imgImage9} />
      </div>
      <div className="gsap-sp-logo" style={{ position: 'absolute', left: 'calc(33.33% + 111.21px)', top: '1069.23px', width: '140.591px', height: '53.893px', overflow: 'hidden' }}>
        <img alt="" style={{ position: 'absolute', height: '211.86%', left: '-17.22%', maxWidth: 'none', top: '-56.65%', width: '133.33%' }} src={imgImage10} />
      </div>
      <div className="gsap-sp-logo" style={{ position: 'absolute', left: 'calc(50% + 56.2px)', top: '1062.28px', width: '185.116px', height: '57.016px', overflow: 'hidden' }}>
        <img alt="" style={{ position: 'absolute', height: '182.39%', left: 0, maxWidth: 'none', top: '-40.26%', width: '99.87%' }} src={imgImage11} />
      </div>
      <div className="gsap-sp-logo" style={{ position: 'absolute', left: 'calc(66.67% + 59px)', top: '1062px', width: '129.451px', height: '66.344px', overflow: 'hidden' }}>
        <img alt="" style={{ position: 'absolute', height: '195.12%', left: 0, maxWidth: 'none', top: '-48.17%', width: '100%' }} src={imgImage13} />
      </div>

      {/* WA logo box */}
      <div id="int-wa-logo-box" className="gsap-int-icon-box" style={{ position: 'absolute', left: 'calc(33.33% + 51px)', top: '631px', width: '120px', height: '120px', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }} />
      <div style={{ position: 'absolute', left: 'calc(33.33% + 73px)', top: '653px', width: '75px', height: '75px', overflow: 'hidden' }}>
        <img alt="" style={{ position: 'absolute', height: '134.15%', left: '-148%', maxWidth: 'none', top: '-17.07%', width: '267.66%' }} src={imgImage7} />
      </div>

      {/* Pipedrive logo box */}
      <div id="int-brand-logo-box" className="gsap-int-icon-box" style={{ position: 'absolute', left: 'calc(58.33% - 1px)', top: '631px', width: '120px', height: '120px', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }} />
      <div style={{ position: 'absolute', left: 'calc(58.33% + 7px)', top: '640px', width: '104px', height: '23px', overflow: 'hidden' }}>
        <img alt="" style={{ position: 'absolute', height: '254.96%', left: 0, maxWidth: 'none', top: '-79.65%', width: '100%' }} src={imgImage90} />
      </div>

      {/* Why integrate heading (wide 1280px) */}
      <div id="int-why-heading" style={{ position: 'absolute', left: 'calc(8.33% + 792px)', top: '1335.5px', width: '1280px', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
        <p style={{ margin: 0, fontWeight: 700, fontSize: '80px', lineHeight: 1.32, color: '#000', letterSpacing: '-1.6px' }}>Why integrate Pipedrive?</p>
      </div>

      <p style={{ position: 'absolute', left: 'calc(25% + 923px)', top: '1395px', width: '851px', margin: 0, fontSize: '25px', color: '#000', textAlign: 'right', transform: 'translateX(-100%)', wordBreak: 'break-word' }}>
        Unlock the full potential of your stack by connecting your favorite tools.
      </p>

      {/* Feature card 1 — Activity Logging (arrows) */}
      <div className="gsap-int-feature-card" style={{ position: 'absolute', left: '113px', top: '1457px', width: '499px', height: '577px' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'white', border: '1px solid #ccc', borderRadius: '24px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }} />
        <div style={{ position: 'absolute', top: '105px', left: '150px', width: '80px', height: '157px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ transform: 'rotate(-90deg)', width: '117px', height: '80px', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '-58.91px', bottom: '-58.91px', left: '-5.1%', right: '-5.1%' }}>
              <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgArrow1} />
            </div>
          </div>
        </div>
        <div style={{ position: 'absolute', top: '105px', left: '230px', width: '80px', height: '157px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ transform: 'rotate(90deg)', width: '117px', height: '80px', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '-58.91px', bottom: '-58.91px', left: '-5.1%', right: '-5.1%' }}>
              <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgArrow2} />
            </div>
          </div>
        </div>
        <div style={{ position: 'absolute', top: '59.27%', right: '13.63%', bottom: '16.81%', left: '13.43%', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: 1.32, color: '#32d851', letterSpacing: '-0.7px' }}>Activity Logging via Pipedrive WhatsApp Integration</p>
        </div>
      </div>

      {/* Feature card 2 — Contact Sync (Vector1) */}
      <div className="gsap-int-feature-card" style={{ position: 'absolute', left: 'calc(33.33% + 62px)', top: '1457px', width: '499px', height: '577px' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'white', border: '1px solid #ccc', borderRadius: '24px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }} />
        <div style={{ position: 'absolute', top: '19.93%', right: '30.06%', bottom: '42.63%', left: '26.65%' }}>
          <img alt="" style={{ position: 'absolute', display: 'block', inset: 0, maxWidth: 'none', width: '100%', height: '100%' }} src={imgVector1} />
        </div>
        <div style={{ position: 'absolute', top: '63.26%', right: '13.63%', bottom: '20.8%', left: '13.43%', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: 1.32, color: '#32d851', letterSpacing: '-0.7px' }}>Contact Sync & Deal Automation</p>
        </div>
      </div>

      {/* Feature card 3 — Pipeline Velocity (Vector) */}
      <div className="gsap-int-feature-card" style={{ position: 'absolute', left: 'calc(66.67% + 11px)', top: '1457px', width: '499px', height: '577px' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'white', border: '1px solid #ccc', borderRadius: '24px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }} />
        <div style={{ position: 'absolute', top: '14.21%', right: '25.62%', bottom: '46.61%', left: '25.65%' }}>
          <img alt="" style={{ position: 'absolute', display: 'block', inset: 0, maxWidth: 'none', width: '100%', height: '100%' }} src={imgVector} />
        </div>
        <div style={{ position: 'absolute', top: '67.24%', right: '13.63%', bottom: '24.78%', left: '13.43%', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: 1.32, color: '#32d851', letterSpacing: '-0.7px' }}>Pipeline Velocity</p>
        </div>
      </div>

      {/* Transform heading */}
      <p id="int-transform-heading" style={{ position: 'absolute', left: 'calc(8.33% + 792px)', top: '2179px', width: '1400px', margin: 0, fontWeight: 700, fontSize: '50px', lineHeight: '50px', color: '#000', textAlign: 'center', transform: 'translateX(-50%)' }}>Transform your workflow with Pipedrive</p>

      {/* Dark benefit cards */}
      <div className="gsap-int-dark-card" style={{ position: 'absolute', left: '120px', top: '2272px', width: '408.016px', height: '415px' }}>
        <div style={{ position: 'absolute', top: '-4.8%', right: '-6.57%', bottom: '-9.41%', left: '-9.76%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgGroup1000003140} />
        </div>
      </div>
      <p style={{ position: 'absolute', left: '149px', top: '2533px', width: '308px', margin: 0, fontWeight: 700, fontSize: '50px', lineHeight: '50px', color: 'rgba(255,255,255,0.8)', wordBreak: 'break-word' }}>Cleaner CRM data</p>

      <div className="gsap-int-dark-card" style={{ position: 'absolute', left: 'calc(33.33% + 108.02px)', top: '2272px', width: '408.016px', height: '415px' }}>
        <div style={{ position: 'absolute', top: '-4.8%', right: '-6.57%', bottom: '-9.41%', left: '-9.76%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgGroup1000003140} />
        </div>
      </div>
      <p style={{ position: 'absolute', left: 'calc(33.33% + 128px)', top: '2483px', width: '308px', margin: 0, fontWeight: 700, fontSize: '50px', lineHeight: '50px', color: 'rgba(255,255,255,0.8)', wordBreak: 'break-word' }}>Full visibility into sales conversations</p>

      {/* Card 3 uses imgGroup1000003158 */}
      <div className="gsap-int-dark-card" style={{ position: 'absolute', left: 'calc(75% - 63.97px)', top: '2272px', width: '408.016px', height: '415px' }}>
        <div style={{ position: 'absolute', top: '-4.8%', right: '-6.57%', bottom: '-9.41%', left: '-9.76%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgGroup1000003158} />
        </div>
      </div>
      <p style={{ position: 'absolute', left: 'calc(75% - 32px)', top: '2533px', width: '308px', margin: 0, fontWeight: 700, fontSize: '50px', lineHeight: '50px', color: 'rgba(255,255,255,0.8)', wordBreak: 'break-word' }}>Automated deal creation</p>

      {/* How it works */}
      <p id="int-how-heading" style={{ position: 'absolute', left: 'calc(8.33% + 792px)', top: '2819px', width: '1400px', margin: 0, fontWeight: 700, fontSize: '50px', lineHeight: '50px', color: '#000', textAlign: 'center', transform: 'translateX(-50%)' }}>How it works</p>

      {/* Step 1 */}
      <div className="gsap-int-step" style={{ position: 'absolute', left: '120px', top: '2922px', width: '500px', height: '250px', borderRadius: '12px', backgroundImage: STEP_BG }} />
      <p style={{ position: 'absolute', left: 'calc(8.33% + 202px)', top: '2955px', margin: 0, fontWeight: 700, fontSize: '80px', lineHeight: '50px', color: 'rgba(255,255,255,0.5)', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>1</p>
      <p style={{ position: 'absolute', left: '370px', top: '3022px', margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: '50px', color: 'white', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>Install</p>
      <p style={{ position: 'absolute', left: '370px', top: '3081px', width: '342px', margin: 0, fontSize: '25px', lineHeight: '30px', color: 'rgba(255,255,255,0.8)', textAlign: 'center', transform: 'translateX(-50%)', wordBreak: 'break-word' }}>Install the Pipedrive WhatsApp integration from the Marketplace.</p>

      {/* Step 2 */}
      <div className="gsap-int-step" style={{ position: 'absolute', left: 'calc(33.33% + 70px)', top: '2922px', width: '500px', height: '250px', borderRadius: '12px', backgroundImage: STEP_BG }} />
      <p style={{ position: 'absolute', left: 'calc(41.67% + 152.5px)', top: '2955px', margin: 0, fontWeight: 700, fontSize: '80px', lineHeight: '50px', color: 'rgba(255,255,255,0.5)', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>2</p>
      <p style={{ position: 'absolute', left: 'calc(41.67% + 160.5px)', top: '3022px', margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: '50px', color: 'white', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>Configure</p>
      <p style={{ position: 'absolute', left: 'calc(33.33% + 320px)', top: '3082px', width: '438px', margin: 0, fontSize: '25px', lineHeight: '30px', color: 'rgba(255,255,255,0.8)', textAlign: 'center', transform: 'translateX(-50%)', wordBreak: 'break-word' }}>Map your Pipedrive pipeline stages to WhatsApp message triggers.</p>

      {/* Step 3 */}
      <div className="gsap-int-step" style={{ position: 'absolute', left: 'calc(66.67% + 20px)', top: '2922px', width: '500px', height: '250px', borderRadius: '12px', backgroundImage: STEP_BG }} />
      <p style={{ position: 'absolute', left: 'calc(75% + 102.5px)', top: '2955px', margin: 0, fontWeight: 700, fontSize: '80px', lineHeight: '50px', color: 'rgba(255,255,255,0.5)', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>3</p>
      <p style={{ position: 'absolute', left: 'calc(75% + 110.5px)', top: '3022px', margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: '50px', color: 'white', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>Sync</p>
      <p style={{ position: 'absolute', left: 'calc(66.67% + 270px)', top: '3082px', width: '438px', margin: 0, fontSize: '25px', lineHeight: '30px', color: 'rgba(255,255,255,0.8)', textAlign: 'center', transform: 'translateX(-50%)', wordBreak: 'break-word' }}>Activate sync and watch activities log automatically in real time.</p>

      {/* Step arrows */}
      <div className="gsap-int-arrow" style={{ position: 'absolute', left: 'calc(25% + 157px)', top: '3047px', width: '55px', height: 0 }}>
        <div style={{ position: 'absolute', top: '-18.41px', bottom: '-18.41px', left: '-4.55%', right: '-4.55%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgArrow13} />
        </div>
      </div>
      <div className="gsap-int-arrow" style={{ position: 'absolute', left: 'calc(58.33% + 107px)', top: '3047px', width: '55px', height: 0 }}>
        <div style={{ position: 'absolute', top: '-18.41px', bottom: '-18.41px', left: '-4.55%', right: '-4.55%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgArrow13} />
        </div>
      </div>

      <div style={{ position: 'absolute', top: '3301px', left: '121px', width: '1680px', height: '847px' }}>
        <FooterSection />
      </div>
    </div>
  );
}
