'use client';
import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

const imgImage9 = "https://www.figma.com/api/mcp/asset/d9464ab7-8a44-4234-ae22-f169605e85ed";
const imgImage10 = "https://www.figma.com/api/mcp/asset/4d82f61b-a06f-49b8-a341-3ceba8a0e2df";
const imgImage11 = "https://www.figma.com/api/mcp/asset/4df2d921-4245-416c-bc8f-357c43816b7f";
const imgImage12 = "https://www.figma.com/api/mcp/asset/2beb4bf1-e480-406a-9e5c-a54fd3502f46";
const imgImage13 = "https://www.figma.com/api/mcp/asset/1d29e820-ba54-4f70-ad80-e18582cf8990";
const imgImage24 = "https://www.figma.com/api/mcp/asset/d364233c-d1c7-4858-9863-0fb50bc565f0";
const imgImage25 = "https://www.figma.com/api/mcp/asset/5bbbe911-e974-4e41-8ef7-05dbc7f97b5c";
const imgImage23 = "https://www.figma.com/api/mcp/asset/6c78f0df-45cc-4499-8364-d1268bb8abe5";
const imgImage78 = "https://www.figma.com/api/mcp/asset/07b13724-1c2f-42c0-93a9-b7eb4469a22d";
const imgRectangle187 = "https://www.figma.com/api/mcp/asset/385aae8a-3b55-42b8-ba65-e9bd6c358d5b";
const imgRectangle190 = "https://www.figma.com/api/mcp/asset/a134bdad-f9b5-4ba8-8066-aab7c90532af";
const imgImage70 = "https://www.figma.com/api/mcp/asset/b5fd7d16-0b54-4795-9bb7-9c29a8a1d3a1";
const imgImage74 = "https://www.figma.com/api/mcp/asset/494e023e-d558-4ec8-932b-8aa020fb6978";
const imgGroup1000003156 = "https://www.figma.com/api/mcp/asset/8132728e-b856-429d-96a0-e482043fcc33";
const imgEllipse90 = "https://www.figma.com/api/mcp/asset/49826682-d7e4-4f3c-b15f-8bfa2ebe0986";
const imgLine1 = "https://www.figma.com/api/mcp/asset/cfc0d4fa-e71f-4655-8497-b7d6a824a8af";
const imgEllipse93 = "https://www.figma.com/api/mcp/asset/53956111-0fe3-4c89-b1be-97500e02f25e";
const imgLine13 = "https://www.figma.com/api/mcp/asset/539fc615-36b5-48f4-9d23-ed0dc1b965c3";
const imgLine14 = "https://www.figma.com/api/mcp/asset/496513bf-2515-453a-ae7f-4727bae2610f";
const imgEllipse96 = "https://www.figma.com/api/mcp/asset/1621233a-e6ec-4c6a-b35a-2cb559d924eb";
const imgEllipse3156 = "https://www.figma.com/api/mcp/asset/3401b669-42ac-4f78-8a14-c58ff1a42910";
const imgEllipse3155 = "https://www.figma.com/api/mcp/asset/d2b2c894-d5b4-47a4-9905-f0d3be69c169";
const imgLine16 = "https://www.figma.com/api/mcp/asset/682880ff-76bc-480f-9e3a-252c7c986bb9";
const imgEllipse3178 = "https://www.figma.com/api/mcp/asset/4e8a6dce-e817-4146-a597-4633135ebe77";
const imgGroup1000003158 = "https://www.figma.com/api/mcp/asset/10b030ed-5504-4580-8a11-32f093771dd6";

