'use client';

const F = 'Inter, sans-serif';
const imgStatEllipse = '/figma-assets/Blog/StatEllipse.png';

export default function CaseStudyStatBadge({ value, label }: { value: string; label: string }) {
  return (
    <div style={{ width: '260px' }}>
      <div style={{ position: 'relative', width: '260px', height: '319.091px' }}>
        <div style={{ transform: 'scaleY(-1)', width: '100%', height: '100%' }}>
          <div
            style={{
              width: '260px',
              height: '319.091px',
              borderBottomLeftRadius: '141.818px',
              borderBottomRightRadius: '141.818px',
              backgroundImage: 'linear-gradient(to bottom, #00bb5a, rgba(0,187,90,0.6))',
            }}
          />
        </div>
        <div style={{ position: 'absolute', left: 0, top: '189.07px', width: '260px', height: '260px', transform: 'scaleY(-1)' }}>
          <img alt="" style={{ width: '100%', height: '100%', display: 'block' }} src={imgStatEllipse} />
        </div>
        <p
          style={{
            position: 'absolute',
            left: '50%',
            top: '204px',
            width: '198.713px',
            transform: 'translateX(-50%)',
            textAlign: 'center',
            margin: 0,
            fontFamily: F,
            fontWeight: 600,
            fontSize: '48px',
            lineHeight: '48px',
            color: '#ffffff',
          }}
        >
          {value}
        </p>
      </div>
      <p style={{ marginTop: '16px', textAlign: 'center', fontFamily: F, fontWeight: 500, fontSize: '20px', color: 'rgba(0,0,0,0.7)' }}>
        {label}
      </p>
    </div>
  );
}
