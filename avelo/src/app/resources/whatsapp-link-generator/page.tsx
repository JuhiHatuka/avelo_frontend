'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import LinkGeneratorAnimations from '@/components/LinkGeneratorAnimations';

// Assets — Figma node 548:176 (pg 34)
const imgEllipse90 = "/figma-assets/ResourcesLinkGenerator/Ellipse90.png";
const imgEllipse94 = "/figma-assets/ResourcesLinkGenerator/Ellipse94.png";
const imgLine17 = "/figma-assets/ResourcesLinkGenerator/Line17.svg";
const imgEllipse3193 = "/figma-assets/ResourcesLinkGenerator/Ellipse3193.png";
const imgGroup1000003171 = "/figma-assets/ResourcesLinkGenerator/Group1000003171.svg";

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

function FaqCard({
  top, question, answer,
}: { top: number; question: string; answer: string }) {
  return (
    <div className="gsap-lg-card" style={{ position: 'absolute', left: 'calc(8.33% + 101px)', top, width: '1398px', height: '350px', borderRadius: '20px', border: '1px solid #999', backgroundColor: '#ffffff', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }}>
      <p style={{ position: 'absolute', left: '64px', top: '36px', width: '952px', fontFamily: F, fontWeight: 700, fontSize: '35px', color: '#000000', margin: 0 }}>
        {question}
      </p>
      <div style={{ position: 'absolute', left: '0px', top: '111px', width: '1398px', height: '1px' }}>
        <img alt="" style={{ width: '100%', height: '100%', display: 'block' }} src={imgLine17} />
      </div>
      <p style={{ position: 'absolute', left: '64px', top: '175px', width: '1024px', fontFamily: F, fontWeight: 400, fontSize: '25px', color: '#000000', margin: 0 }}>
        {answer}
      </p>
      <div style={{ position: 'absolute', left: 'calc(83.33% - 155px)', top: '24px', width: '65px', height: '65px' }}>
        <img alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} src={imgEllipse3193} />
        <img alt="" style={{ position: 'absolute', left: '22px', top: '23px', width: '22px', height: '23px' }} src={imgGroup1000003171} />
      </div>
    </div>
  );
}

