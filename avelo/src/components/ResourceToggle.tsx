'use client';

const imgKnob = "/figma-assets/ResourcesButtonGenerator/Ellipse3192.png";

export default function ResourceToggle({
  left,
  top,
  checked,
  onChange,
}: {
  left: number | string;
  top: number;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      style={{
        position: 'absolute',
        left,
        top,
        width: '246px',
        height: '98px',
        borderRadius: '60px',
        border: '1px solid #ccc',
        backgroundColor: checked ? '#e9fbee' : '#ffffff',
        boxShadow: 'inset 0px 2px 2px 0px rgba(0,0,0,0.1)',
        cursor: 'pointer',
        padding: 0,
        WebkitAppearance: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '11.5px',
          left: checked ? 'calc(100% - 86px)' : '11px',
          width: '75px',
          height: '75px',
          borderRadius: '50%',
          overflow: 'hidden',
          transition: 'left 0.2s ease',
        }}
      >
        <img alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} src={imgKnob} />
      </div>
    </button>
  );
}
