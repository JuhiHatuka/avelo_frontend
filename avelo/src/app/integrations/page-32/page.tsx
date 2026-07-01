import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import IntegrationPageAnimations from '@/components/IntegrationPageAnimations';

const F = 'Inter, sans-serif';
const STEP_BG = 'linear-gradient(115.7deg, rgb(0,85,41) 0.54%, rgb(0,136,66) 49.73%, rgb(0,187,90) 98.93%)';
const CTA2_OUT = 'linear-gradient(103.92deg, rgb(50,216,81) 2.93%, rgba(47,211,78,0.76) 100.74%)';
const CTA2_IN  = 'linear-gradient(97.03deg, rgb(50,216,81) 1.35%, rgb(42,184,69) 102.75%)';

const imgGroup1000003156 = "https://www.figma.com/api/mcp/asset/ba7d5026-0c58-48bf-8026-75e83f232eb4";
const imgEllipse90 = "https://www.figma.com/api/mcp/asset/f1308e6c-d9e0-43aa-bd8b-c7f729066eed";
const imgLine1 = "https://www.figma.com/api/mcp/asset/06f63a08-5918-4778-b31d-9bdbc74c61f2";
const imgEllipse93 = "https://www.figma.com/api/mcp/asset/729d6ed5-04cf-4a7e-9388-95357041afdf";
const imgEllipse94 = "https://www.figma.com/api/mcp/asset/2ec7c04e-c5cf-4dd6-b4c6-3838cc492718";
const imgImage7 = "https://www.figma.com/api/mcp/asset/1bf3c448-0700-4045-b8af-598856a29ebf";
const imgImage9 = "https://www.figma.com/api/mcp/asset/816120c1-9448-4b38-960c-dfecd0be932f";
const imgImage10 = "https://www.figma.com/api/mcp/asset/755ce401-61e1-4703-87eb-9fcb8c7a12fd";
const imgImage11 = "https://www.figma.com/api/mcp/asset/5da819de-707e-4a0c-8cd7-f58956562a31";
const imgImage13 = "https://www.figma.com/api/mcp/asset/76cc3eab-eb57-42bd-9f84-62b0ccf5e712";
const imgImage91 = "https://www.figma.com/api/mcp/asset/e9fe730a-b7c4-455c-b253-010d00bd8227";
const imgGroup1000003140 = "https://www.figma.com/api/mcp/asset/85d50285-a0f1-4e4d-9b43-51169cb7b605";
const imgArrow1 = "https://www.figma.com/api/mcp/asset/5922ba95-4a67-4dd5-b18b-ac36f32299e0";
const imgArrow2 = "https://www.figma.com/api/mcp/asset/e91acd0c-21dd-46f0-b6bd-504393c781d4";
const imgVector = "https://www.figma.com/api/mcp/asset/5dd3579a-60f6-4a88-90c0-a50d391f90ad";
const imgVector1 = "https://www.figma.com/api/mcp/asset/f40d64f9-b79f-42bf-af2e-791bd4fc7e63";
const imgArrow13 = "https://www.figma.com/api/mcp/asset/3ad84ff6-737c-4e71-8bac-7d15762af7b2";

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
      <div id="int-title" style={{ position: 'absolute', left: '120px', top: '193px', width: '850px', fontWeight: 700, fontSize: '100px', lineHeight: 0, color: '#0f0f0d', wordBreak: 'break-word' }}>
        <p style={{ lineHeight: '100px', marginBottom: 0 }}>WhatsApp +</p>
        <p style={{ lineHeight: '100px', color: '#0f9d58', margin: 0 }}>Google Sheets</p>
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
        Use Google Sheets as your CRM with our WhatsApp integration. Broadcast messages to contacts in any sheet, collect responses back into rows, and run bulk operations — no code required.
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

      {/* Google Sheets logo box */}
      <div id="int-brand-logo-box" className="gsap-int-icon-box" style={{ position: 'absolute', left: 'calc(58.33% + 8px)', top: '631px', width: '120px', height: '120px', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }} />
      <div style={{ position: 'absolute', left: 'calc(58.33% + 25.5px)', top: '648px', width: '85px', height: '85px', overflow: 'hidden' }}>
        <img alt="" style={{ position: 'absolute', inset: 0, maxWidth: 'none', objectFit: 'cover', width: '100%', height: '100%' }} src={imgImage91} />
      </div>

      {/* Why integrate heading (wide 1280px) */}
      <div id="int-why-heading" style={{ position: 'absolute', left: 'calc(8.33% + 792px)', top: '1335.5px', width: '1280px', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
        <p style={{ margin: 0, fontWeight: 700, fontSize: '80px', lineHeight: 1.32, color: '#000', letterSpacing: '-1.6px' }}>Why integrate Google Sheets?</p>
      </div>

      <p style={{ position: 'absolute', left: 'calc(25% + 923px)', top: '1395px', width: '851px', margin: 0, fontSize: '25px', color: '#000', textAlign: 'right', transform: 'translateX(-100%)', wordBreak: 'break-word' }}>
        Unlock the full potential of your stack by connecting your favorite tools.
      </p>

      {/* Feature card 1 — Sheet to WhatsApp Broadcasting (arrows) */}
      <div className="gsap-int-feature-card" style={{ position: 'absolute', left: '125px', top: '1465px', width: '499px', height: '577px' }}>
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
        <div style={{ position: 'absolute', top: '63.26%', right: '13.63%', bottom: '20.8%', left: '13.43%', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: 1.32, color: '#32d851', letterSpacing: '-0.7px' }}>Sheet to WhatsApp Broadcasting</p>
        </div>
      </div>

      {/* Feature card 2 — WhatsApp to Sheet Data Collection (Vector1) */}
      <div className="gsap-int-feature-card" style={{ position: 'absolute', left: 'calc(33.33% + 74px)', top: '1465px', width: '499px', height: '577px' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'white', border: '1px solid #ccc', borderRadius: '24px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }} />
        <div style={{ position: 'absolute', top: '19.93%', right: '30.06%', bottom: '42.63%', left: '26.65%' }}>
          <img alt="" style={{ position: 'absolute', display: 'block', inset: 0, maxWidth: 'none', width: '100%', height: '100%' }} src={imgVector1} />
        </div>
        <div style={{ position: 'absolute', top: '63.26%', right: '13.63%', bottom: '20.8%', left: '13.43%', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: 1.32, color: '#32d851', letterSpacing: '-0.7px' }}>WhatsApp to Sheet Data Collection</p>
        </div>
      </div>

      {/* Feature card 3 — Bulk Operations (Vector) */}
      <div className="gsap-int-feature-card" style={{ position: 'absolute', left: 'calc(66.67% + 18px)', top: '1465px', width: '499px', height: '577px' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'white', border: '1px solid #ccc', borderRadius: '24px', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }} />
        <div style={{ position: 'absolute', top: '14.21%', right: '25.62%', bottom: '46.61%', left: '25.65%' }}>
          <img alt="" style={{ position: 'absolute', display: 'block', inset: 0, maxWidth: 'none', width: '100%', height: '100%' }} src={imgVector} />
        </div>
        <div style={{ position: 'absolute', top: '67.24%', right: '13.63%', bottom: '24.78%', left: '13.43%', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: 1.32, color: '#32d851', letterSpacing: '-0.7px' }}>Bulk Operations</p>
        </div>
      </div>

      {/* Transform heading */}
      <p id="int-transform-heading" style={{ position: 'absolute', left: 'calc(8.33% + 792px)', top: '2179px', width: '1400px', margin: 0, fontWeight: 700, fontSize: '50px', lineHeight: '50px', color: '#000', textAlign: 'center', transform: 'translateX(-50%)' }}>Transform your workflow with Google Sheets</p>

      {/* Dark benefit cards */}
      <div className="gsap-int-dark-card" style={{ position: 'absolute', left: '120px', top: '2272px', width: '408.016px', height: '415px' }}>
        <div style={{ position: 'absolute', top: '-4.8%', right: '-6.57%', bottom: '-9.41%', left: '-9.76%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgGroup1000003140} />
        </div>
      </div>
      <p style={{ position: 'absolute', left: '149px', top: '2533px', width: '308px', margin: 0, fontWeight: 700, fontSize: '50px', lineHeight: '50px', color: 'rgba(255,255,255,0.8)', wordBreak: 'break-word' }}>No CRM required</p>

      <div className="gsap-int-dark-card" style={{ position: 'absolute', left: 'calc(33.33% + 108.02px)', top: '2272px', width: '408.016px', height: '415px' }}>
        <div style={{ position: 'absolute', top: '-4.8%', right: '-6.57%', bottom: '-9.41%', left: '-9.76%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgGroup1000003140} />
        </div>
      </div>
      <p style={{ position: 'absolute', left: 'calc(33.33% + 128px)', top: '2533px', width: '308px', margin: 0, fontWeight: 700, fontSize: '50px', lineHeight: '50px', color: 'rgba(255,255,255,0.8)', wordBreak: 'break-word' }}>Easy to use for anyone</p>

      <div className="gsap-int-dark-card" style={{ position: 'absolute', left: 'calc(75% - 63.97px)', top: '2272px', width: '408.016px', height: '415px' }}>
        <div style={{ position: 'absolute', top: '-4.8%', right: '-6.57%', bottom: '-9.41%', left: '-9.76%' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgGroup1000003140} />
        </div>
      </div>
      <p style={{ position: 'absolute', left: 'calc(75% - 34px)', top: '2483px', width: '308px', margin: 0, fontWeight: 700, fontSize: '50px', lineHeight: '50px', color: 'rgba(255,255,255,0.8)', wordBreak: 'break-word' }}>Powerful batch processing</p>

      {/* How it works */}
      <p id="int-how-heading" style={{ position: 'absolute', left: 'calc(8.33% + 792px)', top: '2819px', width: '1400px', margin: 0, fontWeight: 700, fontSize: '50px', lineHeight: '50px', color: '#000', textAlign: 'center', transform: 'translateX(-50%)' }}>How it works</p>

      {/* Step 1 */}
      <div className="gsap-int-step" style={{ position: 'absolute', left: '120px', top: '2922px', width: '500px', height: '250px', borderRadius: '12px', backgroundImage: STEP_BG }} />
      <p style={{ position: 'absolute', left: 'calc(8.33% + 202px)', top: '2955px', margin: 0, fontWeight: 700, fontSize: '80px', lineHeight: '50px', color: 'rgba(255,255,255,0.5)', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>1</p>
      <p style={{ position: 'absolute', left: '370px', top: '3022px', margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: '50px', color: 'white', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>Connect</p>
      <p style={{ position: 'absolute', left: '370px', top: '3081px', width: '342px', margin: 0, fontSize: '25px', lineHeight: '30px', color: 'rgba(255,255,255,0.8)', textAlign: 'center', transform: 'translateX(-50%)', wordBreak: 'break-word' }}>Authorize your Google account and connect your Sheets.</p>

      {/* Step 2 */}
      <div className="gsap-int-step" style={{ position: 'absolute', left: 'calc(33.33% + 70px)', top: '2922px', width: '500px', height: '250px', borderRadius: '12px', backgroundImage: STEP_BG }} />
      <p style={{ position: 'absolute', left: 'calc(41.67% + 152.5px)', top: '2955px', margin: 0, fontWeight: 700, fontSize: '80px', lineHeight: '50px', color: 'rgba(255,255,255,0.5)', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>2</p>
      <p style={{ position: 'absolute', left: 'calc(41.67% + 160.5px)', top: '3022px', margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: '50px', color: 'white', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>Select Sheet</p>
      <p style={{ position: 'absolute', left: 'calc(33.33% + 320px)', top: '3082px', width: '438px', margin: 0, fontSize: '25px', lineHeight: '30px', color: 'rgba(255,255,255,0.8)', textAlign: 'center', transform: 'translateX(-50%)', wordBreak: 'break-word' }}>Pick the spreadsheet and tab you want to use as your contact list.</p>

      {/* Step 3 */}
      <div className="gsap-int-step" style={{ position: 'absolute', left: 'calc(66.67% + 20px)', top: '2922px', width: '500px', height: '250px', borderRadius: '12px', backgroundImage: STEP_BG }} />
      <p style={{ position: 'absolute', left: 'calc(75% + 102.5px)', top: '2955px', margin: 0, fontWeight: 700, fontSize: '80px', lineHeight: '50px', color: 'rgba(255,255,255,0.5)', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>3</p>
      <p style={{ position: 'absolute', left: 'calc(75% + 110.5px)', top: '3022px', margin: 0, fontWeight: 700, fontSize: '35px', lineHeight: '50px', color: 'white', textAlign: 'center', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>Map Columns</p>
      <p style={{ position: 'absolute', left: 'calc(66.67% + 270px)', top: '3082px', width: '438px', margin: 0, fontSize: '25px', lineHeight: '30px', color: 'rgba(255,255,255,0.8)', textAlign: 'center', transform: 'translateX(-50%)', wordBreak: 'break-word' }}>Map phone number and message columns, then launch your broadcast.</p>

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