export default function WhatsAppLinkGeneratorPage() {
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('Hi, I’m interested in your services.....');

  const digits = phone.replace(/[^0-9]/g, '');
  const link = digits ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : 'https://wa.me/number?text=...';

  const copyLink = () => {
    navigator.clipboard?.writeText(link);
  };

  const testLink = () => {
    if (digits) window.open(link, '_blank');
  };

  return (
    <div style={{ width: '1920px', height: '3847px', position: 'relative', backgroundColor: '#ffffff', overflow: 'hidden' }}>
      <Navbar />

      {/* Hero */}
      <p
        id="lg-hero-title"
        style={{ position: 'absolute', left: 'calc(16.67% + 655px)', top: '264px', width: '942px', transform: 'translateX(-50%)', textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: '100px', lineHeight: '100px', color: '#0f0f0d', margin: 0 }}
      >
        Free WhatsApp Link Generator
      </p>
      <p
        id="lg-hero-subtitle"
        style={{ position: 'absolute', left: 'calc(25% + 145px)', top: '516px', width: '700px', fontFamily: F, fontWeight: 400, fontSize: '25px', lineHeight: '35px', color: 'rgba(0,0,0,0.6)', margin: 0 }}
      >
        Create a custom whatsapp link with a pre-filled message. Share it on Instagram, Twitter, Facebook, or your website.
      </p>

      {/* Accent lines */}
      <AccentLine left={0} top={516} src={imgEllipse90} />
      <AccentLine left={-3} top={2118} src={imgEllipse90} />
      <AccentLine left="calc(100% - 10px)" top={489} src={imgEllipse94} />
      <AccentLine left="calc(100% - 13px)" top={2091} src={imgEllipse94} />

      {/* Your Details card */}
      <div className="gsap-lg-card" style={{ position: 'absolute', left: '200px', top: '727px', width: '685px', height: '825px', borderRadius: '24px', border: '1px solid #ccc', backgroundColor: '#ffffff', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }}>
        <p style={{ position: 'absolute', left: '50%', top: '52px', width: '266px', transform: 'translateX(-50%)', textAlign: 'center', textTransform: 'uppercase', fontFamily: F, fontWeight: 700, fontSize: '35px', color: 'rgba(15,15,13,0.6)', margin: 0 }}>
          Your Details
        </p>
        <p style={{ position: 'absolute', left: '67px', top: '176px', fontFamily: F, fontWeight: 700, fontSize: '35px', color: '#000000', margin: 0, whiteSpace: 'nowrap' }}>
          WhatsApp Number
        </p>
        <div style={{ position: 'absolute', left: '67px', top: '263px', width: '551px', height: '82px', borderRadius: '12px', border: '1px solid #ccc', backgroundColor: '#ffffff', boxShadow: 'inset 0px 4px 2px 0px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="15551234567"
            style={{ width: '100%', height: '100%', border: 'none', outline: 'none', background: 'transparent', fontFamily: F, fontSize: '20px', color: '#0f0f0d', padding: '0 20px', boxSizing: 'border-box' }}
          />
        </div>
        <p style={{ position: 'absolute', left: '67px', top: '321px', width: '523px', fontFamily: F, fontWeight: 400, fontSize: '20px', color: 'rgba(0,0,0,0.6)', margin: 0 }}>
          {`Include your country code. Don't use +, 00, or dashes.`}
        </p>
        <p style={{ position: 'absolute', left: '65px', top: '402px', fontFamily: F, fontWeight: 700, fontSize: '35px', color: '#000000', margin: 0, whiteSpace: 'nowrap' }}>
          Pre-filled Message
        </p>
        <div style={{ position: 'absolute', left: '67px', top: '491px', width: '551px', height: '283px', borderRadius: '12px', border: '1px solid #ccc', backgroundColor: '#ffffff', boxShadow: 'inset 0px 4px 2px 0px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{ width: '100%', height: '100%', border: 'none', outline: 'none', resize: 'none', background: 'transparent', fontFamily: F, fontSize: '20px', color: 'rgba(0,0,0,0.6)', padding: '20px 24px', boxSizing: 'border-box' }}
          />
        </div>
      </div>

      {/* Your Link Preview card */}
      <div className="gsap-lg-card" style={{ position: 'absolute', left: 'calc(50% + 75px)', top: '727px', width: '685px', height: '825px', borderRadius: '24px', border: '1px solid #ccc', backgroundColor: '#ffffff', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }}>
        <p style={{ position: 'absolute', left: '50%', top: '90px', width: '362px', transform: 'translateX(-50%)', textAlign: 'center', textTransform: 'uppercase', fontFamily: F, fontWeight: 700, fontSize: '35px', color: 'rgba(15,15,13,0.6)', margin: 0 }}>
          Your Link Preview
        </p>
        <div style={{ position: 'absolute', left: '67px', top: '298px', width: '551px', height: '82px', borderRadius: '12px', border: '1px solid #ccc', backgroundColor: '#ffffff', boxShadow: 'inset 0px 4px 2px 0px rgba(0,0,0,0.1)', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
          <p style={{ margin: 0, padding: '0 20px', fontFamily: F, fontSize: '20px', color: 'rgba(0,0,0,0.6)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {link}
          </p>
        </div>
        <button
          className="gsap-lg-btn"
          onClick={copyLink}
          style={{
            position: 'absolute', left: '89px', top: '517px', width: '324px', height: '76px', borderRadius: '30px', border: 'none', cursor: 'pointer',
            backgroundImage: 'linear-gradient(97deg, rgb(50,216,81) 1%, rgb(42,184,69) 103%)',
            boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)', fontFamily: F, fontWeight: 700, fontSize: '20px', color: '#ffffff',
          }}
        >
          Copy Link
        </button>
        <button
          className="gsap-lg-btn"
          onClick={testLink}
          style={{
            position: 'absolute', left: '91px', top: '659px', width: '324px', height: '76px', borderRadius: '30px', border: 'none', cursor: 'pointer',
            backgroundColor: '#32d851', boxShadow: '0px 4px 3px 0px #32d851', fontFamily: F, fontWeight: 700, fontSize: '20px', color: '#ffffff',
          }}
        >
          <span style={{ display: 'block', width: '320px', height: '72px', lineHeight: '72px', borderRadius: '30px', backgroundColor: '#0f0f0d', boxShadow: '0px 4px 20px 0px #32d851', margin: '-2px 0 0 -2px' }}>
            Test Link in Browser
          </span>
        </button>
      </div>

      {/* FAQ */}
      <p style={{ position: 'absolute', left: 'calc(16.67% + 640px)', top: '1746px', width: '1104px', transform: 'translate(-50%, -50%)', textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: '80px', letterSpacing: '-1.6px', color: '#000000', margin: 0 }}>
        Frequently Asked Questions
      </p>

      <FaqCard
        top={1872}
        question="Why use a WhatsApp specific link?"
        answer={`A direct "wa.me" link allows users to start a chat with you instantly without having to save your phone number first. This friction-free experience significantly increases conversion rates for marketing campaigns, social media bios, and customer support channels.`}
      />
      <FaqCard
        top={2327}
        question="How pre-filled messages help ?"
        answer="By adding a custom message, you help your customers start the conversation. It also helps you identify where the lead came from or what they are interested in immediately, streamlining your support or sales process."
      />

      {/* Footer */}
      <div style={{ position: 'absolute', top: '2839px', left: '119px', width: '1680px', height: '847px' }}>
        <FooterSection />
      </div>

      <LinkGeneratorAnimations />
    </div>
  );
}
