'use client';

import { useState, useEffect } from 'react';

// Figma pg 13 (329:8) asset URLs
const imgArrow8          = "http://localhost:3845/assets/0e7f625c5ac625b4ff7e54ba345e692cfe7ff50b.svg";
const imgEllipse3169     = "http://localhost:3845/assets/88eda637bea3a03d57245d824a8e8e7f15b54d03.svg";
const imgGroup1000003153 = "http://localhost:3845/assets/59e6499b7cdc0fec9c47b40b0f2f3d1a1a6e4ba0.svg";
const imgPolygon9        = "http://localhost:3845/assets/0e8c427e64600c17351fca5deb469fdd10022dbe.svg";

export default function ProductPopup() {
  const [isOpen, setIsOpen] = useState(false);

  // Auto-open after 7 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 7000);
    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    /*
     * Figma pg 13 (329:8): full-screen overlay
     * Inner modal: bg-black, 1680×847px, rounded-24px, top-129px, left-120px
     * We render it as a viewport-centered fixed overlay, scaling the 1920px canvas to the viewport.
     */
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(0,0,0,0.5)',
      }}
      onClick={() => setIsOpen(false)}
    >
      {/* Modal shell — 1680×847 black rounded card */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          width: '1680px',
          height: '847px',
          background: '#000',
          borderRadius: '24px',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        {/* ── Left panel: dark-glass card with "Grow Better with Avelo today" ── */}
        {/* node 329:12 — rgba(217,217,217,0.2), 644×756, rounded-15, top-169, left-183 */}
        <div
          style={{
            position: 'absolute',
            top: '40px',   // 169-129=40 relative inside modal
            left: '63px',  // 183-120=63 relative inside modal
            width: '644px',
            height: '756px',
            background: 'rgba(217,217,217,0.2)',
            borderRadius: '15px',
          }}
        />

        {/* "Grow Better with Avelo today" — node 329:13, 100px, white, centered in left panel */}
        <div
          style={{
            position: 'absolute',
            top: '230px',   // 359-129=230
            left: '63px',   // centered within left panel
            width: '644px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 700,
            fontSize: '100px',
            lineHeight: 'normal',
            color: '#fff',
            textAlign: 'center',
            whiteSpace: 'pre-wrap',
          }}
        >
          <p style={{ margin: 0 }}>Grow Better </p>
          <p style={{ margin: 0 }}>
            <span>with </span>
            <span style={{ color: '#32d851' }}>Avelo</span>
          </p>
          <p style={{ margin: 0 }}>today</p>
        </div>

        {/* ── Close button ── node 329:33/34 — ellipse bg + X icon — top-120, left-1768 (91.67%+8px of 1920) */}
        {/* Relative to modal: 1768-120=1648, 120-129=-9 → top edge, so top:0 */}
        <button
          onClick={() => setIsOpen(false)}
          style={{
            position: 'absolute',
            top: '0px',
            right: '16px',
            width: '32px',
            height: '32px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
          }}
        >
          <div style={{ position: 'absolute', inset: '0 -12.5% -25% -12.5%' }}>
            <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgEllipse3169} />
          </div>
          {/* X icon */}
          <div style={{ position: 'absolute', top: '9px', left: '10px', width: '11.889px', height: '13.097px' }}>
            <div style={{ position: 'absolute', inset: '-6.93% -3.47% 0 -2.14%' }}>
              <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgGroup1000003153} />
            </div>
          </div>
        </button>

        {/* ── "Get Started" heading — node 329:14, 60px, bold, white, centered */}
        {/* top: 239-129=110 in modal */}
        <p
          style={{
            position: 'absolute',
            top: '110px',
            left: '840px',   // 50%+353px of 1920 → within modal: (960+353)-120 = 1193, then -1/2 width(610/2=305) = 888 → center of right panel ~right 720px start
            width: '610px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 700,
            fontSize: '60px',
            lineHeight: 'normal',
            color: '#fff',
            textAlign: 'center',
            margin: 0,
          }}
        >
          Get Started
        </p>

        {/* Subtitle — node 329:15 */}
        <p
          style={{
            position: 'absolute',
            top: '184px',    // 313-129
            left: '840px',
            width: '610px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 500,
            fontSize: '30px',
            lineHeight: 'normal',
            color: 'rgba(255,255,255,0.6)',
            textAlign: 'center',
            margin: 0,
          }}
        >
          Welcome to Avelo - Let&apos;s get started
        </p>

        {/* ── Input fields ── */}
        {/* Full Name — node 329:21/22 — top:392, left: 50%+103 of 1920=1063, w=500, h=70 */}
        {/* Relative to modal: left=1063-120=943, top=392-129=263 */}
        <div style={{ position: 'absolute', top: '263px', left: '840px', width: '500px', height: '70px', background: '#fff', borderRadius: '12px' }}>
          <p style={{ position: 'absolute', top: '20px', left: '22px', fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '25px', color: '#999', margin: 0 }}>Full Name</p>
          <input type="text" placeholder="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none', borderRadius: '12px', paddingLeft: '22px', fontSize: '25px', fontFamily: 'Inter, sans-serif', background: 'transparent', outline: 'none', color: '#0f0f0d', boxSizing: 'border-box' }} />
        </div>

        {/* Email — node 329:24/25 — top:497, relative: 368 */}
        <div style={{ position: 'absolute', top: '368px', left: '840px', width: '500px', height: '70px', background: '#fff', borderRadius: '12px' }}>
          <p style={{ position: 'absolute', top: '20px', left: '22px', fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '25px', color: '#999', margin: 0 }}>Email</p>
          <input type="email" placeholder="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none', borderRadius: '12px', paddingLeft: '22px', fontSize: '25px', fontFamily: 'Inter, sans-serif', background: 'transparent', outline: 'none', color: '#0f0f0d', boxSizing: 'border-box' }} />
        </div>

        {/* Phone Number — node 329:27/28 — top:602, relative: 473 */}
        <div style={{ position: 'absolute', top: '473px', left: '840px', width: '500px', height: '70px', background: '#fff', borderRadius: '12px' }}>
          <p style={{ position: 'absolute', top: '20px', left: '22px', fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '25px', color: '#999', margin: 0 }}>Phone Number</p>
          <input type="tel" placeholder="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none', borderRadius: '12px', paddingLeft: '22px', fontSize: '25px', fontFamily: 'Inter, sans-serif', background: 'transparent', outline: 'none', color: '#0f0f0d', boxSizing: 'border-box' }} />
        </div>

        {/* Requirement dropdown — node 329:30/31 — top:710, relative: 581 */}
        <div style={{ position: 'absolute', top: '581px', left: '840px', width: '500px', height: '70px', background: '#fff', borderRadius: '12px' }}>
          <p style={{ position: 'absolute', top: '20px', left: '22px', fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '25px', color: '#999', margin: 0 }}>Requirement</p>
          {/* Dropdown polygon arrow — node 329:37 — top:735, left: 75%+68px of 1920 → 1508, relative: 1508-120=1388. Within modal right panel: ~1340-120=1220 from modal left */}
          <div
            style={{ position: 'absolute', top: '25px', right: '16px', width: '28px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <div style={{ transform: 'scaleY(-1)', width: '28px', height: '20px' }}>
              <div style={{ position: 'absolute', top: '2.95%', left: '10.6%', right: '10.6%', bottom: '25%' }}>
                <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgPolygon9} />
              </div>
            </div>
          </div>
          <select style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none', borderRadius: '12px', paddingLeft: '22px', fontSize: '25px', fontFamily: 'Inter, sans-serif', background: 'transparent', outline: 'none', color: '#999', appearance: 'none', boxSizing: 'border-box', cursor: 'pointer' }}>
            <option value="">Requirement</option>
            <option>WhatsApp API</option>
            <option>Shared Inbox</option>
            <option>Marketing</option>
            <option>Other</option>
          </select>
        </div>

        {/* Checkbox row — node 329:16 + 329:38 */}
        {/* top:787-129=658, left: 58.33%+78px of 1920 = 1198, relative: 1198-120=1078 → but clamped to right panel: ~840 */}
        <div style={{ position: 'absolute', top: '658px', left: '840px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          {/* Checkbox box — node 329:38: 14×14 white, rounded-2 */}
          <div style={{ width: '14px', height: '14px', background: '#fff', borderRadius: '2px', flexShrink: 0 }} />
          <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '15px', color: 'rgba(255,255,255,0.6)', margin: 0, width: '248px' }}>
            Allow whatsapp to use your data
          </p>
        </div>

        {/* Submit button — node 329:17/18/19 */}
        {/* top:823-129=694, left: 58.33%-11px of 1920 = 1109, relative: 1109-120=989 → right panel: 840+some */}
        <button
          style={{
            position: 'absolute',
            top: '694px',
            left: '840px',
            width: '408px',
            height: '75px',
            background: '#32d851',
            borderRadius: '12px',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
          }}
          className="gsap-btn"
        >
          <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '25px', color: '#fff', lineHeight: '60px' }}>
            Send your inquiry
          </span>
          {/* Arrow icon — node 329:20 */}
          <div style={{ width: '30px', height: '30px', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: '-14.73px -6.67%' }}>
              <img alt="" style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} src={imgArrow8} />
            </div>
          </div>
        </button>

      </div>
    </div>
  );
}
