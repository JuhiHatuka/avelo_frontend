'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

const imgLogo = "/figma-assets/Navbar/Logo.png";

const PRODUCT_ITEMS = [
  { label: 'WhatsApp + Meta AI',                  href: '/product' },
  { label: 'Shared Team Inbox',                   href: '/team-inbox' },
  { label: 'Visual Flow Builder',                 href: '/visual-flow-builder' },
  { label: 'Advanced Analytics & Monitor Growth', href: '/advanced-analytics' },
];

const INTEGRATIONS_ITEMS = [
  { label: 'WhatsApp + Salesforce',    href: '/integrations/page-25' },
  { label: 'WhatsApp + HubSpot',       href: '/integrations/page-26' },
  { label: 'WhatsApp + Zoho CRM',      href: '/integrations/page-27' },
  { label: 'WhatsApp + Shopify',       href: '/integrations/page-28' },
  { label: 'WhatsApp + WooCommerce',   href: '/integrations/page-29' },
  { label: 'WhatsApp + Zapier',        href: '/integrations/page-30' },
  { label: 'WhatsApp + Pipedrive',     href: '/integrations/page-31' },
  { label: 'WhatsApp + Google Sheets', href: '/integrations/page-32' },
];

const FEATURES_ITEMS = [
  { label: 'WhatsApp Broadcasting & Bulk Messaging', href: '/features/page-1' },
  { label: 'AI WhatsApp Chatbot',                    href: '/features/page-2' },
  { label: 'WhatsApp Payments',                      href: '/features/page-3' },
  { label: 'Click to WhatsApp Ads',                  href: '/features/page-4' },
  { label: 'WhatsApp Interactive Surveys',            href: '/features/page-5' },
  { label: 'WhatsApp Catalog',                       href: '/features/page-6' },
];

const RESOURCES_ITEMS = [
  { label: 'WhatsApp Chat Button Generator', href: '/resources/whatsapp-button-generator' },
  { label: 'Free WhatsApp Link Generator',   href: '/resources/whatsapp-link-generator' },
];

const BLOG_ITEMS = [
  { label: 'Insights & Updates',      href: '/blog' },
  { label: 'In-Depth Case Studies',   href: '/blog/case-studies' },
];


const NAV_BTN: React.CSSProperties = {
  fontFamily: 'Inter, sans-serif',
  fontWeight: 400,
  fontSize: '20px',
  lineHeight: '24px',
  color: '#0f0f0d',
  whiteSpace: 'nowrap',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: '4px 0',
  position: 'relative',
  display: 'inline-block',
};

interface NavBtnProps {
  id?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  onClick?: () => void;
  'aria-haspopup'?: boolean | 'false' | 'true' | 'menu' | 'listbox' | 'tree' | 'grid' | 'dialog';
  'aria-expanded'?: boolean;
}

function NavBtn({ style, children, onClick, ...rest }: NavBtnProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const underRef = useRef<HTMLSpanElement>(null);

  const onEnter = () => {
    gsap.to(ref.current, { scale: 1.06, duration: 0.2, ease: 'power2.out' });
    gsap.to(underRef.current, { scaleX: 1, duration: 0.2, ease: 'power2.out', transformOrigin: 'left center' });
  };
  const onLeave = () => {
    gsap.to(ref.current, { scale: 1, duration: 0.2, ease: 'power2.out' });
    gsap.to(underRef.current, { scaleX: 0, duration: 0.2, ease: 'power2.in', transformOrigin: 'left center' });
  };

  return (
    <button
      ref={ref}
      {...rest}
      onClick={onClick}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{ ...NAV_BTN, ...style }}
    >
      {children}
      <span
        ref={underRef}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '1.5px',
          background: '#0f0f0d',
          transform: 'scaleX(0)',
          transformOrigin: 'left center',
          display: 'block',
          pointerEvents: 'none',
        }}
      />
    </button>
  );
}