const FAQ_ITEMS = [
  {
    q: "What is the Official WhatsApp Business API?",
    a: "The Official WhatsApp Business API (Cloud API) is a Meta-approved solution that enables businesses to send and receive WhatsApp messages at scale. It provides multi-agent access, automation, broadcast messaging, chatbots, and real-time webhook integrations — with zero risk of account bans.",
    top: 9462, closedH: 350, br: 20,
    circleLeft: 'calc(83.33% - 55px)', iconLeft: 'calc(83.33% - 33px)', circleTopOff: 24, iconTopOff: 47,
  },
  {
    q: "How do I get WhatsApp Business API?",
    a: "Simply contact Avelo to get started. We handle the complete setup — Meta Business verification, phone number registration, and API credentials. Most businesses go live within 24-48 hours.",
    top: 9882, closedH: 150, br: 30,
    circleLeft: 'calc(83.33% - 63px)', iconLeft: 'calc(83.33% - 41px)', circleTopOff: 42, iconTopOff: 65,
  },
  {
    q: "How much does WhatsApp API cost?",
    a: "Meta's WhatsApp API access is free. You pay per-conversation charges to Meta plus Avelo's platform subscription starting from ₹2,499/month with full pricing transparency.",
    top: 10072, closedH: 150, br: 30,
    circleLeft: 'calc(83.33% - 63px)', iconLeft: 'calc(83.33% - 41px)', circleTopOff: 42, iconTopOff: 65,
  },
  {
    q: "Can I keep my existing WhatsApp number when switching to WhatsApp API?",
    a: "Yes! Avelo migrates your existing WhatsApp number to the API seamlessly, without losing contacts, with minimal downtime.",
    top: 10263, closedH: 188, br: 30,
    circleLeft: 'calc(83.33% - 63px)', iconLeft: 'calc(83.33% - 41px)', circleTopOff: 41, iconTopOff: 64,
  },
  {
    q: "How long does Green Tick verification take?",
    a: "Meta's Green Tick verification typically takes 7-14 business days once you submit all required documents. Avelo provides end-to-end assistance with a 95%+ success rate.",
    top: 10492, closedH: 150, br: 30,
    circleLeft: 'calc(83.33% - 63px)', iconLeft: 'calc(83.33% - 41px)', circleTopOff: 42, iconTopOff: 65,
  },
  {
    q: "Is there a message limit on WhatsApp API?",
    a: "WhatsApp API uses a tier-based system: Tier 1 starts at 1,000 unique conversations/day and automatically scales up to unlimited based on your messaging quality rating.",
    top: 10683, closedH: 150, br: 30,
    circleLeft: 'calc(83.33% - 63px)', iconLeft: 'calc(83.33% - 41px)', circleTopOff: 42, iconTopOff: 65,
  },
  {
    q: "Will I lose chats if I migrate to WhatsApp API?",
    a: "No. Your existing WhatsApp chats remain on the consumer app. Avelo migrates your number to the API and all new API messages maintain full history going forward.",
    top: 10874, closedH: 150, br: 30,
    circleLeft: 'calc(83.33% - 63px)', iconLeft: 'calc(83.33% - 41px)', circleTopOff: 42, iconTopOff: 65,
  },
  {
    q: "What's the difference between WhatsApp Business App and WhatsApp API?",
    a: "The WhatsApp Business App supports up to 5 devices with no automation or broadcasting. The API enables unlimited agents, full automation, broadcast campaigns, chatbots, and deep CRM integrations.",
    top: 11065, closedH: 188, br: 30,
    circleLeft: 'calc(83.33% - 63px)', iconLeft: 'calc(83.33% - 41px)', circleTopOff: 41, iconTopOff: 64,
  },
  {
    q: "Do I need a developer to use WhatsApp API?",
    a: "No developers needed! Avelo provides a complete no-code platform with a visual campaign builder, drag-and-drop chatbot creator, and team inbox — zero code required.",
    top: 11294, closedH: 150, br: 30,
    circleLeft: 'calc(83.33% - 63px)', iconLeft: 'calc(83.33% - 41px)', circleTopOff: 42, iconTopOff: 65,
  },
  {
    q: "Can a small business use WhatsApp API?",
    a: "Absolutely! Small businesses benefit greatly — automate responses, run targeted broadcast campaigns, and provide professional multi-agent support to delight every customer.",
    top: 11485, closedH: 150, br: 30,
    circleLeft: 'calc(83.33% - 63px)', iconLeft: 'calc(83.33% - 41px)', circleTopOff: 42, iconTopOff: 65,
  },
  {
    q: "What are the best alternatives to Wati?",
    a: "Top Wati alternatives include Avelo (best AI features and Indian pricing), Interakt, AiSensy, and Zoko. Avelo stands out with superior AI capabilities and dedicated onboarding support.",
    top: 11676, closedH: 150, br: 30,
    circleLeft: 'calc(83.33% - 63px)', iconLeft: 'calc(83.33% - 41px)', circleTopOff: 42, iconTopOff: 65,
  },
  {
    q: "What are the best alternatives to Interakt?",
    a: "Top Interakt alternatives: Avelo, Wati, AiSensy, and Respond.io. Avelo offers more advanced AI features, better pricing transparency, and significantly higher message throughput.",
    top: 11867, closedH: 150, br: 30,
    circleLeft: 'calc(83.33% - 63px)', iconLeft: 'calc(83.33% - 41px)', circleTopOff: 42, iconTopOff: 65,
  },
];

