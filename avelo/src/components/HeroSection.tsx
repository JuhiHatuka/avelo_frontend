const imgImage9 = "https://www.figma.com/api/mcp/asset/15e21f8f-0c12-4569-bf2f-24d256289949";
const imgImage10 = "https://www.figma.com/api/mcp/asset/93457128-c2f4-473c-8076-50c956421549";
const imgImage11 = "https://www.figma.com/api/mcp/asset/8f244611-29fc-431b-bfb2-f56bfdb8dc53";
const imgImage12 = "https://www.figma.com/api/mcp/asset/8631b604-8454-492d-b913-923b6d8e0f63";
const imgImage7 = "https://www.figma.com/api/mcp/asset/7d961e44-22aa-46d6-b844-d91ae6c593ce";

export default function HeroSection() {
  return (
    <>
      {/* Left green accent line */}
      <div className="absolute h-[200px] left-0 top-[468px] w-[10px]">
        <div className="absolute inset-[-153%_-3100%_-157%_-3100%] bg-[#32d851] rounded-full" />
      </div>
      {/* Right green accent line */}
      <div className="absolute h-[200px] left-[1910px] top-[468px] w-[10px]">
        <div className="absolute inset-[-153%_-3100%_-157%_-3100%] bg-[#32d851] rounded-full" />
      </div>

      {/* Title */}
      <div
        id="hero-title"
        className="[word-break:break-word] absolute font-bold leading-[0] left-[504px] top-[242px] w-[971px]"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        <p className="leading-[normal] mb-0 text-[#0f0f0d] text-[100px]">Grow your buisness</p>
        <p className="leading-[normal] text-[#0f0f0d] text-[100px]">on WhatsApp</p>
      </div>

      {/* Body text */}
      <p
        id="hero-body"
        className="[word-break:break-word] absolute font-normal leading-[40px] left-[615px] top-[544px] w-[750px] text-[25px] text-[#0f0f0d] text-center"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        Start with WhatsApp and seamlessly extend to every channel your customers love. Centralize your communications from one powerful, unified inbox.
      </p>

      {/* CTA "Book a Demo" */}
      <button
        id="btn-book-demo"
        className="gsap-btn absolute left-[621px] top-[738px] w-[324px] h-[76px] rounded-[30px] bg-[#32d851] shadow-[0px_4px_3px_0px_#32d851] border-none p-0 cursor-pointer overflow-visible"
        style={{ WebkitAppearance: 'none' }}
      >
        <div className="absolute inset-[2px] bg-[#0f0f0d] rounded-[28px] shadow-[0px_4px_20px_0px_#32d851] flex items-center justify-center">
          <span className="font-bold text-[20px] text-white whitespace-nowrap" style={{ fontFamily: 'Inter, sans-serif' }}>
            Book a Demo
          </span>
        </div>
      </button>

      {/* CTA "Request a Quote" */}
      <button
        id="btn-request-quote"
        className="gsap-btn absolute left-[1035px] top-[738px] w-[324px] h-[76px] rounded-[30px] border-none p-0 cursor-pointer overflow-visible"
        style={{ background: 'linear-gradient(103.92deg, rgb(50,216,81) 2.93%, rgba(47,211,78,0.76) 100.74%)', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)', WebkitAppearance: 'none' }}
      >
        <div className="absolute inset-[2px] rounded-[28px] flex items-center justify-center" style={{ background: 'linear-gradient(97.03deg, rgb(50,216,81) 1.35%, rgb(42,184,69) 102.75%)', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }}>
          <span className="font-bold text-[20px] text-white whitespace-nowrap" style={{ fontFamily: 'Inter, sans-serif' }}>
            Request a Quote
          </span>
        </div>
      </button>

      {/* Divider line */}
      <div id="hero-divider" className="absolute left-[245px] top-[937px] w-[1414px] h-[1px] bg-[#d9d9d9]" />

      {/* Trusted by text */}
      <p
        id="hero-trusted"
        className="[word-break:break-word] absolute font-medium leading-[normal] left-[654px] top-[974px] text-[20px] text-[#0f0f0d] whitespace-nowrap"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        TRUSTED BY 10.000+ BUSINESSES
      </p>

      {/* Partner logos — infinite marquee conveyor belt */}
      <div id="logo-marquee-wrap" style={{ position: 'absolute', left: '245px', top: '1048px', width: '1414px', height: '80px', overflow: 'hidden' }}>
        <div id="logo-marquee-track" style={{ display: 'flex', alignItems: 'flex-end', height: '100%', width: 'max-content' }}>
          {[0, 1].map((set) => (
            <div key={set} style={{ display: 'flex', alignItems: 'flex-end', flexShrink: 0 }}>
              <div style={{ position: 'relative', width: '203px', height: '54px', overflow: 'hidden', flexShrink: 0, marginRight: '100px' }}>
                <img alt="IndGo" style={{ position: 'absolute', height: '405.8%', left: '-4.23%', maxWidth: 'none', top: '-157.97%', width: '107.69%' }} src={imgImage9} />
              </div>
              <div style={{ position: 'relative', width: '141px', height: '54px', overflow: 'hidden', flexShrink: 0, marginRight: '124px' }}>
                <img alt="Adani" style={{ position: 'absolute', height: '211.86%', left: '-17.22%', maxWidth: 'none', top: '-56.65%', width: '133.33%' }} src={imgImage10} />
              </div>
              <div style={{ position: 'relative', width: '185px', height: '57px', overflow: 'hidden', flexShrink: 0, marginRight: '150px' }}>
                <img alt="Vivo" style={{ position: 'absolute', height: '182.39%', left: '0', maxWidth: 'none', top: '-40.26%', width: '99.87%' }} src={imgImage11} />
              </div>
              <div style={{ position: 'relative', width: '130px', height: '66px', overflow: 'hidden', flexShrink: 0, marginRight: '225px' }}>
                <img alt="Shiv" style={{ position: 'absolute', height: '195.12%', left: '0', maxWidth: 'none', top: '-48.17%', width: '100%' }} src={imgImage12} />
              </div>
              <div style={{ position: 'relative', width: '74px', height: '75px', overflow: 'hidden', flexShrink: 0, marginRight: '100px' }}>
                <img alt="" style={{ position: 'absolute', height: '133.15%', left: '-154.24%', maxWidth: 'none', top: '-17.06%', width: '271.19%' }} src={imgImage7} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
