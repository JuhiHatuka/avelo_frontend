'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import BlogAccentLine from '@/components/BlogAccentLine';

const F = 'Inter, sans-serif';
const imgEllipse90 = '/figma-assets/Pricing/Ellipse90.png';
const imgEllipse94 = '/figma-assets/Pricing/Ellipse94.png';
const imgLine19 = '/figma-assets/Pricing/Line19.svg';
const imgEllipse3197 = '/figma-assets/Pricing/Ellipse3197.svg';
const imgFaqIcon = '/figma-assets/Pricing/FaqIcon.svg';

function PlanFeatures({ items }: { items: string[] }) {
  return (
    <ul style={{ margin: 0, paddingLeft: '28px' }}>
      {items.map((item) => (
        <li key={item} style={{ fontFamily: F, fontWeight: 500, fontSize: '22px', lineHeight: '32px' }}>
          {item}
        </li>
      ))}
    </ul>
  );
}

function FaqCard({ top, question, answer }: { top: number; question: string; answer: string }) {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ position: 'absolute', left: '261px', top, width: '1398px', minHeight: '175px', borderRadius: '20px', border: '1px solid #999', backgroundColor: '#ffffff', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '36px 64px' }}>
        <p style={{ margin: 0, fontFamily: F, fontWeight: 700, fontSize: '35px', color: '#000000' }}>{question}</p>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          style={{ position: 'relative', width: '65px', height: '65px', borderRadius: '50%', border: 'none', background: 'transparent', cursor: 'pointer', flexShrink: 0 }}
        >
          <img alt="" style={{ width: '100%', height: '100%' }} src={imgEllipse3197} />
          <img
            alt=""
            style={{ position: 'absolute', left: '50%', top: '50%', width: '22px', height: '23px', transform: `translate(-50%, -50%) rotate(${open ? '45deg' : '0deg'})`, transition: 'transform 0.2s ease' }}
            src={imgFaqIcon}
          />
        </button>
      </div>
      {open && (
        <>
          <div style={{ width: '100%', height: '1px' }}>
            <img alt="" style={{ width: '100%', height: '100%', display: 'block' }} src={imgLine19} />
          </div>
          <p style={{ margin: 0, padding: '32px 64px', fontFamily: F, fontWeight: 400, fontSize: '25px', lineHeight: '35px', color: '#000000' }}>
            {answer}
          </p>
        </>
      )}
    </div>
  );
}

