'use client';

const footerCols = [
  {
    heading: 'Solutions',
    links: ['Sales', 'Support', 'Education', 'Marketing', 'E-commerce'],
  },
  {
    heading: 'Integrations',
    links: ['Zapier', 'Shopify', 'HubSpot', 'Pipedrive', 'Zoho CRM', 'Salesforce', 'Google Sheets', 'WooCommerce'],
  },
  {
    heading: 'Company',
    links: ['About Us', 'Careers', 'Branding', 'Terms & Privacy'],
  },
  {
    heading: 'Customers',
    links: ['Reviews', 'Case Studies', 'Customer Stories'],
  },
  {
    heading: 'Free Tools',
    links: ['WhatsApp Link Gen', 'QR Code Gen', 'Chat Button Gen', 'ROI Calculator'],
  },
  {
    heading: 'Partner',
    links: ['Affiliate Program', 'Become a Partner'],
  },
  {
    heading: 'Resources',
    links: ['Blog', 'Webinars', 'Mobile App', 'Community', 'Help Centre', 'Developer Docs', 'Ebooks & Guides'],
  },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-[1680px] mx-auto px-[60px] py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-16">
          {/* Left: headline */}
          <div className="lg:max-w-[400px]">
            <h2 className="text-[52px] xl:text-[80px] font-bold leading-[1.05] mb-8">
              Grow Better <br /> with{' '}
              <span className="text-[#32D851]">Avelo</span>
              <br />
              today
            </h2>

            {/* Social links */}
            <div className="flex gap-4 mt-6">
              {['Twitter', 'LinkedIn', 'Instagram', 'YouTube'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#32D851] hover:text-[#32D851] transition-all"
                  aria-label={social}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Right: nav columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
            {footerCols.map((col) => (
              <div key={col.heading}>
                <h3 className="text-[16px] font-semibold text-[#32D851] mb-4">
                  {col.heading}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-[14px] text-white/70 hover:text-white transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#32D851] rounded-lg flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1C3.69 1 1 3.69 1 7s2.69 6 6 6c.67 0 1.32-.11 1.93-.31l2.5 1.51-.6-2.41A5.96 5.96 0 0013 7c0-3.31-2.69-6-6-6z" fill="white"/>
              </svg>
            </div>
            <span className="text-[16px] font-bold">avelo</span>
          </div>
          <p className="text-[13px] text-white/40">
            © {new Date().getFullYear()} Avelo Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[13px] text-white/40 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-[13px] text-white/40 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
