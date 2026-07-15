'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import BlogAccentLine from '@/components/BlogAccentLine';

const F = 'Inter, sans-serif';
const imgEllipse90 = '/figma-assets/Blog/Ellipse90.png';
const imgEllipse94 = '/figma-assets/Blog/Ellipse94.png';
const imgSearch = '/figma-assets/Blog/SearchIcon.svg';
const imgArrow = '/figma-assets/Blog/Arrow15.svg';

const CATEGORIES = ['View All', 'Marketing', 'Support', 'E- Commerce', 'Product Updates', 'Guides'];

const POSTS = [
  {
    img: '/figma-assets/Blog/ListCard1.png', category: 'Marketing', date: 'Jan 16, 2026', readTime: '1 min read',
    title: 'How to automate customer support without losing the human touch',
    excerpt: "Automation doesn't have to mean robotic. Learn how to balance AI efficiency with genuine human empathy in your support workflows.",
  },
  {
    img: '/figma-assets/Blog/ListCard4.png', category: 'Marketing', date: 'Jan 16, 2026', readTime: '1 min read',
    title: 'Is WhatsApp API Right for Small Businesses?',
    excerpt: 'Breaking down the costs, benefits, and technical requirements of upgrading from the Business App to the Cloud API.',
  },
  {
    img: '/figma-assets/Blog/ListCard2.png', category: 'Marketing', date: 'Jan 16, 2026', readTime: '2 min read',
    title: 'The Ultimate Guide to WhatsApp Marketing in 2025',
    excerpt: 'Discover the strategies that are shaping the future of conversational commerce. From AI agents to interactive catalog flows.',
  },
  {
    img: '/figma-assets/Blog/ListCard5.png', category: 'Marketing', date: 'Jan 16, 2026', readTime: '1 min read',
    title: 'Case Study: How Urban Styles Increased Revenue by 40%',
    excerpt: 'A deep dive into how a fashion brand used Avelo to transform their customer engagement strategy.',
  },
  {
    img: '/figma-assets/Blog/ListCard3.png', category: 'Marketing', date: 'Jan 16, 2026', readTime: '1 min read',
    title: 'New Feature: WhatsApp Flows for Lead Qualification',
    excerpt: 'Introducing our new drag-and-drop builder for creating complex forms within WhatsApp.',
  },
  {
    img: '/figma-assets/Blog/ListCard6.png', category: 'Marketing', date: 'Jan 16, 2026', readTime: '1 min read',
    title: 'Boosting E-commerce Sales with Abandoned Cart Recovery',
    excerpt: 'WhatsApp has a 98% open rate. Learn how to leverage this for recovering lost sales with timely, personalized reminders.',
  },
];

function ListCard({ post }: { post: (typeof POSTS)[number] }) {
  return (
    <div className="gsap-blog-card" style={{ position: 'relative', width: '776px' }}>
      <div style={{ position: 'relative', width: '776px', height: '527px', borderRadius: '24px', overflow: 'hidden' }}>
        <img alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} src={post.img} />
        <div
          style={{
            position: 'absolute', left: 0, bottom: 0, width: '100%', height: '140px',
            backdropFilter: 'blur(12.5px)', backgroundColor: 'rgba(217,217,217,0.1)',
            border: '1px solid rgba(255,255,255,0.4)', boxSizing: 'border-box',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 38px',
          }}
        >
          <div>
            <p style={{ margin: 0, fontFamily: F, fontWeight: 600, fontSize: '25px', color: '#ffffff' }}>{post.category}</p>
            <p style={{ margin: 0, fontFamily: F, fontWeight: 400, fontSize: '25px', color: '#ffffff' }}>{post.date}</p>
          </div>
          <p style={{ margin: 0, fontFamily: F, fontWeight: 400, fontSize: '25px', color: '#ffffff' }}>{post.readTime}</p>
        </div>
      </div>
      <p style={{ margin: '30px 0 0', fontFamily: F, fontWeight: 700, fontSize: '25px', lineHeight: '32px', color: '#000000', textDecoration: 'underline' }}>
        {post.title}
      </p>
      <p style={{ margin: '20px 0 0', fontFamily: F, fontWeight: 400, fontSize: '22px', lineHeight: '32px', color: 'rgba(0,0,0,0.65)' }}>
        {post.excerpt}
      </p>
      <a href="#" style={{ marginTop: '20px', display: 'inline-flex', alignItems: 'center', gap: '10px', fontFamily: F, fontWeight: 700, fontSize: '22px', color: '#000000', textDecoration: 'none' }}>
        Read post
        <img alt="" style={{ width: '16px', height: '16px' }} src={imgArrow} />
      </a>
    </div>
  );
}

