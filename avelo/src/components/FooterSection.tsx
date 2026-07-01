const linkStyle = {
  display: 'block',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: 0,
  margin: 0,
  textAlign: 'left' as const,
  fontFamily: 'Inter, sans-serif',
  fontWeight: 400,
  fontSize: '25px',
  lineHeight: 'normal',
  color: 'white',
  whiteSpace: 'pre-wrap' as const,
};

const headingStyle = {
  fontFamily: 'Inter, sans-serif',
  fontWeight: 600,
  fontSize: '25px',
  lineHeight: 'normal',
  color: '#32d851',
};

const colStyle: React.CSSProperties = {
  position: 'absolute',
  fontFamily: 'Inter, sans-serif',
  fontWeight: 400,
  fontSize: 0,
  color: 'white',
  whiteSpace: 'pre-wrap',
};

import React from 'react';

export default function FooterSection() {
  return (
    <div className="relative size-full">
      {/* Black background */}
      <div className="absolute bg-black h-[847px] left-0 rounded-[24px] top-0 w-[1680px]" />

      {/* "Grow Better with Avelo today" */}
      <div className="[word-break:break-word] absolute font-bold h-[341px] leading-[0] left-[125px] text-[0px] text-white top-[206px] w-[610px] whitespace-pre-wrap" style={{ fontFamily: 'Inter, sans-serif' }}>
        <p className="leading-[normal] mb-0 text-[100px]">{`Grow Better `}</p>
        <p className="mb-0 text-[100px]">
          <span className="leading-[normal]">{`with `}</span>
          <span className="leading-[normal] text-[#32d851]">Avelo</span>
          <span className="leading-[normal]">{` `}</span>
        </p>
        <p className="leading-[normal] mb-0 text-[100px]">today</p>
        <p className="leading-[normal] text-[100px]">​</p>
      </div>

      {/* Solutions column */}
      <div style={{ ...colStyle, left: '848px', top: '77px', width: '270px', height: '209px' }}>
        <p style={headingStyle}>Solutions</p>
        <p style={{ fontSize: '25px', lineHeight: 'normal', margin: 0 }}>​</p>
        <button className="gsap-btn" style={linkStyle}>Sales</button>
        <button className="gsap-btn" style={linkStyle}>Support</button>
        <button className="gsap-btn" style={linkStyle}>Education</button>
        <button className="gsap-btn" style={linkStyle}>Marketing</button>
        <button className="gsap-btn" style={linkStyle}>E- commerce</button>
      </div>

      {/* Integrations column */}
      <div style={{ ...colStyle, left: '848px', top: '386px', width: '270px', height: '290px' }}>
        <p style={headingStyle}>Integrations</p>
        <p style={{ fontSize: '25px', lineHeight: 'normal', margin: 0 }}>​</p>
        <button className="gsap-btn" style={linkStyle}>Zapier</button>
        <button className="gsap-btn" style={linkStyle}>Shopify</button>
        <button className="gsap-btn" style={linkStyle}>HubSpot</button>
        <button className="gsap-btn" style={linkStyle}>Piperdrive</button>
        <button className="gsap-btn" style={linkStyle}>Zoho CRM</button>
        <button className="gsap-btn" style={linkStyle}>Salesforce</button>
        <button className="gsap-btn" style={linkStyle}>Google Sheets</button>
        <button className="gsap-btn" style={linkStyle}>Woo Commerce</button>
      </div>

      {/* Company column */}
      <div style={{ ...colStyle, left: '1138px', top: '77px', width: '270px', height: '186px' }}>
        <p style={headingStyle}>Company</p>
        <p style={{ fontSize: '25px', lineHeight: 'normal', margin: 0 }}>​</p>
        <button className="gsap-btn" style={linkStyle}>About Us</button>
        <button className="gsap-btn" style={linkStyle}>Careers</button>
        <button className="gsap-btn" style={linkStyle}>Branding</button>
        <button className="gsap-btn" style={linkStyle}>{`Terms & Privacy`}</button>
      </div>

      {/* Customers column */}
      <div style={{ ...colStyle, left: '1140px', top: '386px', width: '216px', height: '209px' }}>
        <p style={headingStyle}>Customers</p>
        <p style={{ fontSize: '25px', lineHeight: 'normal', margin: 0 }}>​</p>
        <button className="gsap-btn" style={linkStyle}>Reviews</button>
        <button className="gsap-btn" style={linkStyle}>Case Studies</button>
        <button className="gsap-btn" style={linkStyle}>Customer Stories</button>
      </div>

      {/* Partner column */}
      <div style={{ ...colStyle, left: '1140px', top: '616px', width: '270px', height: '119px' }}>
        <p style={headingStyle}>Partner</p>
        <p style={{ fontSize: '25px', lineHeight: 'normal', margin: 0 }}>​</p>
        <button className="gsap-btn" style={linkStyle}>Affoliate Program</button>
        <button className="gsap-btn" style={linkStyle}>Become a Partner</button>
      </div>

      {/* Resources column */}
      <div style={{ ...colStyle, left: '1410px', top: '77px', width: '208px', height: '309px' }}>
        <p style={headingStyle}>Resources</p>
        <p style={{ fontSize: '25px', lineHeight: 'normal', margin: 0 }}>​</p>
        <button className="gsap-btn" style={linkStyle}>Blog</button>
        <button className="gsap-btn" style={linkStyle}>Webinars</button>
        <button className="gsap-btn" style={linkStyle}>Mobile App</button>
        <button className="gsap-btn" style={linkStyle}>Community</button>
        <button className="gsap-btn" style={linkStyle}>Help Centre</button>
        <button className="gsap-btn" style={linkStyle}>Developer Docs</button>
        <button className="gsap-btn" style={linkStyle}>{`Ebooks & Guides`}</button>
      </div>

      {/* Free Tools column */}
      <div style={{ ...colStyle, left: '1410px', top: '386px', width: '270px', height: '179px' }}>
        <p style={headingStyle}>Free Tools</p>
        <p style={{ fontSize: '25px', lineHeight: 'normal', margin: 0 }}>​</p>
        <button className="gsap-btn" style={linkStyle}>WhatsApp Link Gen</button>
        <button className="gsap-btn" style={linkStyle}>QR Code Gen</button>
        <button className="gsap-btn" style={linkStyle}>Chat Button Gen</button>
        <button className="gsap-btn" style={linkStyle}>ROI Calculator</button>
      </div>
    </div>
  );
}
