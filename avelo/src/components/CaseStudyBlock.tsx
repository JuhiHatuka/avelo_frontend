'use client';
import CaseStudyStatBadge from '@/components/CaseStudyStatBadge';

const F = 'Inter, sans-serif';

const imgDotA = '/figma-assets/Blog/DotClusterA.png';
const imgDotB = '/figma-assets/Blog/DotClusterB.png';

export interface CaseStudyStat {
  value: string;
  label: string;
}

export default function CaseStudyBlock({
  industry,
  duration,
  teamSize,
  title,
  intro,
  challengeText,
  challengeImg,
  solutionText,
  solutionImg,
  resultsHeading,
  resultsBlurb,
  stats,
  showDownloadCta = false,
}: {
  industry: string;
  duration: string;
  teamSize: string;
  title: string;
  intro: string;
  challengeText: string;
  challengeImg: string;
  solutionText: string;
  solutionImg: string;
  resultsHeading: string;
  resultsBlurb: string;
  stats: [CaseStudyStat, CaseStudyStat, CaseStudyStat, CaseStudyStat];
  showDownloadCta?: boolean;
}) {
  return (
    <div className="gsap-blog-card" style={{ position: 'relative', width: '1799px', borderRadius: '24px', border: '1px solid #ccc', backgroundColor: '#ffffff', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)', padding: '70px 104px', boxSizing: 'border-box', overflow: 'hidden' }}>
      <img alt="" src={imgDotA} style={{ position: 'absolute', right: '150px', top: '80px', width: '400px', height: '400px', pointerEvents: 'none' }} />
      <img alt="" src={imgDotB} style={{ position: 'absolute', left: '0px', top: '750px', width: '400px', height: '400px', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', display: 'flex', gap: '60px', alignItems: 'baseline' }}>
        <span style={{ fontFamily: F, fontWeight: 700, fontSize: '30px', color: '#32d851' }}>{industry}</span>
        <span style={{ fontFamily: F, fontWeight: 400, fontSize: '24px', color: '#0f0f0d' }}>{duration}</span>
        <span style={{ fontFamily: F, fontWeight: 400, fontSize: '24px', color: '#0f0f0d' }}>{teamSize}</span>
      </div>

      <h2 style={{ position: 'relative', margin: '20px 0 0', fontFamily: F, fontWeight: 700, fontSize: '50px', lineHeight: '60px', color: '#0f0f0d', maxWidth: '900px' }}>
        {title}
      </h2>
      <p style={{ position: 'relative', margin: '20px 0 0', fontFamily: F, fontWeight: 400, fontSize: '25px', lineHeight: '35px', color: 'rgba(0,0,0,0.7)', maxWidth: '900px' }}>
        {intro}
      </p>

      <div style={{ position: 'relative', display: 'flex', gap: '60px', marginTop: '60px' }}>
        <div style={{ flex: 1 }}>
          <p style={{ margin: '0 0 20px', fontFamily: F, fontWeight: 700, fontSize: '35px', color: '#0f0f0d' }}>The Challenge</p>
          <div style={{ width: '100%', aspectRatio: '691 / 492', borderRadius: '20px', overflow: 'hidden', marginBottom: '20px' }}>
            <img alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} src={challengeImg} />
          </div>
          <p style={{ margin: 0, fontFamily: F, fontWeight: 400, fontSize: '22px', lineHeight: '32px', color: '#0f0f0d', whiteSpace: 'pre-line' }}>{challengeText}</p>
        </div>
        <div style={{ flex: 1 }}>
          <p style={{ margin: '0 0 20px', fontFamily: F, fontWeight: 700, fontSize: '35px', color: '#0f0f0d' }}>The Solution</p>
          <div style={{ width: '100%', aspectRatio: '691 / 461', borderRadius: '20px', overflow: 'hidden', marginBottom: '20px' }}>
            <img alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} src={solutionImg} />
          </div>
          <p style={{ margin: 0, fontFamily: F, fontWeight: 400, fontSize: '22px', lineHeight: '32px', color: '#0f0f0d', whiteSpace: 'pre-line' }}>{solutionText}</p>
        </div>
      </div>

      <p style={{ position: 'relative', margin: '80px 0 30px', fontFamily: F, fontWeight: 700, fontSize: '35px', color: '#0f0f0d' }}>{resultsHeading}</p>
      <div style={{ position: 'relative', display: 'flex', gap: '40px', justifyContent: 'space-between' }}>
        {stats.map((s) => (
          <CaseStudyStatBadge key={s.label} value={s.value} label={s.label} />
        ))}
      </div>

      <p style={{ position: 'relative', margin: '40px 0 0', fontFamily: F, fontWeight: 400, fontSize: '25px', lineHeight: '35px', color: '#0f0f0d', maxWidth: '900px' }}>
        {resultsBlurb}
      </p>

      {showDownloadCta && (
        <div style={{ position: 'relative', marginTop: '30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '20px', border: '1px solid #ccc', padding: '30px 50px' }}>
          <p style={{ margin: 0, fontFamily: F, fontWeight: 400, fontSize: '25px', color: '#0f0f0d' }}>Want the full case study?</p>
          <button
            type="button"
            className="gsap-blog-btn"
            style={{ flexShrink: 0, marginLeft: '40px', width: '324px', height: '76px', borderRadius: '30px', border: 'none', cursor: 'pointer', backgroundImage: 'linear-gradient(97deg, rgb(50,216,81) 1%, rgb(42,184,69) 103%)', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)', fontFamily: F, fontWeight: 700, fontSize: '20px', color: '#ffffff' }}
          >
            DOWNLOAD PDF
          </button>
        </div>
      )}
    </div>
  );
}
