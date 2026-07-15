'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import ResourceToggle from '@/components/ResourceToggle';
import ResourceSelect from '@/components/ResourceSelect';
import ButtonGeneratorAnimations from '@/components/ButtonGeneratorAnimations';

// Assets — Figma node 548:82 (pg 33)
const imgEllipse90 = "/figma-assets/ResourcesButtonGenerator/Ellipse90.png";
const imgEllipse94 = "/figma-assets/ResourcesButtonGenerator/Ellipse94.png";
const imgPreviewComposite = "/figma-assets/ResourcesButtonGenerator/PreviewComposite.png";

const F = 'Inter, sans-serif';

function AccentLine({ left, top, src }: { left: number | string; top: number; src: string }) {
  return (
    <div style={{ position: 'absolute', left, top, width: '10px', height: '200px' }}>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'visible' }}>
        <img alt="" style={{ width: '100%', height: '100%', maxWidth: 'none', objectFit: 'contain' }} src={src} />
      </div>
    </div>
  );
}

function FieldLabel({ left, top, children, align = 'center', width }: { left: number | string; top: number; children: React.ReactNode; align?: 'center' | 'left'; width?: number }) {
  return (
    <p
      style={{
        position: 'absolute',
        left,
        top,
        width,
        transform: align === 'center' ? 'translateX(-50%)' : undefined,
        fontFamily: F,
        fontWeight: 700,
        fontSize: '35px',
        color: align === 'center' ? '#000000' : '#000000',
        whiteSpace: align === 'center' ? 'nowrap' : undefined,
        textAlign: align,
        margin: 0,
      }}
    >
      {children}
    </p>
  );
}

function FieldBox({
  left, top, width, height = 82, children,
}: { left: number | string; top: number; width: number; height?: number; children: React.ReactNode }) {
  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        width,
        height,
        borderRadius: '12px',
        border: '1px solid #ccc',
        backgroundColor: '#ffffff',
        boxShadow: 'inset 0px 4px 2px 0px rgba(0,0,0,0.1)',
        overflow: 'hidden',
      }}
    >
      {children}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  border: 'none',
  outline: 'none',
  background: 'transparent',
  fontFamily: F,
  fontSize: '20px',
  color: '#0f0f0d',
  padding: '0 20px',
  boxSizing: 'border-box',
};

