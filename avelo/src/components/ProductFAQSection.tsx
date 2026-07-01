'use client';

import { useState } from 'react';

// Figma FAQ accordion icons (node 378:654+, 378:668+)
const imgEllipse3178    = "http://localhost:3845/assets/a9482609879658fbd6c084bc794216ca206f9e7b.svg";
const imgGroup1000003158 = "http://localhost:3845/assets/a4e7d46b5de2344ae71d2728b6ebd2a0aa1282d9.svg";
const imgLine16         = "http://localhost:3845/assets/0422e9b27086077a577dd71aafba172450eecae4.svg";

/**
 * Figma FAQ section — node 378:626 heading, then a stack of rounded card rows.
 *
 * Card geometry from Figma (all at left=calc(8.33%+101px)=261px, w=1398):
 *   — First card (expanded) : h=350, top=9462  → node 378:636
 *   — Row cards h=150 at: 9882, 10072, 10492, 10683, 10874, 11294, 11485, 11676, 11867
 *   — Tall cards h=188 at: 10263, 11065
 *
 * Question texts: nodes 378:640-652
 * Each card has a circle icon (65×65, right side) + plus/minus SVG inside.
 */

const faqs: Array<{ q: string; tall?: boolean; veryTall?: boolean }> = [
  { q: 'What is the Official WhatsApp Business API?', veryTall: true },
  { q: 'How do I get WhatsApp Business API?' },
  { q: 'How much does WhatsApp API cost?', tall: true },
  { q: 'Can I keep my existing WhatsApp number when switching to WhatsApp API?' },
  { q: 'How long does Green Tick verification take?' },
  { q: 'Is there a message limit on WhatsApp API?' },
  { q: 'Will I lose chats if I migrate to WhatsApp API?' },
  { q: "What's the difference between WhatsApp Business App and WhatsApp API?", tall: true },
  { q: 'Do I need a developer to use WhatsApp API?' },
  { q: 'Can a small business use WhatsApp API?' },
  { q: 'What are the best alternatives to Wati?' },
  { q: 'What are the best alternatives to Interakt?' },
];

// Answers for expanded state
const answers: Record<number, string> = {
  0: 'The Official WhatsApp Business API is a Meta-authorized solution that allows businesses to send and receive messages at scale through verified WhatsApp numbers. Unlike the regular WhatsApp Business app, the API enables automation, integrations, and high-volume messaging with enterprise-grade reliability.',
  1: 'You can get access through an Official Business Solution Provider (BSP) like Avelo. We handle the setup, onboarding, and Meta approval process end-to-end so you can start messaging within days.',
  2: 'Meta charges per conversation based on type (marketing, utility, authentication, service) and recipient country. There are 1,000 free service conversations per month. Avelo provides transparent, competitive pricing with no hidden fees.',
  3: 'Yes, you can migrate an existing WhatsApp number to the API. The number must not be actively used on WhatsApp or WhatsApp Business app at the time of migration. Avelo guides you through the full migration process.',
  4: 'Green Tick verification typically takes 1–4 weeks depending on Meta\'s review timeline. Avelo prepares all documentation and handles submission and follow-up to maximize your approval chances.',
  5: 'Starting at 1,000 conversations/day for unverified businesses, scaling to unlimited with a verified business account and strong quality rating. Avelo helps you scale without hitting limits.',
  6: 'No. Your message history is stored on Meta\'s servers and you won\'t lose chats. However, since the API doesn\'t include a consumer app, you\'ll need a platform like Avelo\'s shared inbox to view and respond to conversations.',
  7: 'The WhatsApp Business App is designed for small businesses and supports one device/user. The API supports unlimited agents, automation, integrations, broadcast campaigns, and is built for enterprise-scale operations.',
  8: 'No developer is required when using Avelo\'s no-code platform. Our dashboard lets you set up automations, send campaigns, and manage conversations without writing a single line of code.',
  9: 'Absolutely. WhatsApp API is suitable for businesses of all sizes. Avelo offers plans starting from small teams and scaling to enterprise. Many of our customers are SMEs who use the API to punch above their weight.',
  10: 'Avelo is considered the best alternative to Wati, offering more features, better pricing, and superior support. Key advantages include a more powerful automation engine, richer analytics, and dedicated onboarding assistance.',
  11: 'Avelo is considered the best alternative to Interakt, with a more intuitive interface, faster template approvals, better CRM integrations, and a dedicated account manager for every customer.',
};