export default function Navbar() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef  = useRef<HTMLDivElement>(null);
  const arrowRef     = useRef<SVGSVGElement>(null);
  const itemsRef     = useRef<(HTMLAnchorElement | null)[]>([]);
  const closeTimer   = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isOpenRef    = useRef(false);

  const [isFeatOpen, setIsFeatOpen] = useState(false);
  const featDropdownRef = useRef<HTMLDivElement>(null);
  const featArrowRef    = useRef<SVGSVGElement>(null);
  const featItemsRef    = useRef<(HTMLAnchorElement | null)[]>([]);
  const featCloseTimer  = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFeatOpenRef   = useRef(false);

  const [isIntOpen, setIsIntOpen] = useState(false);
  const intDropdownRef = useRef<HTMLDivElement>(null);
  const intArrowRef    = useRef<SVGSVGElement>(null);
  const intItemsRef    = useRef<(HTMLAnchorElement | null)[]>([]);
  const intCloseTimer  = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isIntOpenRef   = useRef(false);

  const [isResOpen, setIsResOpen] = useState(false);
  const resDropdownRef = useRef<HTMLDivElement>(null);
  const resArrowRef    = useRef<SVGSVGElement>(null);
  const resItemsRef    = useRef<(HTMLAnchorElement | null)[]>([]);
  const resCloseTimer  = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isResOpenRef   = useRef(false);

  const [isBlogOpen, setIsBlogOpen] = useState(false);
  const blogDropdownRef = useRef<HTMLDivElement>(null);
  const blogArrowRef    = useRef<SVGSVGElement>(null);
  const blogItemsRef    = useRef<(HTMLAnchorElement | null)[]>([]);
  const blogCloseTimer  = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isBlogOpenRef   = useRef(false);

  // ── Product open ─────────────────────────────────────────────────
  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (isOpenRef.current) return;
    isOpenRef.current = true;
    setIsOpen(true);
  };

  // ── Product close ─────────────────────────────────────────────────
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => {
      if (!dropdownRef.current) { isOpenRef.current = false; setIsOpen(false); return; }
      gsap.to(dropdownRef.current, {
        y: -10,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => { isOpenRef.current = false; setIsOpen(false); },
      });
      if (arrowRef.current) {
        gsap.to(arrowRef.current, { rotation: 0, duration: 0.2, ease: 'power2.in', transformOrigin: '50% 50%' });
      }
    }, 120);
  };

  // ── Integrations open ────────────────────────────────────────────
  const openIntMenu = () => {
    if (intCloseTimer.current) clearTimeout(intCloseTimer.current);
    if (isIntOpenRef.current) return;
    isIntOpenRef.current = true;
    setIsIntOpen(true);
  };

  // ── Integrations close ───────────────────────────────────────────
  const scheduleIntClose = () => {
    intCloseTimer.current = setTimeout(() => {
      if (!intDropdownRef.current) { isIntOpenRef.current = false; setIsIntOpen(false); return; }
      gsap.to(intDropdownRef.current, {
        y: -10,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => { isIntOpenRef.current = false; setIsIntOpen(false); },
      });
      if (intArrowRef.current) {
        gsap.to(intArrowRef.current, { rotation: 0, duration: 0.2, ease: 'power2.in', transformOrigin: '50% 50%' });
      }
    }, 120);
  };

  // ── Features open ────────────────────────────────────────────────
  const openFeatMenu = () => {
    if (featCloseTimer.current) clearTimeout(featCloseTimer.current);
    if (isFeatOpenRef.current) return;
    isFeatOpenRef.current = true;
    setIsFeatOpen(true);
  };

  // ── Features close ───────────────────────────────────────────────
  const scheduleFeatClose = () => {
    featCloseTimer.current = setTimeout(() => {
      if (!featDropdownRef.current) { isFeatOpenRef.current = false; setIsFeatOpen(false); return; }
      gsap.to(featDropdownRef.current, {
        y: -10,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => { isFeatOpenRef.current = false; setIsFeatOpen(false); },
      });
      if (featArrowRef.current) {
        gsap.to(featArrowRef.current, { rotation: 0, duration: 0.2, ease: 'power2.in', transformOrigin: '50% 50%' });
      }
    }, 120);
  };

  // ── Resources open ───────────────────────────────────────────────
  const openResMenu = () => {
    if (resCloseTimer.current) clearTimeout(resCloseTimer.current);
    if (isResOpenRef.current) return;
    isResOpenRef.current = true;
    setIsResOpen(true);
  };

  // ── Resources close ──────────────────────────────────────────────
  const scheduleResClose = () => {
    resCloseTimer.current = setTimeout(() => {
      if (!resDropdownRef.current) { isResOpenRef.current = false; setIsResOpen(false); return; }
      gsap.to(resDropdownRef.current, {
        y: -10,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => { isResOpenRef.current = false; setIsResOpen(false); },
      });
      if (resArrowRef.current) {
        gsap.to(resArrowRef.current, { rotation: 0, duration: 0.2, ease: 'power2.in', transformOrigin: '50% 50%' });
      }
    }, 120);
  };

  // ── Blog open ────────────────────────────────────────────────────
  const openBlogMenu = () => {
    if (blogCloseTimer.current) clearTimeout(blogCloseTimer.current);
    if (isBlogOpenRef.current) return;
    isBlogOpenRef.current = true;
    setIsBlogOpen(true);
  };

  // ── Blog close ───────────────────────────────────────────────────
  const scheduleBlogClose = () => {
    blogCloseTimer.current = setTimeout(() => {
      if (!blogDropdownRef.current) { isBlogOpenRef.current = false; setIsBlogOpen(false); return; }
      gsap.to(blogDropdownRef.current, {
        y: -10,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => { isBlogOpenRef.current = false; setIsBlogOpen(false); },
      });
      if (blogArrowRef.current) {
        gsap.to(blogArrowRef.current, { rotation: 0, duration: 0.2, ease: 'power2.in', transformOrigin: '50% 50%' });
      }
    }, 120);
  };

  // ── animate in when Product dropdown appears ─────────────────────
  useEffect(() => {
    if (!isOpen) return;
    const dropdown = dropdownRef.current;
    const arrow    = arrowRef.current;
    if (dropdown) gsap.fromTo(dropdown, { y: -10 }, { y: 0, duration: 0.25, ease: 'power2.out' });
    if (arrow)    gsap.to(arrow, { rotation: 180, duration: 0.25, ease: 'power2.out', transformOrigin: '50% 50%' });
    const items = itemsRef.current.filter(Boolean) as HTMLAnchorElement[];
    if (items.length) gsap.fromTo(items, { y: -5 }, { y: 0, duration: 0.2, stagger: 0.05, ease: 'power2.out' });
  }, [isOpen]);

  // ── animate in when Integrations dropdown appears ───────────────
  useEffect(() => {
    if (!isIntOpen) return;
    const dropdown = intDropdownRef.current;
    const arrow    = intArrowRef.current;
    if (dropdown) gsap.fromTo(dropdown, { y: -10 }, { y: 0, duration: 0.25, ease: 'power2.out' });
    if (arrow)    gsap.to(arrow, { rotation: 180, duration: 0.25, ease: 'power2.out', transformOrigin: '50% 50%' });
    const items = intItemsRef.current.filter(Boolean) as HTMLAnchorElement[];
    if (items.length) gsap.fromTo(items, { y: -5 }, { y: 0, duration: 0.2, stagger: 0.05, ease: 'power2.out' });
  }, [isIntOpen]);

  // ── animate in when Features dropdown appears ────────────────────
  useEffect(() => {
    if (!isFeatOpen) return;
    const dropdown = featDropdownRef.current;
    const arrow    = featArrowRef.current;
    if (dropdown) gsap.fromTo(dropdown, { y: -10 }, { y: 0, duration: 0.25, ease: 'power2.out' });
    if (arrow)    gsap.to(arrow, { rotation: 180, duration: 0.25, ease: 'power2.out', transformOrigin: '50% 50%' });
    const items = featItemsRef.current.filter(Boolean) as HTMLAnchorElement[];
    if (items.length) gsap.fromTo(items, { y: -5 }, { y: 0, duration: 0.2, stagger: 0.05, ease: 'power2.out' });
  }, [isFeatOpen]);

  // ── animate in when Resources dropdown appears ───────────────────
  useEffect(() => {
    if (!isResOpen) return;
    const dropdown = resDropdownRef.current;
    const arrow    = resArrowRef.current;
    if (dropdown) gsap.fromTo(dropdown, { y: -10 }, { y: 0, duration: 0.25, ease: 'power2.out' });
    if (arrow)    gsap.to(arrow, { rotation: 180, duration: 0.25, ease: 'power2.out', transformOrigin: '50% 50%' });
    const items = resItemsRef.current.filter(Boolean) as HTMLAnchorElement[];
    if (items.length) gsap.fromTo(items, { y: -5 }, { y: 0, duration: 0.2, stagger: 0.05, ease: 'power2.out' });
  }, [isResOpen]);

  // ── animate in when Blog dropdown appears ─────────────────────────
  useEffect(() => {
    if (!isBlogOpen) return;
    const dropdown = blogDropdownRef.current;
    const arrow    = blogArrowRef.current;
    if (dropdown) gsap.fromTo(dropdown, { y: -10 }, { y: 0, duration: 0.25, ease: 'power2.out' });
    if (arrow)    gsap.to(arrow, { rotation: 180, duration: 0.25, ease: 'power2.out', transformOrigin: '50% 50%' });
    const items = blogItemsRef.current.filter(Boolean) as HTMLAnchorElement[];
    if (items.length) gsap.fromTo(items, { y: -5 }, { y: 0, duration: 0.2, stagger: 0.05, ease: 'power2.out' });
  }, [isBlogOpen]);

  return (
    <div
      id="navbar"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '1920px',
        height: '124px',
        zIndex: 9999,
      }}
    >
      {/* Background */}
      <div style={{ position: 'absolute', inset: 0, backgroundColor: '#ffffff' }} />

      {/* Logo */}
      <div style={{ position: 'absolute', left: '120px', top: '18px', width: '160px', height: '88px', overflow: 'hidden' }}>
        <Link href="/" style={{ display: 'block', width: '100%', height: '100%' }}>
          <img
            alt="Avelo"
            style={{ position: 'absolute', height: '100%', left: 0, maxWidth: 'none', top: 0, width: '100%' }}
            src={imgLogo}
          />
        </Link>
      </div>

      {/* ── Product dropdown ────────────────────────────────────────── */}
      <div
        style={{ position: 'absolute', left: '568px', top: '46px' }}
        onMouseEnter={openMenu}
        onMouseLeave={scheduleClose}
      >
        <NavBtn
          aria-haspopup="true"
          aria-expanded={isOpen}
          onClick={() => (isOpen ? scheduleClose() : openMenu())}
          style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 0' }}
        >
          Product
          <svg
            ref={arrowRef}
            width="10"
            height="6"
            viewBox="0 0 10 6"
            fill="none"
            style={{ flexShrink: 0, marginTop: '1px' }}
          >
            <path d="M1 1l4 4 4-4" stroke="#0f0f0d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </NavBtn>

        {isOpen && (
          <div
            ref={dropdownRef}
            role="menu"
            onMouseEnter={() => { if (closeTimer.current) clearTimeout(closeTimer.current); }}
            onMouseLeave={scheduleClose}
            style={{
              position: 'absolute',
              top: '40px',
              left: '0',
              backgroundColor: '#ffffff',
              boxShadow: '0px 8px 32px rgba(0,0,0,0.12)',
              borderRadius: '12px',
              padding: '8px 0',
              minWidth: '360px',
              zIndex: 10000,
              border: '1px solid rgba(0,0,0,0.06)',
              overflow: 'hidden',
            }}
          >
            {PRODUCT_ITEMS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                role="menuitem"
                ref={(el) => { itemsRef.current[idx] = el; }}
                style={{
                  display: 'block',
                  padding: '13px 24px',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '20px',
                  lineHeight: '24px',
                  color: '#0f0f0d',
                  whiteSpace: 'nowrap',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f5f5f5';
                  gsap.to(e.currentTarget, { x: 4, duration: 0.15, ease: 'power2.out' });
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  gsap.to(e.currentTarget, { x: 0, duration: 0.15, ease: 'power2.in' });
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* ── Features dropdown ───────────────────────────────────────── */}
      <div
        style={{ position: 'absolute', left: '689px', top: '46px' }}
        onMouseEnter={openFeatMenu}
        onMouseLeave={scheduleFeatClose}
      >
        <NavBtn
          aria-haspopup="true"
          aria-expanded={isFeatOpen}
          onClick={() => (isFeatOpen ? scheduleFeatClose() : openFeatMenu())}
          style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 0' }}
        >
          Features
          <svg
            ref={featArrowRef}
            width="10"
            height="6"
            viewBox="0 0 10 6"
            fill="none"
            style={{ flexShrink: 0, marginTop: '1px' }}
          >
            <path d="M1 1l4 4 4-4" stroke="#0f0f0d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </NavBtn>

        {isFeatOpen && (
          <div
            ref={featDropdownRef}
            role="menu"
            onMouseEnter={() => { if (featCloseTimer.current) clearTimeout(featCloseTimer.current); }}
            onMouseLeave={scheduleFeatClose}
            style={{
              position: 'absolute',
              top: '40px',
              left: '0',
              backgroundColor: '#ffffff',
              boxShadow: '0px 8px 32px rgba(0,0,0,0.12)',
              borderRadius: '12px',
              padding: '8px 0',
              minWidth: '480px',
              zIndex: 10000,
              border: '1px solid rgba(0,0,0,0.06)',
              overflow: 'hidden',
            }}
          >
            {FEATURES_ITEMS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                role="menuitem"
                ref={(el) => { featItemsRef.current[idx] = el; }}
                style={{
                  display: 'block',
                  padding: '13px 24px',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '20px',
                  lineHeight: '24px',
                  color: '#0f0f0d',
                  whiteSpace: 'nowrap',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f5f5f5';
                  gsap.to(e.currentTarget, { x: 4, duration: 0.15, ease: 'power2.out' });
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  gsap.to(e.currentTarget, { x: 0, duration: 0.15, ease: 'power2.in' });
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* ── Integrations dropdown ───────────────────────────────────── */}
      <div
        style={{ position: 'absolute', left: '818px', top: '46px' }}
        onMouseEnter={openIntMenu}
        onMouseLeave={scheduleIntClose}
      >
        <NavBtn
          aria-haspopup="true"
          aria-expanded={isIntOpen}
          onClick={() => (isIntOpen ? scheduleIntClose() : openIntMenu())}
          style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 0' }}
        >
          Integrations
          <svg
            ref={intArrowRef}
            width="10"
            height="6"
            viewBox="0 0 10 6"
            fill="none"
            style={{ flexShrink: 0, marginTop: '1px' }}
          >
            <path d="M1 1l4 4 4-4" stroke="#0f0f0d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </NavBtn>

        {isIntOpen && (
          <div
            ref={intDropdownRef}
            role="menu"
            onMouseEnter={() => { if (intCloseTimer.current) clearTimeout(intCloseTimer.current); }}
            onMouseLeave={scheduleIntClose}
            style={{
              position: 'absolute',
              top: '40px',
              left: '0',
              backgroundColor: '#ffffff',
              boxShadow: '0px 8px 32px rgba(0,0,0,0.12)',
              borderRadius: '12px',
              padding: '8px 0',
              minWidth: '400px',
              zIndex: 10000,
              border: '1px solid rgba(0,0,0,0.06)',
              overflow: 'hidden',
            }}
          >
            {INTEGRATIONS_ITEMS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                role="menuitem"
                ref={(el) => { intItemsRef.current[idx] = el; }}
                style={{
                  display: 'block',
                  padding: '13px 24px',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '20px',
                  lineHeight: '24px',
                  color: '#0f0f0d',
                  whiteSpace: 'nowrap',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f5f5f5';
                  gsap.to(e.currentTarget, { x: 4, duration: 0.15, ease: 'power2.out' });
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  gsap.to(e.currentTarget, { x: 0, duration: 0.15, ease: 'power2.in' });
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* ── Resources dropdown ──────────────────────────────────────── */}
      <div
        style={{ position: 'absolute', left: '978px', top: '46px' }}
        onMouseEnter={openResMenu}
        onMouseLeave={scheduleResClose}
      >
        <NavBtn
          aria-haspopup="true"
          aria-expanded={isResOpen}
          onClick={() => (isResOpen ? scheduleResClose() : openResMenu())}
          style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 0' }}
        >
          Resources
          <svg
            ref={resArrowRef}
            width="10"
            height="6"
            viewBox="0 0 10 6"
            fill="none"
            style={{ flexShrink: 0, marginTop: '1px' }}
          >
            <path d="M1 1l4 4 4-4" stroke="#0f0f0d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </NavBtn>

        {isResOpen && (
          <div
            ref={resDropdownRef}
            role="menu"
            onMouseEnter={() => { if (resCloseTimer.current) clearTimeout(resCloseTimer.current); }}
            onMouseLeave={scheduleResClose}
            style={{
              position: 'absolute',
              top: '40px',
              left: '0',
              backgroundColor: '#ffffff',
              boxShadow: '0px 8px 32px rgba(0,0,0,0.12)',
              borderRadius: '12px',
              padding: '8px 0',
              minWidth: '400px',
              zIndex: 10000,
              border: '1px solid rgba(0,0,0,0.06)',
              overflow: 'hidden',
            }}
          >
            {RESOURCES_ITEMS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                role="menuitem"
                ref={(el) => { resItemsRef.current[idx] = el; }}
                style={{
                  display: 'block',
                  padding: '13px 24px',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '20px',
                  lineHeight: '24px',
                  color: '#0f0f0d',
                  whiteSpace: 'nowrap',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f5f5f5';
                  gsap.to(e.currentTarget, { x: 4, duration: 0.15, ease: 'power2.out' });
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  gsap.to(e.currentTarget, { x: 0, duration: 0.15, ease: 'power2.in' });
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* ── Blog dropdown ────────────────────────────────────────────── */}
      <div
        style={{ position: 'absolute', left: '1124px', top: '46px' }}
        onMouseEnter={openBlogMenu}
        onMouseLeave={scheduleBlogClose}
      >
        <NavBtn
          aria-haspopup="true"
          aria-expanded={isBlogOpen}
          onClick={() => (isBlogOpen ? scheduleBlogClose() : openBlogMenu())}
          style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 0' }}
        >
          Blog
          <svg
            ref={blogArrowRef}
            width="10"
            height="6"
            viewBox="0 0 10 6"
            fill="none"
            style={{ flexShrink: 0, marginTop: '1px' }}
          >
            <path d="M1 1l4 4 4-4" stroke="#0f0f0d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </NavBtn>

        {isBlogOpen && (
          <div
            ref={blogDropdownRef}
            role="menu"
            onMouseEnter={() => { if (blogCloseTimer.current) clearTimeout(blogCloseTimer.current); }}
            onMouseLeave={scheduleBlogClose}
            style={{
              position: 'absolute',
              top: '40px',
              left: '0',
              backgroundColor: '#ffffff',
              boxShadow: '0px 8px 32px rgba(0,0,0,0.12)',
              borderRadius: '12px',
              padding: '8px 0',
              minWidth: '400px',
              zIndex: 10000,
              border: '1px solid rgba(0,0,0,0.06)',
              overflow: 'hidden',
            }}
          >
            {BLOG_ITEMS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                role="menuitem"
                ref={(el) => { blogItemsRef.current[idx] = el; }}
                style={{
                  display: 'block',
                  padding: '13px 24px',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '20px',
                  lineHeight: '24px',
                  color: '#0f0f0d',
                  whiteSpace: 'nowrap',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f5f5f5';
                  gsap.to(e.currentTarget, { x: 4, duration: 0.15, ease: 'power2.out' });
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  gsap.to(e.currentTarget, { x: 0, duration: 0.15, ease: 'power2.in' });
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>

      <NavBtn style={{ position: 'absolute', left: '1212px', top: '46px' }} onClick={() => router.push('/pricing')}>Pricing</NavBtn>

      {/* Language selector */}
      <div style={{ position: 'absolute', left: '1656px', top: '51px', display: 'flex', alignItems: 'center', gap: '4px' }}>
        <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '20px', color: '#0f0f0d' }}>Eng</span>
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path d="M1 1l5 5 5-5" stroke="#0f0f0d" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Sign in */}
      <NavBtn id="btn-sign-in" style={{ position: 'absolute', left: '1742px', top: '46px', lineHeight: '22px', padding: '5px 0' }}>
        Sign in
      </NavBtn>
    </div>
  );
}
