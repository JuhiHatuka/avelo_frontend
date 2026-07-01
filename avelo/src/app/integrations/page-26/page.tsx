import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import IntegrationPageAnimations from '@/components/IntegrationPageAnimations';

const F = 'Inter, sans-serif';
const STEP_BG = 'linear-gradient(115.7deg, rgb(0,85,41) 0.54%, rgb(0,136,66) 49.73%, rgb(0,187,90) 98.93%)';
const CTA2_OUT = 'linear-gradient(103.92deg, rgb(50,216,81) 2.93%, rgba(47,211,78,0.76) 100.74%)';
const CTA2_IN  = 'linear-gradient(97.03deg, rgb(50,216,81) 1.35%, rgb(42,184,69) 102.75%)';

const imgGroup1000003156 = "https://www.figma.com/api/mcp/asset/c748c5fb-28d1-43b1-b008-850030c12866";
const imgEllipse90 = "https://www.figma.com/api/mcp/asset/711a4247-8738-4ad3-915c-526318a62ed1";
const imgLine1 = "https://www.figma.com/api/mcp/asset/0567ec95-7f0f-4bb4-8a99-9e869aba95b3";
const imgEllipse93 = "https://www.figma.com/api/mcp/asset/714c644e-d8fe-4f27-b73a-35824e38b71d";
const imgEllipse94 = "https://www.figma.com/api/mcp/asset/df885378-7a60-485a-a82f-5a5e7ca5c86a";
const imgImage7 = "https://www.figma.com/api/mcp/asset/fbbf20a6-9b28-4a2a-b0ec-e6af400ad142";
const imgImage9 = "https://www.figma.com/api/mcp/asset/285a3422-67ec-4feb-96e6-f55422c49286";
const imgImage10 = "https://www.figma.com/api/mcp/asset/528dfada-2561-4fec-9e1a-f1bf9239b1ef";
const imgImage11 = "https://www.figma.com/api/mcp/asset/cca3a7a4-2f60-4a57-9aeb-c390760448a5";
const imgImage13 = "https://www.figma.com/api/mcp/asset/13d4e307-8102-4cd8-8b2d-5e22ff189702";
const imgImage85 = "https://www.figma.com/api/mcp/asset/3aed4178-3a63-46e0-8177-148f7f5072a3";
const imgGroup1000003140 = "https://www.figma.com/api/mcp/asset/f0320365-e9eb-45ab-bb46-7150a05e56a3";
const imgArrow1 = "https://www.figma.com/api/mcp/asset/44fc87d5-f1d4-4c6c-ae7b-03def254b656";
const imgArrow2 = "https://www.figma.com/api/mcp/asset/0f6babd1-eb32-49dd-bf71-ed336a36ec59";
const imgVector = "https://www.figma.com/api/mcp/asset/f291454e-6327-4973-aca6-8f025c37e175";
const imgVector1 = "https://www.figma.com/api/mcp/asset/dfc7c8b9-e035-41d9-8c1b-c90651e7a155";
const imgArrow13 = "https://www.figma.com/api/mcp/asset/071e5843-fb63-4b24-8d5f-7e2910d061cd";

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
        <p style={{ lineHeight: '100px', color: '#ff7a59', margin: 0 }}>HubSpot</p>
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
        Supercharge your pipeline with our seamless HubSpot WhatsApp integration. Automatically log every conversation, update contact records in real time, and trigger HubSpot workflows the moment a customer replies on WhatsApp—without switching tabs.
      </p>

      <p style={{ position: 'absolute', left: 'calc(25% + 549px)', top: '974px', width: '750px', margin: 0, fontWeight: 500, fontSize: '25px', color: '#b7b7b7', textAlign: 'center', transform: 'translateX(-50%)' }}>TRUSTED BY 10.000+ BUSINESSES</p>

      {/* Left glow */}
      <div style={{ position: 'absolute', left: 0, top: '516px', width: '10px', height: '200px' }}>
        <div style={{ position: 'absolute', top: '-153%', right: '-3100%', bottom: '-157%', left: '-3100%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse90} />
        </div>
      </div>

      {/* Right glow */}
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

      {/* WA icon right */}
      <div style={{ position: 'absolute', left: 'calc(91.67% - 53.39px)', top: '1048px', width: '73.648px', height: '75px', overflow: 'hidden' }}>
        <img alt="" style={{ position: 'absolute', height: '133.15%', left: '-154.24%', maxWidth: 'none', top: '-17.06%', width: '271.19%' }} src={imgImage7} />
      </div>
      <div style={{ position: 'absolute', left: 'calc(91.67% + 20px)', top: '1027px', width: '10px', height: '10px' }}>
        <img alt="" style={{ position: 'absolute', display: 'block', inset: 0, maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse93} />
      </div>

      {/* Brand logos */}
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

      {/* HubSpot logo box */}
      <div id="int-brand-logo-box" className="gsap-int-icon-box" style={{ position: 'absolute', left: 'calc(58.33% + 6px)', top: '631px', width: '120px', height: '120px', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }} />
      <div style={{ position: 'absolute', left: 'calc(58.33% + 17.5px)', top: '648px', width: '97px', height: '37px', overflow: 'hidden' }}>
        <img alt="" style={{ position: 'absolute', height: '266.67%', left: 0, maxWidth: 'none', top: '-85.42%', width: '100%' }} src={imgImage85} />
      </div>

      {/* Why integrate heading */}
      <div id="int-why-heading" style={{ position: 'absolute', left: 'calc(16.67% + 658px)', top: '1323.5px', width: '996px', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
        <p style={{ margin: 0, fontWeight: 700, fontSize: '80px', lineHeight: 1.32, color: '#000', letterSpacing: '-1.6px' }}>Why integrate HubSpot?</p>
      </div>

      <p style={{ position: 'absolute', left: 'calc(25% + 923px)', top: '1395px', width: '851px', margin: 0, fontSize: '25px', color: '#000', textAlign: 'right', transform: 'translateX(-100%)', wordBreak: 'break-word' }}>
        Unlock the full potential of your stack by connecting your favorite tools.
      </p>

      {/* Feature card 1 — Workflow Actions (arrows) */}
      <div className="gsap-int-feature-card" style={{ position: 'absolute', left: '121px', top: '1476px', width: '499px', height: '577px' }}>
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
        <div style={{ position: 'absolute', top: '55.29%', right: '13.63%', bottom: '12.82%', left: '13.43%', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: 1.32, color: '#32d851', letterSpacing: '-0.7px' }}>Workflow Actions via HubSpot WhatsApp Integration</p>
        </div>
      </div>

      {/* Feature card 2 — Automated Deal Progression (Vector1) */}
      <div className="gsap-int-feature-card" style={{ position: 'absolute', left: 'calc(33.33% + 72px)', top: '1476px', width: '499px', height: '577px' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'white', border: '1px solid #ccc', borderRadius: '24px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }} />
        <div style={{ position: 'absolute', top: '14.21%', right: '25.62%', bottom: '46.61%', left: '25.65%' }}>
          <img alt="" style={{ position: 'absolute', display: 'block', inset: 0, maxWidth: 'none', width: '100%', height: '100%' }} src={imgVector1} />
        </div>
        <div style={{ position: 'absolute', top: '63.26%', right: '13.63%', bottom: '20.8%', left: '13.43%', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: 1.32, color: '#32d851', letterSpacing: '-0.7px' }}>Automated Deal Progression</p>
        </div>
      </div>

      {/* Feature card 3 — Timeline Events (Vector) */}
      <div className="gsap-int-feature-card" style={{ position: 'absolute', left: 'calc(66.67% + 23px)', top: '1476px', width: '499px', height: '577px' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'white', border: '1px solid #ccc', borderRadius: '24px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }} />
        <div style={{ position: 'absolute', top: '19.93%', right: '30.06%', bottom: '42.63%', left: '26.65%' }}>
          <img alt="" style={{ position: 'absolute', display: 'block', inset: 0, maxWidth: 'none', width: '100%', height: '100%' }} src={imgVector} />
        </div>
        <div style={{ position: 'absolute', top: '63.26%', right: '13.63%', bottom: '20.8%', left: '13.43%', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: 1.32, color: '#32d851', letterSpacing: '-0.7px' }}>Timeline Events & Personalization</p>
        </div>
      </div>

      {/* Transform heading */}
      <p id="int-transform-heading" style={{ position: 'absolute', left: 'calc(8.33% + 792px)', top: '2179px', width: '1400px', margin: 0, fontWeight: 700, fontSize: '50px', lineHeight: '50px', color: '#000', textAlign: 'center', transform: 'translateX(-50%)' }}>Transform your workflow with HubSpot</p>

      {/* Dark benefit cards */}
      <div className="gsap-int-dark-card" style={{ position: 'absolute', left: '120px', top: '2272px', width: '408.016px', height: '415px' }}>
        <div style={{ position: 'absolute', top: '-4.8%', right: '-6.57%', bottom: '-9.41%', left: '-9.76%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgGroup1000003140} />
        </div>
      </div>
      <p style={{ position: 'absolute', left: '152px', top: '2478px', width: '308px', margin: 0, fontWeight: 700, fontSize: '50px', lineHeight: '50px', color: 'rgba(255,255,255,0.8)', wordBreak: 'break-word' }}>Automate follow-ups at scale</p>

      <div className="gsap-int-dark-card" style={{ position: 'absolute', left: 'calc(33.33% + 108.02px)', top: '2272px', width: '408.016px', height: '415px' }}>
        <div style={{ position: 'absolute', top: '-4.8%', right: '-6.57%', bottom: '-9.41%', left: '-9.76%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgGroup1000003140} />
        </div>
      </div>
      <p style={{ position: 'absolute', left: 'calc(33.33% + 126px)', top: '2421px', width: '308px', margin: 0, fontWeight: 700, fontSize: '50px', lineHeight: '50px', color: 'rgba(255,255,255,0.8)', wordBreak: 'break-word' }}>Close deals faster with instant WhatsApp follow-ups</p>

      <div className="gsap-int-dark-card" style={{ position: 'absolute', left: 'calc(75% - 63.97px)', top: '2272px', width: '408.016px', height: '415px' }}>
        <div style={{ position: 'absolute', top: '-4.8%', right: '-6.57%', bottom: '-9.41%', left: '-9.76%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgGroup1000003140} />
        </div>
      </div>
      <p style={{ position: 'absolute', left: 'calc(75% - 30px)', top: '2428px', width: '308px', margin: 0, fontWeight: 700, fontSize: '50px', lineHeight: '50px', color: 'rgba(255,255,255,0.8)', wordBreak: 'break-word' }}>Track engagement without leaving HubSpot</p>

      {/* How it works */}
      <p id="int-how-heading" style={{ position: 'absolute', left: 'calc(8.33% + 792px)', top: '2819px', width: '1400px', margin: 0, fontWeight: 700, fontSize: '50px', lineHeight: '50px', color: '#000', textAlign: 'center', transform: 'translateX(-50%)' }}>How it works</p>

      {/* Step 1 */}
      <div className="gsap-int-step" style={{ position: 'absolute', left: '120px', top: '2922px', width: '500px', height: '250px', borderRadius: '12px', backgroundImage: STEP_BG }} />
      <p style={{ position: 'absolute', left: 'calc(8.33% + 202px)', top: '2955px', margin: 0, fontWeight: 700, fontSize: '80px', lineHeight: '50px', color: 'rgba(255,255,255,0.5)', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>1</p>
      <p style={{ position: 'absolute', left: '370px', top: '3022px', margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: '50px', color: 'white', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>Connect Account</p>
      <p style={{ position: 'absolute', left: '370px', top: '3081px', width: '342px', margin: 0, fontSize: '25px', lineHeight: '30px', color: 'rgba(255,255,255,0.8)', textAlign: 'center', transform: 'translateX(-50%)', wordBreak: 'break-word' }}>Log in to your HubSpot account via our dashboard.</p>

      {/* Step 2 */}
      <div className="gsap-int-step" style={{ position: 'absolute', left: 'calc(33.33% + 70px)', top: '2922px', width: '500px', height: '250px', borderRadius: '12px', backgroundImage: STEP_BG }} />
      <p style={{ position: 'absolute', left: 'calc(41.67% + 152.5px)', top: '2955px', margin: 0, fontWeight: 700, fontSize: '80px', lineHeight: '50px', color: 'rgba(255,255,255,0.5)', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>2</p>
      <p style={{ position: 'absolute', left: 'calc(41.67% + 160.5px)', top: '3022px', margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: '50px', color: 'white', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>Map Properties</p>
      <p style={{ position: 'absolute', left: 'calc(33.33% + 320px)', top: '3082px', width: '438px', margin: 0, fontSize: '25px', lineHeight: '30px', color: 'rgba(255,255,255,0.8)', textAlign: 'center', transform: 'translateX(-50%)', wordBreak: 'break-word' }}>Link WhatsApp contact fields to HubSpot contact properties.</p>

      {/* Step 3 */}
      <div className="gsap-int-step" style={{ position: 'absolute', left: 'calc(66.67% + 20px)', top: '2922px', width: '500px', height: '250px', borderRadius: '12px', backgroundImage: STEP_BG }} />
      <p style={{ position: 'absolute', left: 'calc(75% + 102.5px)', top: '2955px', margin: 0, fontWeight: 700, fontSize: '80px', lineHeight: '50px', color: 'rgba(255,255,255,0.5)', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>3</p>
      <p style={{ position: 'absolute', left: 'calc(75% + 110.5px)', top: '3022px', margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: '50px', color: 'white', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>Activate Sync</p>
      <p style={{ position: 'absolute', left: 'calc(66.67% + 270px)', top: '3082px', width: '438px', margin: 0, fontSize: '25px', lineHeight: '30px', color: 'rgba(255,255,255,0.8)', textAlign: 'center', transform: 'translateX(-50%)', wordBreak: 'break-word' }}>Enable workflows and watch HubSpot update automatically.</p>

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
