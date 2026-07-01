// Product page — alternating content sections (image left + text right or vice versa)
// Sections: Scale Without Limits | Green Tick | Rich Media | API vs Unofficial | Use Cases

import React from 'react';

const imgEllipse3156  = "http://localhost:3845/assets/27af83915f181d71eb8cc86c7de4983d6fba3559.svg";
const imgEllipse3155  = "http://localhost:3845/assets/c4f2610d6cbf8783c1012a7bdd61911ae8781ca9.svg";
const imgImage70      = "http://localhost:3845/assets/a21be087e3042a6899cdf2bebc7ca95a2969714e.png";
const imgImage74      = "http://localhost:3845/assets/1cf4febfeb01e9460b3a5e0a5ee88cea98a7ca69.png";

interface ContentSectionProps {
  id: string;
  heading: React.ReactNode;
  body: React.ReactNode;
  imageSrc: string;
  imageAlt: string;
  imageLeft?: boolean;
  imageRounded?: string;
}

function ContentSection({ id, heading, body, imageSrc, imageAlt, imageLeft = true, imageRounded = '60px' }: ContentSectionProps) {
  const imgStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    maxWidth: 'none',
    objectFit: 'cover',
    borderRadius: imageRounded,
    width: '100%',
    height: '100%',
  };

  const imageBlock = (
    <div style={{ position: 'relative', flexShrink: 0 }}>
      <div style={{ position: 'absolute', bottom: '-40px', left: '50%', transform: 'translateX(-50%)', width: '340px', height: '80px', background: 'radial-gradient(ellipse at center, rgba(50,216,81,0.5) 0%, transparent 70%)', filter: 'blur(25px)', zIndex: 0, pointerEvents: 'none' }} />
      <div style={{ position: 'relative', width: '425px', height: '372px', borderRadius: imageRounded, overflow: 'hidden', zIndex: 1 }}>
        <img alt={imageAlt} style={imgStyle} src={imageSrc} />
      </div>
    </div>
  );

  const textBlock = (
    <div style={{ maxWidth: '838px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '32px' }}>
      <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '80px', lineHeight: '105.6px', color: '#000', letterSpacing: '-1.6px' }}>
        {heading}
      </div>
      <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '25px', lineHeight: '33px', color: '#000', letterSpacing: '-0.5px' }}>
        {body}
      </div>
    </div>
  );

  return (
    <div
      id={id}
      className="gsap-product-content-section"
      style={{ display: 'flex', flexDirection: imageLeft ? 'row' : 'row-reverse', alignItems: 'center', gap: '100px', padding: '120px 120px', width: '1920px', boxSizing: 'border-box' }}
    >
      {imageBlock}
      {textBlock}
    </div>
  );
}

// Decorative corner dots (from Figma: 4 ellipses around image)
function CornerDots({ top }: { top: number }) {
  return (
    <>
      <div style={{ position: 'absolute', top: `${top}px`, left: '475px', width: '10px', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ transform: 'rotate(180deg)', width: '10px', height: '200px' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse3156} />
        </div>
      </div>
      <div style={{ position: 'absolute', top: `${top + 222}px`, left: '638px', width: '200px', height: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ transform: 'rotate(90deg)', width: '200px', height: '10px' }}>
          <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse3155} />
        </div>
      </div>
    </>
  );
}