export default function ProductAPISection() {
  const [openFaq, setOpenFaq] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Set item 0 open immediately on mount
  useEffect(() => {
    if (contentRefs.current[0]) gsap.set(contentRefs.current[0], { height: 239 });
  }, []);

  // Animate FAQ open/close with GSAP
  useEffect(() => {
    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const content = contentRefs.current[idx];
      if (idx === openFaq) {
        gsap.to(card, { height: 350, duration: 0.4, ease: 'power3.out', overwrite: true });
        if (content) gsap.to(content, { height: 239, duration: 0.4, ease: 'power3.out', overwrite: true });
      } else {
        gsap.to(card, { height: FAQ_ITEMS[idx].closedH, duration: 0.4, ease: 'power3.out', overwrite: true });
        if (content) gsap.to(content, { height: 0, duration: 0.4, ease: 'power3.out', overwrite: true });
      }
    });
  }, [openFaq]);

  return (
    <>
      {/* ── Hero background overlay ── */}
      <div className="absolute bg-[rgba(255,255,255,0.1)] h-[1076px] left-0 top-[124px] w-[1920px]" />

      {/* ── Floating dashboard cards visual ── */}
      <div id="prod-globe" className="absolute h-[388.713px] left-[calc(33.33%+121px)] top-[502px] w-[398px]">
        <div className="absolute inset-[-30.1%_-49.25%_-31.97%_-56.78%]">
          <img alt="" className="block max-w-none size-full" src={imgGroup1000003156} />
        </div>
      </div>

      {/* ── Hero title ── */}
      <p id="prod-hero-title" className="[word-break:break-word] absolute font-['Inter:Bold'] font-bold leading-[0] left-[120px] not-italic text-[#0f0f0d] text-[0px] top-[193px] w-[877px]">
        <span className="leading-[120px] text-[100px]">Official </span>
        <span className="leading-[120px] text-[#32d851] text-[100px]">WhatsApp </span>
        <span className="leading-[120px] text-[100px] text-black">API</span>
      </p>

      {/* ── Hero subtitle ── */}
      <p id="prod-hero-subtitle" className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold h-[69px] leading-[120px] left-[120px] not-italic text-[25px] text-[rgba(15,15,13,0.8)] top-[397px] w-[408px]">
        Enterprise-Grade Infrastructure
      </p>

      {/* ── Hero description (right column) ── */}
      <p id="prod-hero-desc" className="-translate-x-full [word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[normal] left-[calc(50%+840px)] not-italic text-[25px] text-[rgba(15,15,13,0.7)] text-right top-[212px] w-[750px]">
        Scale your business with the secure and Official WhatsApp Business API. Automate your sales and support workflows, launch high-converting marketing campaigns, and handle unlimited messaging volume with enterprise-grade reliability. As an Official Meta Business Partner, Avelo provides direct access to the WhatsApp Cloud API infrastructure with full assistance for your Verified Green Tick application to build instant trust with every customer interaction.
      </p>

      {/* ── CTA: Book a Demo ── */}
      <button id="prod-btn-book-demo" className="gsap-btn absolute contents" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
        <div className="absolute bg-[#32d851] h-[76px] left-[135px] rounded-[30px] shadow-[0px_4px_3px_0px_#32d851] top-[651px] w-[324px]" />
        <div className="absolute bg-[#0f0f0d] h-[72px] left-[137px] rounded-[30px] shadow-[0px_4px_20px_0px_#32d851] top-[653px] w-[320px]" />
        <p className="[word-break:break-word] absolute font-['Inter:Bold'] font-bold leading-[normal] left-[233px] not-italic text-[20px] text-white top-[677px] whitespace-nowrap">
          Book a Demo
        </p>
      </button>

      {/* ── CTA: Request a Quote ── */}
      <button className="gsap-btn absolute contents" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
        <div className="absolute h-[76px] left-[calc(75%+19px)] rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[651px] w-[324px]" style={{ backgroundImage: 'linear-gradient(103.92deg, rgb(50,216,81) 2.93%, rgba(47,211,78,0.76) 100.74%)' }} />
        <div className="absolute h-[72px] left-[calc(75%+21px)] rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[653px] w-[320px]" style={{ backgroundImage: 'linear-gradient(97.03deg, rgb(50,216,81) 1.35%, rgb(42,184,69) 102.75%)' }} />
        <p className="[word-break:break-word] absolute font-['Inter:Bold'] font-bold leading-[normal] left-[calc(83.33%-60px)] not-italic text-[20px] text-white top-[677px] whitespace-nowrap">
          Request a Quote
        </p>
      </button>

      {/* ── Trusted by text ── */}
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[normal] left-[calc(25%+549px)] not-italic text-[#b7b7b7] text-[25px] text-center top-[974px] w-[750px]">
        TRUSTED BY 10.000+ BUSINESSES
      </p>

      {/* ── Divider line ── */}
      <div className="absolute h-0 left-[calc(8.33%+85px)] top-[937px] w-[1414.043px]">
        <div className="absolute inset-[-2px_0_0_0]">
          <img alt="" className="block max-w-none size-full" src={imgLine1} />
        </div>
      </div>

      {/* ── Trusted logos ── */}
      <div className="gsap-prod-logo absolute h-[75px] left-[calc(91.67%-53.39px)] top-[1048px] w-[73.648px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[133.15%] left-[-154.24%] max-w-none top-[-17.06%] w-[271.19%]" src={imgImage9} />
        </div>
      </div>
      <div className="absolute left-[calc(91.67%+20px)] size-[10px] top-[1027px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse93} />
      </div>
      <div className="gsap-prod-logo absolute h-[53.893px] left-[calc(16.67%+128px)] top-[1069.23px] w-[203.076px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[405.8%] left-[-4.23%] max-w-none top-[-157.97%] w-[107.69%]" src={imgImage10} />
        </div>
      </div>
      <div className="gsap-prod-logo absolute h-[53.893px] left-[calc(33.33%+111.21px)] top-[1069.23px] w-[140.591px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[211.86%] left-[-17.22%] max-w-none top-[-56.65%] w-[133.33%]" src={imgImage11} />
        </div>
      </div>
      <div className="gsap-prod-logo absolute h-[57.016px] left-[calc(50%+56.2px)] top-[1062.28px] w-[185.116px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[182.39%] left-0 max-w-none top-[-40.26%] w-[99.87%]" src={imgImage12} />
        </div>
      </div>
      <div className="gsap-prod-logo absolute h-[66.344px] left-[calc(66.67%+59px)] top-[1062px] w-[129.451px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[195.12%] left-0 max-w-none top-[-48.17%] w-full" src={imgImage13} />
        </div>
      </div>

      {/* ── Left accent ellipse ── */}
      <div className="absolute h-[200px] left-0 top-[468px] w-[10px]">
        <div className="absolute inset-[-153%_-3100%_-157%_-3100%]">
          <img alt="" className="block max-w-none size-full" src={imgEllipse90} />
        </div>
      </div>

      {/* ── Mini floating dashboard cards (ROI, Cost, Leads) ── */}
      <div className="gsap-prod-icon absolute bg-white h-[66px] left-[calc(33.33%+144px)] rounded-[12px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[800px] w-[68px]" />
      <div className="gsap-prod-icon absolute bg-white h-[66px] left-[calc(33.33%+111px)] rounded-[12px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[570px] w-[68px]" />
      <div className="gsap-prod-icon absolute bg-white h-[66px] left-[calc(58.33%+9px)] rounded-[12px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[629px] w-[68px]" />
      <div className="gsap-prod-card absolute bg-white border border-[#ccc] border-solid h-[70px] left-[calc(58.33%-22px)] rounded-[12px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[777px] w-[235px]" />
      <div className="gsap-prod-card absolute bg-white border border-[#ccc] border-solid h-[70px] left-[calc(25%+118px)] rounded-[12px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[668px] w-[235px]" />
      <div className="gsap-prod-card absolute bg-white border border-[#ccc] border-solid h-[70px] left-[calc(50%+68px)] rounded-[12px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[509px] w-[235px]" />
      <div className="absolute h-[45px] left-[calc(33.33%+155px)] top-[810px] w-[46px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-[-18.66%] max-w-none size-[138.06%] top-[-19.4%]" src={imgImage24} />
        </div>
      </div>
      <div className="absolute left-[calc(33.33%+117px)] size-[55px] top-[575px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-full left-[-99.41%] max-w-none top-0 w-[199.53%]" src={imgImage9} />
        </div>
      </div>
      <div className="absolute h-[44px] left-[calc(58.33%+20px)] top-[640px] w-[46px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[218.8%] left-[-231.28%] max-w-none top-[-5.98%] w-[637.04%]" src={imgImage25} />
        </div>
      </div>
      <div className="absolute h-[16px] left-[calc(50%+81px)] top-[519px] w-[23px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[222.22%] left-[-29.89%] max-w-none top-[-59.26%] w-[154.84%]" src={imgImage23} />
        </div>
      </div>
      <div className="absolute h-[16px] left-[calc(58.33%-6px)] top-[789px] w-[23px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[222.22%] left-[-29.89%] max-w-none top-[-59.26%] w-[154.84%]" src={imgImage23} />
        </div>
      </div>
      <div className="absolute h-[16px] left-[calc(25%+131px)] top-[676px] w-[23px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[222.22%] left-[-29.89%] max-w-none top-[-59.26%] w-[154.84%]" src={imgImage23} />
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[normal] left-[calc(25%+159px)] not-italic text-[12px] text-black top-[676px] whitespace-nowrap">ROI</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[normal] left-[calc(58.33%+24px)] not-italic text-[12px] text-black top-[790px] whitespace-nowrap">Cost</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[normal] left-[calc(50%+110px)] not-italic text-[12px] text-black top-[519px] whitespace-nowrap">Leads</p>
      <div className="absolute bg-[#dcfce7] h-[14px] left-[calc(33.33%+140px)] rounded-[2px] top-[679px] w-[39px]" />
      <div className="absolute bg-[#dcfce7] h-[14px] left-[calc(66.67%+1px)] rounded-[2px] top-[789px] w-[39px]" />
      <div className="absolute bg-[#dcfce7] h-[14px] left-[calc(58.33%+87px)] rounded-[2px] top-[519px] w-[39px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold h-[8px] leading-[normal] left-[calc(33.33%+148px)] not-italic text-[#005529] text-[8px] top-[681px] w-[24px]">$ 1.24</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold h-[8px] leading-[normal] left-[calc(66.67%+8px)] not-italic text-[#005529] text-[8px] top-[791px] w-[25px]">$ 8.42</p>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold h-[8px] leading-[normal] left-[calc(58.33%+94px)] not-italic text-[#005529] text-[8px] top-[521px] w-[25px]">$ 8.42</p>
      <div className="absolute flex h-[44.394px] items-center justify-center left-[calc(25%+164px)] top-[688px] w-[124.695px]">
        <div className="flex-none rotate-[-16.01deg]">
          <div className="h-[9.773px] relative w-[126.921px]">
            <div className="absolute inset-[-10.23%_-0.79%]">
              <img alt="" className="block max-w-none size-full" src={imgLine13} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[40.589px] items-center justify-center left-[calc(58.33%+49px)] top-[795px] w-[94.711px]">
        <div className="flex-none rotate-[-14.38deg]">
          <div className="h-[18.012px] relative w-[93.157px]">
            <div className="absolute inset-[-4.13%_-0.8%_-4.12%_-0.8%]">
              <img alt="" className="block max-w-none size-full" src={imgLine14} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[40.589px] items-center justify-center left-[calc(58.33%-25px)] top-[525px] w-[94.711px]">
        <div className="flex-none rotate-[-14.38deg]">
          <div className="h-[18.012px] relative w-[93.157px]">
            <div className="absolute inset-[-4.13%_-0.8%_-4.12%_-0.8%]">
              <img alt="" className="block max-w-none size-full" src={imgLine14} />
            </div>
          </div>
        </div>
      </div>

      {/* ── Stat cards ── */}
      {/* 99.99% Uptime */}
      <div className="gsap-stat-card absolute contents left-[121px] top-[1368px]">
        <div className="absolute h-[484.478px] left-[121px] rounded-[35px] top-[1368px] w-[360px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[35px] size-full" src={imgRectangle187} />
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Bold'] font-bold h-[130.746px] justify-center leading-[0] left-[301px] not-italic text-[color:var(--white,white)] text-[55px] text-center top-[1631.28px] tracking-[-1.1px] w-[297.313px]">
          <p className="leading-[1.32] mb-0">99.99%</p>
          <p className="leading-[1.32]">Uptime</p>
        </div>
      </div>
      {/* 100+ Countries */}
      <div className="gsap-stat-card absolute contents left-[calc(75%+1px)] top-[1311px]">
        <div className="absolute bg-gradient-to-b from-[#26714a] h-[541px] left-[calc(75%+1px)] rounded-[35px] to-[#0f0f0f] top-[1311px] via-[62.5%] via-[rgba(19,99,58,0.9)] w-[360px]" />
        <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] left-[calc(75%+181px)] not-italic text-[#fbf5dd] text-[55px] text-center top-[1634px] tracking-[-1.1px] w-[278px]">
          <p className="leading-[1.32] mb-0">100+</p>
          <p className="leading-[1.32]">Countries</p>
        </div>
      </div>
      {/* 10,000+ Businesses */}
      <div className="gsap-stat-card absolute contents left-[calc(50%+41px)] top-[1452px]">
        <div className="absolute flex h-[400px] items-center justify-center left-[calc(50%+41px)] top-[1452px] w-[360px]">
          <div className="flex-none rotate-180">
            <div className="h-[400px] relative rounded-[35px] w-[360px]">
              <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[35px] size-full" src={imgRectangle190} />
            </div>
          </div>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Bold'] font-bold h-[203.721px] justify-center leading-[0] left-[calc(50%+217.75px)] not-italic text-[55px] text-[color:var(--white,white)] text-center top-[1686.88px] tracking-[-1.1px] w-[303.256px]">
          <p className="leading-[1.32] mb-0">10,000+</p>
          <p className="leading-[1.32]">Businesses Served</p>
        </div>
      </div>
      {/* 500/sec Throughput */}
      <div className="gsap-stat-card absolute contents left-[calc(25%+81px)] top-[1384px]">
        <div className="absolute bg-[#f6f2e9] h-[468px] left-[calc(25%+81px)] rounded-[35px] top-[1384px] w-[360px]" />
        <div className="absolute flex h-[388.418px] items-center justify-center left-[calc(25%+94.47px)] top-[1559px] w-[332.886px]">
          <div className="flex-none rotate-[39.36deg] scale-y-99 skew-x-[5.89deg]">
            <div className="h-[302.135px] relative w-[215.045px]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse96} />
            </div>
          </div>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] left-[calc(25%+268.5px)] not-italic text-[55px] text-[color:var(--black,black)] text-center top-[1618px] tracking-[-1.1px] w-[317px]">
          <p className="leading-[1.32] mb-0">500/sec</p>
          <p className="leading-[1.32]">Throughput</p>
        </div>
      </div>

      {/* ── Section 1: Scale Without Limits ── */}
      <div style={{ position: 'absolute', top: '2050px', left: '120px', width: '1680px', display: 'flex', alignItems: 'center', gap: '80px' }}>
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div style={{ position: 'absolute', bottom: '-40px', left: '50%', transform: 'translateX(-50%)', width: '506px', height: '80px', background: 'radial-gradient(ellipse at center, rgba(50,216,81,0.5) 0%, transparent 70%)', filter: 'blur(25px)', zIndex: 0, pointerEvents: 'none' }} />
          <div className="gsap-section-img" style={{ position: 'relative', width: '631px', height: '352px', borderRadius: '50px', overflow: 'hidden', zIndex: 1, boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }}>
            <img alt="" style={{ position: 'absolute', height: '100%', left: '-4.14%', maxWidth: 'none', top: 0, width: '107.52%', pointerEvents: 'none' }} src={imgImage70} />
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '80px', lineHeight: '1.32', letterSpacing: '-1.6px', color: '#000', marginBottom: '40px', wordBreak: 'break-word' }}>
            <p style={{ margin: 0 }}>
              <span>Scale Without Limits with Official </span>
              <span style={{ color: '#32d851' }}>WhatsApp Business API</span>
            </p>
          </div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '25px', color: '#000', letterSpacing: '-0.5px' }}>
            <p style={{ margin: 0, lineHeight: '1.32' }}>
              <span>Seamlessly handle millions of messages per day. Our robust cloud infrastructure </span>
              <span style={{ fontWeight: 600 }}>automatically scales </span>
              <span>to meet your high-volume campaign demands without any drop in performance. Whether you&apos;re sending </span>
              <span style={{ fontWeight: 600 }}>100 or 100,000 messages</span>
              <span>, the </span>
              <span style={{ fontWeight: 600 }}>Official WhatsApp API delivers every single one with enterprise-grade reliability.</span>
              <span> Unlike unofficial solutions that risk account bans, </span>
              <span style={{ fontWeight: 600 }}>our direct Meta partnership ensures your business number stays safe and compliant</span>
              <span>.</span>
            </p>
          </div>
        </div>
      </div>

      {/* ── Section 2: Get Verified Green Tick Badge ── */}
      <div style={{ position: 'absolute', top: '3400px', left: '120px', width: '1680px', display: 'flex', alignItems: 'center', gap: '80px' }}>
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div style={{ position: 'absolute', bottom: '-40px', left: '50%', transform: 'translateX(-50%)', width: '663px', height: '80px', background: 'radial-gradient(ellipse at center, rgba(50,216,81,0.5) 0%, transparent 70%)', filter: 'blur(25px)', zIndex: 0, pointerEvents: 'none' }} />
          <div className="gsap-section-img" style={{ position: 'relative', width: '830px', borderRadius: '60px', overflow: 'hidden', zIndex: 1 }}>
            <img alt="" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '60px', pointerEvents: 'none' }} src="/product-images/green-tick-dashboard.PNG" />
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '80px', lineHeight: '1.32', letterSpacing: '-1.6px', color: '#000', marginBottom: '40px', wordBreak: 'break-word' }}>
            <p style={{ margin: 0 }}>
              <span>Get Your Verified </span>
              <span style={{ color: '#32d851' }}>Green Tick Badge</span>
            </p>
          </div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '25px', color: '#000', letterSpacing: '-0.5px' }}>
            <p style={{ margin: 0, lineHeight: '1.32' }}>
              <span>Build instant credibility with the official green tick verification badge next to your business name. Avelo provides end-to-end assistance with </span>
              <span style={{ fontWeight: 600 }}>Meta&apos;s verification process</span>
              <span> — from documentation preparation to submission and follow-up. A verified badge increases message open rates by </span>
              <span style={{ fontWeight: 700 }}>up to 35%</span>
              <span> and dramatically improves customer trust. Our team has successfully helped over </span>
              <span style={{ fontWeight: 600 }}>2,000 businesses</span>
              <span> get verified.</span>
            </p>
          </div>
        </div>
      </div>

      {/* ── Section 3: Rich Media Messaging ── */}
      <div style={{ position: 'absolute', top: '4650px', left: '120px', width: '1680px', display: 'flex', alignItems: 'center', gap: '80px' }}>
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div style={{ position: 'absolute', bottom: '-40px', left: '50%', transform: 'translateX(-50%)', width: '663px', height: '80px', background: 'radial-gradient(ellipse at center, rgba(50,216,81,0.5) 0%, transparent 70%)', filter: 'blur(25px)', zIndex: 0, pointerEvents: 'none' }} />
          <div className="gsap-section-img" style={{ position: 'relative', width: '830px', borderRadius: '60px', overflow: 'hidden', zIndex: 1 }}>
            <img alt="" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '60px', pointerEvents: 'none' }} src="/product-images/rich-media-messaging.PNG" />
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '80px', lineHeight: '1.32', letterSpacing: '-1.6px', color: '#000', marginBottom: '40px', wordBreak: 'break-word' }}>
            <p style={{ margin: 0 }}>Rich Media Messaging &amp; Interactive Templates</p>
          </div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '25px', color: '#000', letterSpacing: '-0.5px' }}>
            <p style={{ margin: 0, lineHeight: '1.32' }}>
              <span style={{ fontWeight: 600 }}>Go beyond plain text</span>
              <span>. Send images, videos, documents, location pins, and interactive button messages that drive action. Create </span>
              <span style={{ fontWeight: 600 }}>pre-approved message templates with quick-reply buttons, call-to-action URLs, and dynamic variables</span>
              <span> for personalized outreach at scale. Our template </span>
              <span style={{ fontWeight: 600 }}>approval rate is 95%+</span>
              <span> thanks to our compliance expertise.</span>
            </p>
          </div>
        </div>
      </div>

      {/* ── Section 4: Official vs Unofficial ── */}
      <div style={{ position: 'absolute', top: '5900px', left: '120px', width: '1680px', display: 'flex', alignItems: 'center', gap: '80px' }}>
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div style={{ position: 'absolute', bottom: '-40px', left: '50%', transform: 'translateX(-50%)', width: '663px', height: '80px', background: 'radial-gradient(ellipse at center, rgba(50,216,81,0.5) 0%, transparent 70%)', filter: 'blur(25px)', zIndex: 0, pointerEvents: 'none' }} />
          <div className="gsap-section-img" style={{ position: 'relative', width: '830px', borderRadius: '60px', overflow: 'hidden', zIndex: 1 }}>
            <img alt="" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '60px', pointerEvents: 'none' }} src="/product-images/official-vs-unofficial.PNG" />
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '80px', lineHeight: '1.32', letterSpacing: '-1.6px', color: '#000', marginBottom: '40px', wordBreak: 'break-word' }}>
            <p style={{ margin: 0 }}>Official WhatsApp API vs Unofficial Solutions</p>
          </div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '25px', color: '#000', letterSpacing: '-0.5px', lineHeight: '1.32' }}>
            <p style={{ margin: '0 0 16px' }}>Why choose the Official WhatsApp Business API over grey-route providers?</p>
            <p style={{ margin: '0 0 16px' }}>Official API: No risk of account bans, guaranteed message delivery, green tick eligible, Meta-compliant, scales to unlimited volume, webhook support for real-time events.</p>
            <p style={{ margin: '0 0 16px' }}>Unofficial solutions: Risk of permanent bans, unreliable delivery, no verification possible, violates Meta ToS, limited throughput, no official support.</p>
            <p style={{ margin: 0, fontWeight: 600 }}>Avelo exclusively uses the Official WhatsApp Cloud API — your business is always safe and compliant.</p>
          </div>
        </div>
      </div>

      {/* ── Section 5: Use Cases ── */}
      <div style={{ position: 'absolute', top: '7150px', left: '120px', width: '1680px', display: 'flex', alignItems: 'center', gap: '80px' }}>
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div style={{ position: 'absolute', bottom: '-40px', left: '50%', transform: 'translateX(-50%)', width: '663px', height: '80px', background: 'radial-gradient(ellipse at center, rgba(50,216,81,0.5) 0%, transparent 70%)', filter: 'blur(25px)', zIndex: 0, pointerEvents: 'none' }} />
          <div className="gsap-section-img" style={{ position: 'relative', width: '830px', borderRadius: '60px', overflow: 'hidden', zIndex: 1 }}>
            <img alt="" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '60px', pointerEvents: 'none' }} src="/product-images/use-cases-dashboard.PNG" />
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '80px', lineHeight: '1.32', letterSpacing: '-1.6px', color: '#000', marginBottom: '40px', wordBreak: 'break-word' }}>
            <p style={{ margin: 0 }}>Use Cases: Who Benefits from Official WhatsApp API?</p>
          </div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '25px', color: '#000', letterSpacing: '-0.5px', lineHeight: '1.32' }}>
            <p style={{ margin: '0 0 10px' }}><span style={{ fontWeight: 600 }}>E-Commerce:</span> Abandoned cart recovery, order confirmations, shipping updates, and COD verification.</p>
            <p style={{ margin: '0 0 10px' }}><span style={{ fontWeight: 600 }}>Healthcare:</span> Appointment reminders, prescription notifications, and patient follow-ups.</p>
            <p style={{ margin: '0 0 10px' }}><span style={{ fontWeight: 600 }}>Education:</span> Admission updates, fee reminders, exam schedules, and parent communication.</p>
            <p style={{ margin: '0 0 10px' }}><span style={{ fontWeight: 600 }}>Real Estate:</span> Property alerts, site visit scheduling, and document sharing.</p>
            <p style={{ margin: '0 0 10px' }}><span style={{ fontWeight: 600 }}>Finance:</span> Transaction alerts, KYC reminders, and loan status updates.</p>
            <p style={{ margin: 0 }}><span style={{ fontWeight: 600 }}>Travel:</span> Booking confirmations, itinerary updates, and check-in reminders.</p>
          </div>
        </div>
      </div>

      {/* ── FAQ Section ── */}
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] left-[calc(16.67%+657px)] not-italic text-[80px] text-black text-center top-[9217px] tracking-[-1.6px] w-[1104px]">
        <p className="leading-[1.32]">Frequently Asked Questions about Official WhatsApp API</p>
      </div>

      {/* ── FAQ Items ── */}
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openFaq === idx;
        const qTopOff = item.closedH === 350 ? 36 : 54;
        return (
          <div key={idx} style={{ position: 'absolute', top: `${item.top}px`, left: 'calc(8.33% + 101px)', width: '1398px', zIndex: 10 }}>
            {/* Card background — GSAP controls height */}
            <div
              ref={(el) => { cardRefs.current[idx] = el; }}
              style={{
                position: 'absolute', top: 0, left: 0, width: '1398px', height: `${item.closedH}px`,
                backgroundColor: 'white', border: '1px solid #999', borderRadius: `${item.br}px`,
                boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)',
              }}
            />
            {/* Question button */}
            <button
              onClick={() => setOpenFaq(isOpen ? -1 : idx)}
              style={{ position: 'absolute', top: `${qTopOff}px`, left: '64px', width: '952px', background: 'none', border: 'none', cursor: 'pointer', padding: 0, textAlign: 'left', zIndex: 1 }}
            >
              <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '35px', color: '#000', lineHeight: 'normal', margin: 0 }}>
                {item.q}
              </p>
            </button>
            {/* Circle icon */}
            <div style={{ position: 'absolute', top: `${item.circleTopOff}px`, left: item.circleLeft, width: '65px', height: '65px', pointerEvents: 'none', zIndex: 1 }}>
              <div style={{ position: 'absolute', inset: '0 -6.15% -12.31% -6.15%' }}>
                <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse3178} />
              </div>
            </div>
            {/* + when closed / × when open */}
            <button
              onClick={() => setOpenFaq(isOpen ? -1 : idx)}
              style={{ position: 'absolute', top: `${item.iconTopOff}px`, left: item.iconLeft, width: '22px', height: '23px', background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1 }}
              aria-label={isOpen ? 'Close' : 'Open'}
            >
              {isOpen ? (
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <line x1="3" y1="3" x2="19" y2="19" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                  <line x1="19" y1="3" x2="3" y2="19" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              ) : (
                <div style={{ position: 'absolute', inset: '-7.26% 0 0 0' }}>
                  <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgGroup1000003158} />
                </div>
              )}
            </button>
            {/* Content area — always rendered, GSAP animates height via overflow:hidden */}
            <div
              ref={(el) => { contentRefs.current[idx] = el; }}
              style={{ position: 'absolute', top: '111px', left: 0, width: '1398px', height: 0, overflow: 'hidden', zIndex: 1 }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, width: '1398px', height: 0 }}>
                <div style={{ position: 'absolute', inset: '-1px 0 0 0' }}>
                  <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgLine16} />
                </div>
              </div>
              <p style={{ position: 'absolute', top: '19px', left: '64px', width: '1100px', fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '22px', color: '#333', lineHeight: '1.5', margin: 0 }}>
                {item.a}
              </p>
            </div>
          </div>
        );
      })}
    </>
  );
}