export default function WhatsAppButtonGeneratorPage() {
  const [buttonColour, setButtonColour] = useState('#32d851');
  const [ctaText, setCtaText] = useState('Chat with us');
  const [borderRadius, setBorderRadius] = useState(30);
  const [marginBottom, setMarginBottom] = useState(20);
  const [glassEffect, setGlassEffect] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [fontButton, setFontButton] = useState('Inter');
  const [fontWeight, setFontWeight] = useState('Regular');
  const [fontColour, setFontColour] = useState('#ffffff');
  const [marginRight, setMarginRight] = useState(20);
  const [shadow, setShadow] = useState(true);

  const [brandName, setBrandName] = useState('Avelo');
  const [brandColour, setBrandColour] = useState('#005529');
  const [widgetCtaText, setWidgetCtaText] = useState('Start Chat');
  const [brandTagline, setBrandTagline] = useState('Typically replies within minutes');
  const [brandImageUrl, setBrandImageUrl] = useState('');
  const [defaultMessage, setDefaultMessage] = useState('Hi there! How can we help you today?');
  const [openOnMobile, setOpenOnMobile] = useState(false);
  const [openByDefault, setOpenByDefault] = useState(false);

  const snippet = `<script>
  window.aveloChatButton = {
    phone: "${phoneNumber}",
    buttonColour: "${buttonColour}",
    ctaText: "${ctaText}",
    borderRadius: ${borderRadius},
    marginBottom: ${marginBottom},
    marginRight: ${marginRight},
    glassEffect: ${glassEffect},
    fontButton: "${fontButton}",
    fontWeight: "${fontWeight}",
    fontColour: "${fontColour}",
    shadow: ${shadow},
    brandName: "${brandName}",
    brandColour: "${brandColour}",
    widgetCtaText: "${widgetCtaText}",
    brandTagline: "${brandTagline}",
    brandImageUrl: "${brandImageUrl}",
    defaultMessage: "${defaultMessage}",
    openOnMobile: ${openOnMobile},
    openByDefault: ${openByDefault}
  };
</script>
<script src="https://cdn.avelo.app/chat-button.js" async></script>`;

  const copySnippet = () => {
    navigator.clipboard?.writeText(snippet);
  };

  return (
    <div style={{ width: '1920px', height: '4951px', position: 'relative', backgroundColor: '#ffffff', overflow: 'hidden' }}>
      {/* Native colour-input swatch is tiny by default in every browser; the visible
          swatch is rendered separately (.rc-color-swatch, sized to match Figma exactly)
          while the native input stays full-size and fully transparent so the entire
          field remains an easy, large hit area for opening the colour picker. */}
      <style>{`
        .rc-color-picker { opacity: 0; }
        .rc-color-picker::-webkit-color-swatch-wrapper { padding: 0; }
        .rc-color-picker::-webkit-color-swatch { border: none; }
        .rc-color-picker::-moz-color-swatch { border: none; }
      `}</style>
      <Navbar />

      {/* Hero */}
      <p
        id="bg-hero-title"
        style={{ position: 'absolute', left: 'calc(16.67% + 640px)', top: '249px', width: '1126px', transform: 'translateX(-50%)', textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: '100px', lineHeight: '100px', color: '#0f0f0d', margin: 0 }}
      >
        WhatsApp Chat Button Generator
      </p>
      <p
        id="bg-hero-subtitle"
        style={{ position: 'absolute', left: 'calc(25% + 494.5px)', top: '486px', width: '721px', transform: 'translateX(-50%)', textAlign: 'center', fontFamily: F, fontWeight: 400, fontSize: '25px', color: 'rgba(15,15,13,0.7)', margin: 0 }}
      >
        Design a custom WhatsApp chat widget for your website in seconds.
      </p>

      {/* Accent lines */}
      <AccentLine left={0} top={516} src={imgEllipse90} />
      <AccentLine left={-3} top={2118} src={imgEllipse90} />
      <AccentLine left={0} top={3735} src={imgEllipse90} />
      <AccentLine left="calc(100% - 10px)" top={489} src={imgEllipse94} />
      <AccentLine left="calc(100% - 13px)" top={2091} src={imgEllipse94} />
      <AccentLine left="calc(100% - 10px)" top={3708} src={imgEllipse94} />

      {/* Card 1 — Live preview */}
      <div className="gsap-bg-card" style={{ position: 'absolute', left: '120px', top: '616px', width: '1680px', height: '1393px', borderRadius: '20px', border: '1px solid #ccc', backgroundColor: '#ffffff', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }} />
      <p style={{ position: 'absolute', left: 'calc(25% + 480px)', top: '716px', width: '690px', transform: 'translateX(-50%)', textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: '35px', color: 'rgba(15,15,13,0.6)', margin: 0 }}>
        YOUR DESIGN WILL APPEAR HERE
      </p>

      {/* Live preview composite (rendered Figma asset — phone mockup + widget) */}
      <div id="bg-preview-composite" style={{ position: 'absolute', left: '636px', top: '974px', width: '655px', height: '703px' }}>
        <img alt="Chat widget preview" style={{ width: '100%', height: '100%', objectFit: 'contain' }} src={imgPreviewComposite} />
      </div>

      {/* Button Colour */}
      <FieldLabel left="283.5px" top={779}>Button Colour</FieldLabel>
      <FieldBox left={164} top={870} width={364}>
        <input type="color" className="rc-color-picker" value={buttonColour} onChange={(e) => setButtonColour(e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }} />
      </FieldBox>
      <div className="rc-color-swatch" style={{ position: 'absolute', left: '175px', top: '886px', width: '50px', height: '50px', borderRadius: '4px', backgroundColor: buttonColour, pointerEvents: 'none' }} />

      {/* CTA Text */}
      <FieldLabel left="242px" top={1007}>CTA Text</FieldLabel>
      <FieldBox left={164} top={1098} width={364}>
        <input value={ctaText} onChange={(e) => setCtaText(e.target.value)} style={inputStyle} />
      </FieldBox>

      {/* Border Radius */}
      <FieldLabel left="284.5px" top={1235}>Border Radius</FieldLabel>
      <FieldBox left={164} top={1326} width={364}>
        <input type="number" value={borderRadius} onChange={(e) => setBorderRadius(Number(e.target.value))} style={inputStyle} />
      </FieldBox>

      {/* Margin Bottom */}
      <FieldLabel left="290.5px" top={1519}>Margin Bottom</FieldLabel>
      <FieldBox left={164} top={1610} width={364}>
        <input type="number" value={marginBottom} onChange={(e) => setMarginBottom(Number(e.target.value))} style={inputStyle} />
      </FieldBox>

      {/* Glass Effect toggle */}
      <FieldLabel left="286.5px" top={1768}>Glass Effect</FieldLabel>
      <ResourceToggle left={164} top={1858} checked={glassEffect} onChange={setGlassEffect} />

      {/* Phone Number */}
      <FieldLabel left="calc(41.67% + 164px)" top={1768}>Phone Number</FieldLabel>
      <FieldBox left="calc(25% + 185px)" top={1859} width={589}>
        <input type="tel" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder="e.g. 15551234567" style={inputStyle} />
      </FieldBox>

      {/* Font Button */}
      <FieldLabel left="calc(75% + 52px)" top={779}>Font Button</FieldLabel>
      <div
        style={{
          position: 'absolute', left: 'calc(75% - 48px)', top: '870px', width: 364, height: 82, zIndex: 21,
          borderRadius: '12px', border: '1px solid #ccc', backgroundColor: '#ffffff',
          boxShadow: 'inset 0px 4px 2px 0px rgba(0,0,0,0.1)',
        }}
      >
        <ResourceSelect value={fontButton} onChange={setFontButton} options={['Inter', 'Roboto', 'Poppins', 'Arial']} />
      </div>

      {/* Font Weight */}
      <FieldLabel left="calc(75% + 55.5px)" top={1009}>Font Weight</FieldLabel>
      <div
        style={{
          position: 'absolute', left: 'calc(75% - 48px)', top: '1098px', width: 364, height: 82, zIndex: 20,
          borderRadius: '12px', border: '1px solid #ccc', backgroundColor: '#ffffff',
          boxShadow: 'inset 0px 4px 2px 0px rgba(0,0,0,0.1)',
        }}
      >
        <ResourceSelect value={fontWeight} onChange={setFontWeight} options={['Regular', 'Medium', 'Semi Bold', 'Bold']} />
      </div>

      {/* Font Colour */}
      <FieldLabel left="calc(75% + 55.5px)" top={1237}>Font Colour</FieldLabel>
      <FieldBox left="calc(75% - 48px)" top={1326} width={364}>
        <input type="color" className="rc-color-picker" value={fontColour} onChange={(e) => setFontColour(e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }} />
      </FieldBox>
      <div className="rc-color-swatch" style={{ position: 'absolute', left: 'calc(75% - 37px)', top: '1342px', width: '50px', height: '50px', borderRadius: '4px', backgroundColor: fontColour, pointerEvents: 'none' }} />

      {/* Margin Right */}
      <FieldLabel left="calc(75% + 61px)" top={1519}>Margin Right</FieldLabel>
      <FieldBox left="calc(75% - 64px)" top={1609} width={364}>
        <input type="number" value={marginRight} onChange={(e) => setMarginRight(Number(e.target.value))} style={inputStyle} />
      </FieldBox>

      {/* Shadow toggle */}
      <FieldLabel left="calc(75% + 21.5px)" top={1768}>Shadow</FieldLabel>
      <ResourceToggle left="calc(75% - 64px)" top={1858} checked={shadow} onChange={setShadow} />

      {/* Card 2 — Widget configuration */}
      <div className="gsap-bg-card" style={{ position: 'absolute', left: '120px', top: '2201px', width: '1680px', height: '1303px', borderRadius: '20px', border: '1px solid #ccc', backgroundColor: '#ffffff', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }} />
      <p style={{ position: 'absolute', left: 'calc(25% + 480px)', top: '2286px', width: '690px', transform: 'translateX(-50%)', textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: '35px', color: 'rgba(15,15,13,0.6)', margin: 0 }}>
        CHAT WIDGET CONFIGURATION
      </p>

      {/* Brand Name */}
      <FieldLabel left="calc(8.33% + 101px)" top={2465} align="left" width={300}>Brand Name</FieldLabel>
      <FieldBox left="calc(8.33% + 101px)" top={2556} width={550}>
        <input value={brandName} onChange={(e) => setBrandName(e.target.value)} style={inputStyle} />
      </FieldBox>

      {/* Brand Colour */}
      <FieldLabel left="calc(8.33% + 101px)" top={2748} align="left" width={300}>Brand Colour</FieldLabel>
      <FieldBox left="calc(8.33% + 101px)" top={2839} width={550}>
        <input type="color" className="rc-color-picker" value={brandColour} onChange={(e) => setBrandColour(e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }} />
      </FieldBox>
      <div className="rc-color-swatch" style={{ position: 'absolute', left: 'calc(8.33% + 113px)', top: '2849px', width: '65px', height: '65px', borderRadius: '12px', backgroundColor: brandColour, pointerEvents: 'none' }} />

      {/* Widget CTA Text */}
      <FieldLabel left="calc(8.33% + 101px)" top={2985} align="left" width={300}>Widget CTA Text</FieldLabel>
      <FieldBox left="calc(8.33% + 101px)" top={3076} width={550}>
        <input value={widgetCtaText} onChange={(e) => setWidgetCtaText(e.target.value)} style={inputStyle} />
      </FieldBox>

      {/* Open Widget on Mobile toggle */}
      <FieldLabel left="calc(8.33% + 301.5px)" top={3211}>Open Widget on Mobile</FieldLabel>
      <ResourceToggle left="calc(8.33% + 101px)" top={3300} checked={openOnMobile} onChange={setOpenOnMobile} />

      {/* Brand Tagline */}
      <FieldLabel left="calc(58.33% - 11px)" top={2441} align="left" width={300}>Brand Tagline</FieldLabel>
      <FieldBox left="calc(58.33% - 11px)" top={2532} width={550}>
        <input value={brandTagline} onChange={(e) => setBrandTagline(e.target.value)} style={inputStyle} />
      </FieldBox>

      {/* Brand Image URL */}
      <FieldLabel left="calc(58.33% - 11px)" top={2725} align="left" width={300}>Brand Image URL</FieldLabel>
      <FieldBox left="calc(58.33% - 11px)" top={2816} width={550}>
        <input value={brandImageUrl} onChange={(e) => setBrandImageUrl(e.target.value)} placeholder="https://…" style={inputStyle} />
      </FieldBox>

      {/* Default On Screen Message */}
      <FieldLabel left="calc(58.33% - 16px)" top={2976} align="left" width={550}>Default On Screen Messgae</FieldLabel>
      <FieldBox left="calc(58.33% - 11px)" top={3064} width={550}>
        <input value={defaultMessage} onChange={(e) => setDefaultMessage(e.target.value)} style={inputStyle} />
      </FieldBox>

      {/* Open by Default toggle */}
      <FieldLabel left="calc(58.33% + 126.5px)" top={3211}>Open by Default</FieldLabel>
      <ResourceToggle left="calc(58.33% - 11px)" top={3298} checked={openByDefault} onChange={setOpenByDefault} />

      {/* Card 3 — Snippet output */}
      <div className="gsap-bg-card" style={{ position: 'absolute', left: '120px', top: '3615px', width: '1680px', height: '214px', borderRadius: '20px', border: '1px solid #ccc', backgroundColor: '#ffffff', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }} />
      <p style={{ position: 'absolute', left: 'calc(16.67% + 83px)', top: '3708px', fontFamily: F, fontWeight: 700, fontSize: '35px', color: 'rgba(0,0,0,0.8)', margin: 0, whiteSpace: 'nowrap' }}>
        {'</> generated-snippet.html'}
      </p>
      <button
        className="gsap-bg-btn"
        onClick={copySnippet}
        style={{
          position: 'absolute',
          left: 'calc(58.33% + 73px)',
          top: '3684px',
          width: '324px',
          height: '76px',
          borderRadius: '30px',
          border: 'none',
          cursor: 'pointer',
          backgroundImage: 'linear-gradient(97deg, rgb(50,216,81) 1%, rgb(42,184,69) 103%)',
          boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)',
          fontFamily: F,
          fontWeight: 700,
          fontSize: '20px',
          color: '#ffffff',
        }}
      >
        Copy to Clipboard
      </button>

      {/* Footer */}
      <div style={{ position: 'absolute', top: '3956px', left: '120px', width: '1680px', height: '847px' }}>
        <FooterSection />
      </div>

      <ButtonGeneratorAnimations />
    </div>
  );
}
