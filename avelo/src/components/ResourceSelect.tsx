'use client';
import { useEffect, useRef, useState } from 'react';

const F = 'Inter, sans-serif';

export default function ResourceSelect({
  value,
  options,
  onChange,
}: {
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  return (
    <div ref={rootRef} style={{ position: 'relative', width: '100%', height: '100%' }}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        style={{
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
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
        }}
      >
        <span>{value}</span>
        <svg
          width="14"
          height="8"
          viewBox="0 0 14 8"
          fill="none"
          style={{ flexShrink: 0, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }}
        >
          <path d="M1 1l6 6 6-6" stroke="#0f0f0d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            width: '100%',
            marginTop: 0,
            backgroundColor: '#ffffff',
            border: '1px solid #ccc',
            borderRadius: '12px',
            boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)',
            overflow: 'hidden',
            zIndex: 50,
          }}
        >
          {options.map((opt) => {
            const selected = opt === value;
            return (
              <div
                key={opt}
                role="option"
                aria-selected={selected}
                onClick={() => { onChange(opt); setOpen(false); }}
                style={{
                  height: '82px',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 20px',
                  fontFamily: F,
                  fontSize: '20px',
                  color: '#0f0f0d',
                  backgroundColor: selected ? '#e9fbee' : '#ffffff',
                  cursor: 'pointer',
                  boxSizing: 'border-box',
                }}
                onMouseEnter={(e) => { if (!selected) e.currentTarget.style.backgroundColor = '#f5f5f5'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = selected ? '#e9fbee' : '#ffffff'; }}
              >
                {opt}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