export default function PricingPage() {
  return (
    <div style={{ width: '1920px', height: '4322px', position: 'relative', backgroundColor: '#ffffff', overflow: 'hidden' }}>
      <Navbar />

      <p style={{ position: 'absolute', left: '50%', top: '303px', width: '1679px', transform: 'translateX(-50%)', textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: '100px', color: '#0f0f0d', margin: 0 }}>
        Choose your pricing
      </p>
      <p style={{ position: 'absolute', left: '50%', top: '430px', width: '1679px', transform: 'translateX(-50%)', textAlign: 'center', fontFamily: F, fontWeight: 400, fontSize: '35px', color: '#0f0f0d', margin: 0 }}>
        Choose the plan that fits your business needs. No hidden fees.
      </p>

      <BlogAccentLine left={0} top={516} src={imgEllipse90} />
      <BlogAccentLine left={-3} top={2118} src={imgEllipse90} />
      <BlogAccentLine left="calc(100% - 10px)" top={489} src={imgEllipse94} />
      <BlogAccentLine left="calc(100% - 13px)" top={2091} src={imgEllipse94} />

      {/* Bestseller badge */}
      <div
        style={{
          position: 'absolute', left: 'calc(41.67% + 21px)', top: '644px', width: '278px', height: '55px', borderRadius: '24px',
          backgroundImage: 'linear-gradient(to left, rgba(0,187,90,0.6), rgba(0,136,66,0.6) 39.98%, rgba(0,85,41,0.6))',
          boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <p style={{ margin: 0, fontFamily: F, fontWeight: 700, fontSize: '25px', color: '#ffffff' }}>Bestseller</p>
      </div>

      {/* Starter card */}
      <div style={{ position: 'absolute', left: '120px', top: '914px', width: '530px', height: '939px', borderRadius: '12px', backgroundColor: '#ffffff', border: '1px solid #ccc', boxShadow: '0px 4px 5px 0px rgba(0,0,0,0.6)', boxSizing: 'border-box' }}>
        <p style={{ position: 'absolute', left: '55px', top: '113px', margin: 0, fontFamily: F, fontWeight: 700, fontSize: '60px', color: '#000000' }}>Starter</p>
        <p style={{ position: 'absolute', left: '55px', top: '266px', margin: 0 }}>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: '45px', color: '#000000' }}>₹1,999</span>
          <span style={{ fontFamily: F, fontWeight: 500, fontSize: '35px', color: 'rgba(0,0,0,0.6)' }}>/month</span>
        </p>
        <p style={{ position: 'absolute', left: '55px', top: '355px', width: '426px', margin: 0, fontFamily: F, fontWeight: 500, fontSize: '35px', lineHeight: '40px', color: '#000000' }}>
          Perfect for small businesses just starting out.
        </p>
        <div style={{ position: 'absolute', left: '37px', top: '519px', width: '456px', height: '375px', borderRadius: '22px', backgroundColor: 'rgba(217,217,217,0.2)' }} />
        <div style={{ position: 'absolute', left: '55px', top: '543px', width: '420px' }}>
          <PlanFeatures items={['3 Users Included', '1,000 Free Conversations/mo', 'Standard Support', 'Broadcast Campaigns', 'Basic Automation', 'Unlimited Contacts']} />
        </div>
      </div>

      {/* Growth card (bestseller) */}
      <div
        style={{
          position: 'absolute', left: 'calc(33.33% + 54px)', top: '716px', width: '530px', height: '939px', borderRadius: '12px',
          backgroundImage: 'linear-gradient(to left, #00bb5a, #008842 39.98%, #005529)',
          boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)',
        }}
      >
        <p style={{ position: 'absolute', left: '50%', top: '53px', width: '243px', transform: 'translateX(-50%)', textAlign: 'center', margin: 0, fontFamily: F, fontWeight: 700, fontSize: '60px', color: '#ffffff' }}>Growth</p>
        <p style={{ position: 'absolute', left: '75px', top: '177px', margin: 0 }}>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: '45px', color: '#ffffff' }}>₹4,499</span>
          <span style={{ fontFamily: F, fontWeight: 500, fontSize: '35px', color: 'rgba(255,255,255,0.6)' }}>/month</span>
        </p>
        <p style={{ position: 'absolute', left: '75px', top: '266px', width: '379px', margin: 0, fontFamily: F, fontWeight: 500, fontSize: '35px', lineHeight: '40px', color: '#ffffff' }}>
          For growing teams that need more power.
        </p>
        <div style={{ position: 'absolute', left: '49px', top: '369px', width: '432px', height: '478px', borderRadius: '22px', backgroundColor: 'rgba(217,217,217,0.2)' }} />
        <div style={{ position: 'absolute', left: '75px', top: '393px', width: '400px', color: '#ffffff' }}>
          <PlanFeatures items={['5 Users Included', '10,000 Conversations/mo', 'Priority Support', 'Advanced Flow Builder', 'AI Chatbot Integration', 'Team Inbox (5 agents)']} />
        </div>
      </div>

      {/* Enterprise card */}
      <div style={{ position: 'absolute', left: 'calc(66.67% - 29px)', top: '914px', width: '530px', height: '939px', borderRadius: '12px', backgroundColor: '#ffffff', border: '1px solid #ccc', boxShadow: '0px 4px 5px 0px rgba(0,0,0,0.6)', boxSizing: 'border-box' }}>
        <p style={{ position: 'absolute', left: '40px', top: '113px', margin: 0, fontFamily: F, fontWeight: 700, fontSize: '60px', color: '#101010' }}>Enterprise</p>
        <p style={{ position: 'absolute', left: '40px', top: '266px', margin: 0, fontFamily: F, fontWeight: 700, fontSize: '45px', color: '#101010' }}>Custom</p>
        <p style={{ position: 'absolute', left: '40px', top: '355px', width: '450px', margin: 0, fontFamily: F, fontWeight: 500, fontSize: '35px', lineHeight: '40px', color: '#101010' }}>
          Custom solutions for large organizations.
        </p>
        <div style={{ position: 'absolute', left: '33px', top: '459px', width: '463px', height: '435px', borderRadius: '22px', backgroundColor: 'rgba(217,217,217,0.2)' }} />
        <div style={{ position: 'absolute', left: '40px', top: '483px', width: '430px', color: '#101010' }}>
          <PlanFeatures items={['10+ Users Included', 'Unlimited Conversations', 'Dedicated Account Manager', 'Custom Import/Export', 'SLA & Priority Support', 'On-premise Deployment']} />
        </div>
      </div>

      <p style={{ position: 'absolute', left: '50%', top: '2138px', width: '1104px', transform: 'translateX(-50%)', textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: '80px', color: '#000000', margin: 0 }}>
        Frequently Asked Questions
      </p>

      <FaqCard
        top={2317}
        question="Why use a WhatsApp specific link?"
        answer={`A direct "wa.me" link allows users to start a chat with you instantly without having to save your phone number first. This friction-free experience significantly increases conversion rates for marketing campaigns, social media bios, and customer support channels.`}
      />
      <FaqCard
        top={2772}
        question="How pre-filled messages help ?"
        answer="By adding a custom message, you help your customers start the conversation. It also helps you identify where the lead came from or what they are interested in immediately, streamlining your support or sales process."
      />

      <div style={{ position: 'absolute', top: '3306px', left: '120px', width: '1680px', height: '847px' }}>
        <FooterSection />
      </div>
    </div>
  );
}