export default function BlogIndexPage() {
  const [activeCategory, setActiveCategory] = useState('View All');
  const [search, setSearch] = useState('');

  return (
    <div style={{ width: '1920px', height: '6674px', position: 'relative', backgroundColor: '#ffffff', overflow: 'hidden' }}>
      <Navbar />

      <p style={{ position: 'absolute', left: '50%', top: '264px', width: '942px', transform: 'translateX(-50%)', textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: '100px', color: '#0f0f0d', margin: 0 }}>
        Insights &amp; Updates
      </p>
      <p style={{ position: 'absolute', left: '50%', top: '401px', width: '700px', transform: 'translateX(-50%)', textAlign: 'center', fontFamily: F, fontWeight: 400, fontSize: '25px', lineHeight: '35px', color: '#000000', margin: 0 }}>
        Expert advice, industry trends, and product updates to help you grow your business on WhatsApp.
      </p>

      <BlogAccentLine left={0} top={516} src={imgEllipse90} />
      <BlogAccentLine left="calc(100% - 10px)" top={489} src={imgEllipse94} />

      {/* Search bar */}
      <div style={{ position: 'absolute', left: '261px', top: '518px', width: '1398px', height: '90px', borderRadius: '45px', border: '1px solid #ccc', backgroundColor: '#ffffff', boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 42px', gap: '20px' }}>
        <img alt="" style={{ width: '35px', height: '35px' }} src={imgSearch} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search articles"
          style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: F, fontWeight: 400, fontSize: '25px', color: '#0f0f0d' }}
        />
      </div>

      {/* Featured article banner */}
      <div style={{ position: 'absolute', left: '120px', top: '694px', width: '1680px' }}>
        <div style={{ position: 'relative', width: '1680px', height: '752px', borderRadius: '24px', overflow: 'hidden' }}>
          <img alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} src="/figma-assets/Blog/FeaturedHubSpot.png" />
        </div>
      </div>

      {/* Category tabs */}
      <div style={{ position: 'absolute', left: '120px', top: '1532px', display: 'flex', gap: '60px', alignItems: 'baseline' }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              fontFamily: F, fontWeight: cat === 'View All' ? 400 : 600,
              fontSize: cat === 'View All' ? '25px' : '30px',
              color: activeCategory === cat ? '#32d851' : '#0f0f0d',
              borderBottom: activeCategory === cat ? '2px solid #32d851' : 'none',
              paddingBottom: '4px',
            }}
          >
            {cat}
          </button>
        ))}
      </div>
      <div style={{ position: 'absolute', left: '120px', top: '1621px', width: '1680px', height: '1px', backgroundColor: '#d9d9d9' }} />

      {/* Post grid — 2 columns x 3 rows */}
      <div style={{ position: 'absolute', left: '120px', top: '1724px', display: 'grid', gridTemplateColumns: '776px 776px', columnGap: '128px', rowGap: '80px' }}>
        {POSTS.map((post) => (
          <ListCard key={post.title} post={post} />
        ))}
      </div>

      {/* Newsletter */}
      <div style={{ position: 'absolute', left: '261px', top: '4757px', width: '1398px', height: '613px', borderRadius: '24px', border: '1px solid #ccc', backgroundColor: '#ffffff', boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.25)' }}>
        <p style={{ position: 'absolute', left: '126px', top: '106px', width: '650px', fontFamily: F, fontWeight: 700, fontSize: '40px', lineHeight: '48px', color: '#0f0f0d', margin: 0 }}>
          Subscribe to our newsletter
        </p>
        <p style={{ position: 'absolute', right: '126px', top: '116px', width: '435px', textAlign: 'right', fontFamily: F, fontWeight: 400, fontSize: '20px', lineHeight: '30px', color: 'rgba(0,0,0,0.6)', margin: 0 }}>
          Get the latest updates, tips, and industry trends delivered straight to your inbox. No spam, we promise.
        </p>
        <div style={{ position: 'absolute', left: '283px', top: '382px', width: '832px', height: '90px', borderRadius: '45px', border: '1px solid #000000', backgroundColor: '#ffffff', boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 32px' }}>
          <input
            type="email"
            placeholder="Enter your Email"
            style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontFamily: F, fontWeight: 400, fontSize: '22px', color: 'rgba(0,0,0,0.6)' }}
          />
        </div>
        <button
          type="button"
          className="gsap-blog-btn"
          style={{ position: 'absolute', left: '848px', top: '382px', width: '267px', height: '90px', borderRadius: '45px', border: 'none', backgroundColor: '#101010', cursor: 'pointer', fontFamily: F, fontWeight: 700, fontSize: '22px', color: '#ffffff' }}
        >
          Subscribe
        </button>
      </div>

      <div style={{ position: 'absolute', top: '5553px', left: '120px', width: '1680px', height: '847px' }}>
        <FooterSection />
      </div>
    </div>
  );
}
