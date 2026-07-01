'use client';

interface HeroProps {
  onOpenForm: () => void;
}

const trustedLogos = [
  { name: 'indGo', src: '/logos/indigo.svg', w: 100 },
  { name: 'adani', src: '/logos/adani.svg', w: 80 },
  { name: 'vivo', src: '/logos/vivo.svg', w: 60 },
  { name: 'Skits', src: '/logos/skits.svg', w: 70 },
];

export default function Hero({ onOpenForm }: HeroProps) {
  return (
    <section className="relative pt-[78px] min-h-screen bg-white overflow-hidden">
      {/* Subtle side green lines */}
      <div className="absolute left-0 top-[30%] w-[6px] h-[120px] bg-[#BBF3C6] rounded-r-full opacity-70" />
      <div className="absolute right-0 top-[30%] w-[6px] h-[120px] bg-[#BBF3C6] rounded-l-full opacity-70" />

      <div className="relative max-w-[1680px] mx-auto px-[60px] pt-20 pb-16 text-center">
        {/* Headline */}
        <h1 className="text-[72px] xl:text-[100px] font-bold text-[#0F0F0D] leading-[1.05] tracking-tight mb-8">
          Grow your bu<span className="italic">i</span>sness
          <br />
          on{' '}
          <span className="text-[#32D851]">WhatsApp</span>
        </h1>

        {/* Subheading */}
        <p className="text-[18px] xl:text-[25px] font-normal text-[#0F0F0D] leading-[1.6] max-w-[750px] mx-auto mb-12">
          The complete platform for WhatsApp Business API. Automate marketing
          campaigns, accelerate sales pipelines, and deliver exceptional 24/7
          customer support—all from one unified, AI-powered workspace designed
          for modern businesses.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
          {/* Book a Demo – dark pill with green border */}
          <div className="btn-gradient-border">
            <button
              onClick={onOpenForm}
              className="px-10 py-5 bg-[#0F0F0D] text-white text-[18px] font-semibold rounded-[28px] hover:bg-[#1a1a18] transition-colors whitespace-nowrap"
            >
              Book a Demo
            </button>
          </div>

          {/* Request a Quote – green gradient fill */}
          <button
            onClick={onOpenForm}
            className="px-10 py-[22px] text-white text-[18px] font-semibold rounded-[30px] whitespace-nowrap"
            style={{
              background: 'linear-gradient(135deg, #32D851 0%, #2AB845 100%)',
            }}
          >
            Request a Quote
          </button>
        </div>

        {/* Divider line + trusted */}
        <div className="flex items-center gap-6 justify-center mb-8">
          <div className="flex-1 max-w-[350px] h-px bg-gray-200" />
          <p className="text-[16px] xl:text-[20px] font-medium text-[#B7B7B7] uppercase tracking-widest whitespace-nowrap">
            Trusted by 10.000+ Businesses
          </p>
          <div className="flex-1 max-w-[350px] h-px bg-gray-200" />
        </div>

        {/* Trusted logos */}
        <div className="flex items-center justify-center gap-10 flex-wrap mt-6">
          {/* IndGo */}
          <div className="flex items-center gap-1.5 opacity-70 hover:opacity-100 transition-opacity">
            <div className="w-5 h-5 rounded bg-[#006EC7] flex items-center justify-center">
              <span className="text-white text-[9px] font-bold">iG</span>
            </div>
            <span className="text-[18px] font-bold text-[#0F0F0D]">IndiGo</span>
          </div>
          {/* Adani */}
          <div className="opacity-70 hover:opacity-100 transition-opacity">
            <span className="text-[18px] font-bold text-[#003087] tracking-wide">adani</span>
          </div>
          {/* Vivo */}
          <div className="opacity-70 hover:opacity-100 transition-opacity">
            <span className="text-[18px] font-bold text-[#415FFF] italic">vivo</span>
          </div>
          {/* Skits */}
          <div className="flex items-center gap-1 opacity-70 hover:opacity-100 transition-opacity">
            <div className="w-5 h-5 rounded-sm bg-[#FF6B35]" />
            <span className="text-[18px] font-bold text-[#0F0F0D]">Skits</span>
          </div>
          {/* Generic circle indicator */}
          <div className="w-8 h-8 rounded-full bg-[#32D851] opacity-70" />
        </div>
      </div>
    </section>
  );
}