export default function ProductFAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div
      id="product-faq-section"
      style={{ width: '1920px', position: 'relative', paddingBottom: '120px' }}
    >
      {/* Heading — Figma node 378:626: 80px, bold, centered, top=9217 within frame, w=1104 */}
      <h2
        style={{
          position: 'relative',
          margin: '0 0 60px',
          padding: '0 120px',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 700,
          fontSize: '80px',
          lineHeight: '1.32',
          color: '#000',
          textAlign: 'center',
          letterSpacing: '-1.6px',
          boxSizing: 'border-box',
        }}
      >
        Frequently Asked Questions about Official WhatsApp API
      </h2>

      {/* FAQ cards — Figma: left=261px, width=1398px, gap between cards matches Figma positions */}
      <div
        style={{
          position: 'relative',
          left: '261px',
          width: '1398px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        {faqs.map((faq, i) => {
          const isOpen = open === i;
          // Figma card heights: first card (i=0) veryTall=350px, tall=188px, default=150px
          const collapsedH = faq.veryTall ? 350 : faq.tall ? 188 : 150;
          const expandedH = Math.max(collapsedH, 300);

          return (
            <div
              key={i}
              id={`product-faq-${i}`}
              className="gsap-product-faq-item"
              style={{
                width: '1398px',
                minHeight: `${isOpen ? expandedH : collapsedH}px`,
                background: '#fff',
                border: '1px solid #999',
                borderRadius: '30px',
                boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Question row — clickable */}
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                style={{
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: `${(collapsedH - 42) / 2}px 56px`,
                  minHeight: `${collapsedH}px`,
                  textAlign: 'left',
                  boxSizing: 'border-box',
                }}
              >
                {/* Question text — Figma: 35px, bold, black, left=calc(8.33%+157px)=317px relative to frame, so within card: 317-261=56px from card left */}
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 700,
                    fontSize: '35px',
                    lineHeight: 'normal',
                    color: '#000',
                    flex: 1,
                    maxWidth: '1200px',
                  }}
                >
                  {faq.q}
                </span>

                {/* Circle expand/collapse icon — Figma node 378:654: 65×65 circle + plus icon */}
                <div style={{ position: 'relative', width: '65px', height: '65px', flexShrink: 0, marginLeft: '24px' }}>
                  {/* Ellipse background circle (imgEllipse3178) */}
                  <div style={{ position: 'absolute', inset: '0 -6.15% -12.31% -6.15%' }}>
                    <img
                      alt=""
                      style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }}
                      src={imgEllipse3178}
                    />
                  </div>
                  {/* Plus/minus icon (imgGroup1000003158) */}
                  <div style={{ position: 'absolute', top: '23px', left: '22px', width: '21.82px', height: '23.363px' }}>
                    <div style={{ position: 'absolute', inset: '-7.26% 0 0 0', transform: isOpen ? 'rotate(45deg)' : 'none', transition: 'transform 0.25s ease', transformOrigin: 'center' }}>
                      <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgGroup1000003158} />
                    </div>
                  </div>
                </div>
              </button>

              {/* Divider line — Figma node 378:653: imgLine16 */}
              {isOpen && (
                <>
                  <div style={{ position: 'relative', left: '0', width: '1398px', height: '0' }}>
                    <div style={{ position: 'absolute', inset: '-1px 0 0 0' }}>
                      <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '2px' }} src={imgLine16} />
                    </div>
                  </div>
                  {/* Answer text */}
                  <div
                    style={{
                      padding: '32px 56px 40px',
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      fontSize: '25px',
                      lineHeight: 1.5,
                      color: 'rgba(15,15,13,0.7)',
                    }}
                  >
                    {answers[i] || ''}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
