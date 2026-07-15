const imgEllipse97 = "/figma-assets/OmnichannelSection/Ellipse97.png";
const imgEllipse96 = "/figma-assets/OmnichannelSection/Ellipse96.png";
const imgEllipse95 = "/figma-assets/OmnichannelSection/Ellipse95.png";
const imgImage13 = "/figma-assets/OmnichannelSection/Image13.png";
const imgImage16 = "/figma-assets/OmnichannelSection/Image16.png";
const imgImage17 = "/figma-assets/OmnichannelSection/Image17.png";
const imgImage19 = "/figma-assets/OmnichannelSection/Image19.png";
const imgImage18 = "/figma-assets/OmnichannelSection/Image18.png";
const imgImage20 = "/figma-assets/OmnichannelSection/Image20.svg";
const imgImage21 = "/figma-assets/OmnichannelSection/Image21.png";
const imgImage22 = "/figma-assets/OmnichannelSection/Image22.png";
const imgEllipse91 = "/figma-assets/OmnichannelSection/Ellipse91.png";
const imgEllipse92 = "/figma-assets/OmnichannelSection/Ellipse92.png";
const imgEllipse94 = "/figma-assets/OmnichannelSection/Ellipse94.png";
const imgLine2 = "/figma-assets/OmnichannelSection/Line2.svg";
const imgLine3 = "/figma-assets/OmnichannelSection/Line3.svg";
const imgLine6 = "/figma-assets/OmnichannelSection/Line6.svg";
const imgLine7 = "/figma-assets/OmnichannelSection/Line7.svg";
const imgLine8 = "/figma-assets/OmnichannelSection/Line8.svg";
const imgLine4 = "/figma-assets/OmnichannelSection/Line4.svg";
const imgLine5 = "/figma-assets/OmnichannelSection/Line5.svg";

