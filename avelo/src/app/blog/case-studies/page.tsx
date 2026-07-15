'use client';
import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import BlogAccentLine from '@/components/BlogAccentLine';
import CaseStudyBlock from '@/components/CaseStudyBlock';

const F = 'Inter, sans-serif';
const imgEllipse90 = '/figma-assets/Blog/Ellipse90.png';
const imgEllipse94 = '/figma-assets/Blog/Ellipse94.png';

export default function CaseStudiesPage() {
  return (
    <div style={{ width: '1920px', position: 'relative', backgroundColor: '#ffffff' }}>
      <Navbar />

      <p style={{ position: 'absolute', left: '50%', top: '264px', width: '1398px', transform: 'translateX(-50%)', textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: '100px', color: '#0f0f0d', margin: 0 }}>
        In-Depth Case Studies
      </p>
      <p style={{ position: 'absolute', left: '50%', top: '488px', width: '864px', transform: 'translateX(-50%)', textAlign: 'center', fontFamily: F, fontWeight: 400, fontSize: '25px', color: 'rgba(0,0,0,0.7)', margin: 0 }}>
        Detailed analysis of how businesses transformed their customer engagement with Avelo
      </p>

      <BlogAccentLine left={0} top={516} src={imgEllipse90} />
      <BlogAccentLine left="calc(100% - 10px)" top={489} src={imgEllipse94} />

      <div style={{ position: 'relative', paddingTop: '689px', paddingBottom: '80px', display: 'flex', flexDirection: 'column', gap: '80px', alignItems: 'center' }}>
        <CaseStudyBlock
          industry="E-commerce"
          duration="6 months"
          teamSize="50-100 employees"
          title="How UrbanStyle Recovered $2.4M in Abandoned Carts"
          intro="UrbanStyle Fashion, a leading online fashion retailer, was losing millions in revenue due to cart abandonment. Traditional email recovery campaigns had a dismal 8% open rate."
          challengeText={'65% cart abandonment rate costing $4M+ annually\nEmail recovery campaigns with only 8% open rates\nNo real-time customer engagement during shopping journey\nLimited personalization in follow-up communications'}
          challengeImg="/figma-assets/Blog/Challenge1.png"
          solutionText={'Implemented automated WhatsApp cart recovery messages within 1 hour of abandonment\nCreated personalized product recommendation flows based on browsing history\nSet up real-time order tracking and delivery updates\nDeployed AI chatbot for instant size and style queries'}
          solutionImg="/figma-assets/Blog/Solution1.png"
          resultsHeading="Results After 3 weeks"
          resultsBlurb="WhatsApp's high engagement rates and instant delivery made cart recovery messages 12x more effective than email campaigns."
          stats={[
            { value: '42%', label: 'Cart Recovery Rate +34%' },
            { value: '$2.4M', label: 'Revenue Recovered in 6 months' },
            { value: '96%', label: 'Message Open Rate +88%' },
            { value: '4.8/5', label: 'Customer Satisfaction +1.2 points' },
          ]}
        />
        <CaseStudyBlock
          industry="Education"
          duration="8 months"
          teamSize="20-50 employees"
          title="EduPro Academy: Scaling to 10,000 Students with AI"
          intro="EduPro Academy needed to scale their student support without proportionally increasing staff costs. Their support team was overwhelmed with repetitive queries."
          challengeText={'Support team handling 500+ queries daily\n80% of queries were repetitive (fees, schedules, admissions)\nAverage response time of 4+ hours\nHigh student churn due to poor communication'}
          challengeImg="/figma-assets/Blog/Challenge2.png"
          solutionText={'Deployed AI-powered chatbot trained on 1,000+ common queries\nAutomated course enrollment and payment reminders\nCreated personalized study material delivery via WhatsApp\nImplemented smart routing for complex queries to human agent'}
          solutionImg="/figma-assets/Blog/Solution2.png"
          resultsHeading="Results After 4 weeks"
          resultsBlurb="AI automation handled 70% of queries instantly, allowing the support team to focus on high-value student interactions."
          stats={[
            { value: '-70%', label: 'Cart Recovery Rate +34%' },
            { value: '+45%', label: 'Revenue Recovered in 6 months' },
            { value: '<30 sec', label: 'Enrollment Rate YoY growth' },
            { value: '$180K', label: 'Cost Savings annually' },
          ]}
          showDownloadCta
        />
        <CaseStudyBlock
          industry="Healthcare"
          duration="4 months"
          teamSize="100-200 employees"
          title="HealthFirst Clinic: Reducing No-Shows by 80%"
          intro="HealthFirst Clinic was losing $50K monthly due to appointment no-shows. Phone-based reminders were ineffective and time-consuming."
          challengeText={'25% appointment no-show rate\n$50K monthly revenue loss\nStaff spending 3 hours daily on reminder calls\nNo efficient way to reschedule missed appointments'}
          challengeImg="/figma-assets/Blog/Challenge3.png"
          solutionText={'Automated WhatsApp appointment reminders 24 hours before\nOne-click confirmation and rescheduling\nReal-time prescription and lab report delivery\nPost-visit follow-up and feedback collection'}
          solutionImg="/figma-assets/Blog/Solution3.png"
          resultsHeading="Results After 2 weeks"
          resultsBlurb="Automated WhatsApp reminders with one-click actions reduced no-shows by 80%, recovering $480K annually."
          stats={[
            { value: '5%', label: 'No-Show Rate -80%' },
            { value: '$40K', label: 'Revenue Recovered per month' },
            { value: '15 hrs', label: 'Staff Time Saved per week' },
            { value: '4.9/5', label: 'Patient Satisfaction +0.8 points' },
          ]}
          showDownloadCta
        />
        <CaseStudyBlock
          industry="SaaS"
          duration="12 months"
          teamSize="200-500 employees"
          title="TechHub Solutions: Cutting Churn by 35%"
          intro="TechHub Solutions faced high customer churn due to slow support response times and lack of proactive engagement during critical onboarding phases."
          challengeText={'18% annual customer churn rate\nAverage support response time of 6+ hours\nPoor onboarding completion rate (45%)\nLimited proactive customer engagement'}
          challengeImg="/figma-assets/Blog/Challenge4.png"
          solutionText={'Implemented 24/7 AI support for technical queries\nCreated personalized onboarding journeys via WhatsApp\nSet up proactive usage alerts and feature recommendations\nDeployed broadcast campaigns for product updates and tips'}
          solutionImg="/figma-assets/Blog/Solution4.png"
          resultsHeading="Results After 6 weeks"
          resultsBlurb="Automated WhatsApp reminders with one-click actions reduced no-shows by 80%, recovering $480K annually."
          stats={[
            { value: '11.7%', label: 'Customer Churn -35%' },
            { value: '28 min', label: 'Response Time -92%' },
            { value: '82%', label: 'Onboarding Completion +37%' },
            { value: '68', label: 'NPS Score +40 points' },
          ]}
          showDownloadCta
        />
      </div>

      <div style={{ position: 'relative', padding: '0 120px 120px' }}>
        <FooterSection />
      </div>
    </div>
  );
}
