'use client';

export default function BlogAccentLine({ left, top, src }: { left: number | string; top: number; src: string }) {
  return (
    <div style={{ position: 'absolute', left, top, width: '10px', height: '200px' }}>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'visible' }}>
        <img alt="" style={{ width: '100%', height: '100%', maxWidth: 'none', objectFit: 'contain' }} src={src} />
      </div>
    </div>
  );
}