export default function OmnichannelSection() {
  return (
    <div className="bg-white relative size-full">
      <div id="gsap-omni-title" className="-translate-x-1/2 [word-break:break-word] absolute font-bold leading-[0] left-[calc(8.33%+800.5px)] text-[0px] text-center top-[117px] whitespace-nowrap" style={{ fontFamily: 'Inter, sans-serif' }}>
        <p className="leading-[110px] mb-0 text-[#0f0f0d] text-[100px]">WhatsApp at the core.</p>
        <p className="leading-[110px] text-[#32d851] text-[100px]">Conversations everywhere.</p>
      </div>
      <button
        id="btn-learn-integration"
        className="gsap-btn absolute left-[calc(33.33%+99px)] top-[567px] w-[408px] h-[76px] rounded-[30px] bg-[#32d851] shadow-[0px_4px_3px_0px_#32d851] border-none p-0 cursor-pointer overflow-visible"
        style={{ WebkitAppearance: 'none' }}
      >
        <div className="absolute inset-[2px_3px] bg-[#0f0f0d] rounded-[28px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25),0px_4px_20px_0px_#32d851] flex items-center justify-center">
          <span className="font-bold text-[20px] text-white whitespace-nowrap" style={{ fontFamily: 'Inter, sans-serif' }}>
            Learn more about Intergration
          </span>
        </div>
      </button>
      <p id="gsap-omni-body" className="-translate-x-1/2 [word-break:break-word] absolute font-normal leading-[40px] left-[calc(16.67%+640px)] text-[#0f0f0d] text-[25px] text-center top-[382px] w-[1114px]" style={{ fontFamily: 'Inter, sans-serif' }}>
        Start with WhatsApp and seamlessly extend to every channel your customers love. Centralize your communications by managing website chat, Instagram DMs, Facebook Messenger, SMS, and voice calls from one powerful, unified inbox. Never miss a message again.
      </p>
      <div className="absolute h-[200px] left-[calc(100%-36px)] top-[207px] w-[10px]">
        <div className="absolute inset-0 overflow-visible flex items-center justify-center">
          <img alt="" className="max-w-none object-contain" style={{ width: '100%', height: '100%' }} src={imgEllipse91} />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(8.33%+210.38px)] size-[1181.231px] top-[1007.38px]">
        <div className="-rotate-90 flex-none">
          <div className="relative size-[1181.231px]">
            <div className="absolute inset-0 overflow-visible flex items-center justify-center">
              <img alt="" className="max-w-none object-contain" style={{ width: '100%', height: '100%' }} src={imgEllipse92} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[calc(8.33%+103px)] size-[1396px] top-[900px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse94} />
      </div>
      <div className="absolute left-[calc(25%+64px)] size-[840px] top-[1208px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="840" src={imgEllipse97} width="840" />
      </div>
      <div className="absolute left-[calc(33.33%+34px)] size-[580px] top-[1338px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="580" src={imgEllipse96} width="580" />
      </div>
      <div className="absolute left-[calc(33.33%+164px)] size-[320px] top-[1468px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="320" src={imgEllipse95} width="320" />
      </div>
      {/* Orbit wrapper — rotates around center (961px, 1598px); icons counter-rotate to stay upright */}
      <div id="meta-orbit-wrapper" style={{ position: 'absolute', top: 0, left: 0, width: '1920px', height: '2623px', pointerEvents: 'none' }}>
        {/* Connecting lines */}
        <div className="absolute flex h-[66.634px] items-center justify-center left-[calc(16.67%+155px)] top-[1662px] w-[333.407px]">
          <div className="flex-none rotate-[-11.3deg]">
            <div className="h-0 relative w-[340px]">
              <div className="absolute inset-[-16px_0_-16px_-4.71%] flex items-center justify-center">
                <img alt="" className="max-w-none object-contain" style={{ width: '100%', height: '100%' }} src={imgLine2} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[210.215px] items-center justify-center left-[calc(25%+84px)] top-[1324px] w-[267.226px]">
          <div className="flex-none rotate-[38.19deg]">
            <div className="h-0 relative w-[340px]">
              <div className="absolute inset-[-16px_0_-16px_-4.71%] flex items-center justify-center">
                <img alt="" className="max-w-none object-contain" style={{ width: '100%', height: '100%' }} src={imgLine3} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[62.642px] items-center justify-center left-[calc(58.33%-7px)] top-[1664px] w-[334.18px]">
          <div className="flex-none rotate-[-169.38deg]">
            <div className="h-0 relative w-[340px]">
              <div className="absolute inset-[-16px_0_-16px_-4.71%] flex items-center justify-center">
                <img alt="" className="max-w-none object-contain" style={{ width: '100%', height: '100%' }} src={imgLine6} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[306.682px] items-center justify-center left-[calc(33.33%+102px)] top-[1762px] w-[146.786px]">
          <div className="flex-none rotate-[-64.42deg]">
            <div className="h-0 relative w-[340px]">
              <div className="absolute inset-[-16px_0_-16px_-4.71%] flex items-center justify-center">
                <img alt="" className="max-w-none object-contain" style={{ width: '100%', height: '100%' }} src={imgLine7} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[277.263px] items-center justify-center left-[calc(50%+60px)] top-[1776px] w-[196.787px]">
          <div className="flex-none rotate-[-125.37deg]">
            <div className="h-0 relative w-[340px]">
              <div className="absolute inset-[-16px_0_-16px_-4.71%] flex items-center justify-center">
                <img alt="" className="max-w-none object-contain" style={{ width: '100%', height: '100%' }} src={imgLine8} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[340px] items-center justify-center left-[calc(50%+4px)] top-[1128px] w-0">
          <div className="flex-none rotate-90">
            <div className="h-0 relative w-[340px]">
              <div className="absolute inset-[-16px_0_-16px_-4.71%] flex items-center justify-center">
                <img alt="" className="max-w-none object-contain" style={{ width: '100%', height: '100%' }} src={imgLine4} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[210.215px] items-center justify-center left-[calc(58.33%-24px)] top-[1326px] w-[267.226px]">
          <div className="-scale-y-100 flex-none rotate-[141.81deg]">
            <div className="h-0 relative w-[340px]">
              <div className="absolute inset-[-16px_0_-16px_-4.71%] flex items-center justify-center">
                <img alt="" className="max-w-none object-contain" style={{ width: '100%', height: '100%' }} src={imgLine5} />
              </div>
            </div>
          </div>
        </div>
        {/* Platform icons — outer div orbits, inner div counter-rotates to stay upright */}
        <div className="absolute h-[187px] left-[calc(41.67%+96px)] top-[1534px] w-[136px]">
          <div className="meta-orbit-icon-inner" style={{ position: 'absolute', inset: 0 }}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
              <img alt="" className="max-w-none object-contain" style={{ width: '100%', height: '100%' }} src={imgImage13} />
            </div>
          </div>
        </div>
        <div className="absolute h-[102px] left-[calc(8.33%+175px)] top-[1724px] w-[95px]">
          <div className="meta-orbit-icon-inner" style={{ position: 'absolute', inset: 0 }}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
              <img alt="" className="max-w-none object-contain" style={{ width: '100%', height: '100%' }} src={imgImage16} />
            </div>
          </div>
        </div>
        <div className="absolute h-[88px] left-[calc(41.67%+97px)] top-[985px] w-[126px]">
          <div className="meta-orbit-icon-inner" style={{ position: 'absolute', inset: 0 }}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
              <img alt="" className="max-w-none object-contain" style={{ width: '100%', height: '100%' }} src={imgImage17} />
            </div>
          </div>
        </div>
        <div className="absolute left-[calc(58.33%+107px)] size-[87px] top-[2080px]">
          <div className="meta-orbit-icon-inner" style={{ position: 'absolute', inset: 0 }}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
              <img alt="" className="max-w-none object-contain" style={{ width: '100%', height: '100%' }} src={imgImage19} />
            </div>
          </div>
        </div>
        <div className="absolute left-[calc(25%+184px)] size-[90px] top-[2110px]">
          <div className="meta-orbit-icon-inner" style={{ position: 'absolute', inset: 0 }}>
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage18} />
          </div>
        </div>
        <div className="absolute h-[102px] left-[calc(66.67%+72px)] top-[1247px] w-[181px]">
          <div className="meta-orbit-icon-inner" style={{ position: 'absolute', inset: 0 }}>
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="102" src={imgImage20} width="181" />
          </div>
        </div>
        <div className="absolute h-[100px] left-[calc(75%+39px)] top-[1688px] w-[104px]">
          <div className="meta-orbit-icon-inner" style={{ position: 'absolute', inset: 0 }}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
              <img alt="" className="max-w-none object-contain" style={{ width: '100%', height: '100%' }} src={imgImage21} />
            </div>
          </div>
        </div>
        <div className="absolute left-[calc(16.67%+144px)] size-[80px] top-[1232px]">
          <div className="meta-orbit-icon-inner" style={{ position: 'absolute', inset: 0 }}>
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage22} />
          </div>
        </div>
      </div>
    </div>
  );
}