export default function ProductContentSections() {
  return (
    <div style={{ position: 'relative', width: '1920px' }}>

      {/* ── 1. Scale Without Limits ── */}
      <ContentSection
        id="product-scale-section"
        imageLeft={true}
        imageSrc={imgImage70}
        imageAlt="Scale Without Limits dashboard"
        imageRounded="50px"
        heading={
          <>
            <span>Scale Without Limits with Official </span>
            <span style={{ color: '#32d851' }}>WhatsApp Business API</span>
          </>
        }
        body={
          <p style={{ margin: 0 }}>
            Seamlessly handle millions of messages per day. Our robust cloud infrastructure{' '}
            <strong>automatically scales</strong> to meet your high-volume campaign demands without any drop in performance. Whether you&apos;re sending{' '}
            <strong>100 or 100,000 messages</strong>, the{' '}
            <strong>Official WhatsApp API delivers every single one with enterprise-grade reliability.</strong>{' '}
            Unlike unofficial solutions that risk account bans,{' '}
            <strong>our direct Meta partnership ensures your business number stays safe and compliant</strong>.
          </p>
        }
      />

      {/* ── 2. Get Your Verified Green Tick Badge ── */}
      <ContentSection
        id="product-greentick-section"
        imageLeft={true}
        imageSrc={imgImage74}
        imageAlt="Green tick verification badge"
        heading={
          <>
            <span>Get Your Verified </span>
            <span style={{ color: '#32d851' }}>Green Tick Badge</span>
          </>
        }
        body={
          <p style={{ margin: 0 }}>
            Build instant credibility with the official green tick verification badge next to your business name. Avelo provides end-to-end assistance with{' '}
            <strong>Meta&apos;s verification process</strong> — from documentation preparation to submission and follow-up. A verified badge increases message open rates by{' '}
            <strong>up to 35%</strong> and dramatically improves customer trust. Our team has successfully helped over{' '}
            <strong>2,000 businesses</strong> get verified.
          </p>
        }
      />

      {/* ── 3. Rich Media Messaging & Interactive Templates ── */}
      <ContentSection
        id="product-richmedia-section"
        imageLeft={true}
        imageSrc={imgImage74}
        imageAlt="Rich media messaging templates"
        heading={
          <span>Rich Media Messaging &amp; Interactive Templates</span>
        }
        body={
          <p style={{ margin: 0 }}>
            <strong>Go beyond plain text</strong>. Send images, videos, documents, location pins, and interactive button messages that drive action. Create{' '}
            <strong>pre-approved message templates with quick-reply buttons, call-to-action URLs, and dynamic variables</strong>{' '}
            for personalized outreach at scale. Our template{' '}
            <strong>approval rate is 95%+</strong> thanks to our compliance expertise.
          </p>
        }
      />

      {/* ── 4. Official WhatsApp API vs Unofficial Solutions ── */}
      <ContentSection
        id="product-comparison-section"
        imageLeft={true}
        imageSrc={imgImage74}
        imageAlt="Official vs Unofficial API comparison"
        heading={
          <>
            <span>Official WhatsApp API vs Unofficial Solutions </span>
          </>
        }
        body={
          <div>
            <p style={{ margin: '0 0 12px' }}>Why choose the Official WhatsApp Business API over grey-route providers?</p>
            <p style={{ margin: '0 0 12px' }}>
              <strong>Official API:</strong> No risk of account bans, guaranteed message delivery, green tick eligible, Meta-compliant, scales to unlimited volume, webhook support for real-time events.
            </p>
            <p style={{ margin: '0 0 12px' }}>
              <strong>Unofficial solutions:</strong> Risk of permanent bans, unreliable delivery, no verification possible, violates Meta ToS, limited throughput, no official support.
            </p>
            <p style={{ margin: 0, fontWeight: 600 }}>
              Avelo exclusively uses the Official WhatsApp Cloud API — your business is always safe and compliant.
            </p>
          </div>
        }
      />

      {/* ── 5. Use Cases ── */}
      <ContentSection
        id="product-usecases-section"
        imageLeft={true}
        imageSrc={imgImage74}
        imageAlt="WhatsApp API use cases"
        heading={
          <span>Use Cases: Who Benefits from Official WhatsApp API?</span>
        }
        body={
          <div>
            <p style={{ margin: '0 0 10px' }}><strong>E-Commerce:</strong> Abandoned cart recovery, order confirmations, shipping updates, and COD verification.</p>
            <p style={{ margin: '0 0 10px' }}><strong>Healthcare:</strong> Appointment reminders, prescription notifications, and patient follow-ups.</p>
            <p style={{ margin: '0 0 10px' }}><strong>Education:</strong> Admission updates, fee reminders, exam schedules, and parent communication.</p>
            <p style={{ margin: '0 0 10px' }}><strong>Real Estate:</strong> Property alerts, site visit scheduling, and document sharing.</p>
            <p style={{ margin: '0 0 10px' }}><strong>Finance:</strong> Transaction alerts, KYC reminders, and loan status updates.</p>
            <p style={{ margin: 0 }}><strong>Travel:</strong> Booking confirmations, itinerary updates, and check-in reminders.</p>
          </div>
        }
      />

    </div>
  );
}
