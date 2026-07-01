// Product page footer — matches the existing footer used in the home page
// Black rounded card with "Grow Better with Avelo today" + nav columns

export default function ProductFooter() {
  const colStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  };
  const headerStyle: React.CSSProperties = {
    fontFamily: 'Inter, sans-serif',
    fontWeight: 600,
    fontSize: '20px',
    color: '#32d851',
    marginBottom: '8px',
  };
  const linkStyle: React.CSSProperties = {
    fontFamily: 'Inter, sans-serif',
    fontWeight: 400,
    fontSize: '20px',
    color: '#fff',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
    textAlign: 'left',
    lineHeight: '32px',
  };

  return (
    <div
      id="product-footer"
      style={{ width: '1680px', height: '847px', background: '#000', borderRadius: '24px', position: 'relative', overflow: 'hidden', margin: '0 120px' }}
    >
      {/* "Grow Better with Avelo today" */}
      <div style={{ position: 'absolute', top: '206px', left: '125px', width: '610px', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '100px', lineHeight: '120px', color: '#fff' }}>
        <p style={{ margin: 0 }}>Grow Better</p>
        <p style={{ margin: 0 }}>
          with <span style={{ color: '#32d851' }}>Avelo</span>
        </p>
        <p style={{ margin: 0 }}>today</p>
      </div>

      {/* Nav columns */}
      <div style={{ position: 'absolute', top: '77px', left: '968px', display: 'flex', gap: '60px' }}>

        {/* Solutions */}
        <div style={colStyle}>
          <span style={headerStyle}>Solutions</span>
          {['Sales', 'Support', 'Education', 'Marketing', 'E-commerce'].map(l => (
            <button key={l} style={linkStyle} className="gsap-btn">{l}</button>
          ))}
        </div>

        {/* Company */}
        <div style={colStyle}>
          <span style={headerStyle}>Company</span>
          {['About Us', 'Careers', 'Branding', 'Terms & Privacy'].map(l => (
            <button key={l} style={linkStyle} className="gsap-btn">{l}</button>
          ))}
        </div>

        {/* Resources */}
        <div style={colStyle}>
          <span style={headerStyle}>Resources</span>
          {['Blog', 'Webinars', 'Mobile App', 'Community', 'Help Centre', 'Developer Docs', 'Ebooks & Guides'].map(l => (
            <button key={l} style={linkStyle} className="gsap-btn">{l}</button>
          ))}
        </div>

      </div>

      <div style={{ position: 'absolute', top: '386px', left: '968px', display: 'flex', gap: '60px' }}>

        {/* Integrations */}
        <div style={colStyle}>
          <span style={headerStyle}>Integrations</span>
          {['Zapier', 'Shopify', 'HubSpot', 'Pipedrive', 'Zoho CRM', 'Salesforce', 'Google Sheets', 'Woo Commerce'].map(l => (
            <button key={l} style={linkStyle} className="gsap-btn">{l}</button>
          ))}
        </div>

        {/* Customers */}
        <div style={colStyle}>
          <span style={headerStyle}>Customers</span>
          {['Reviews', 'Case Studies', 'Customer Stories'].map(l => (
            <button key={l} style={linkStyle} className="gsap-btn">{l}</button>
          ))}
          <span style={{ ...headerStyle, marginTop: '24px' }}>Partner</span>
          {['Affiliate Program', 'Become a Partner'].map(l => (
            <button key={l} style={linkStyle} className="gsap-btn">{l}</button>
          ))}
        </div>

        {/* Free Tools */}
        <div style={colStyle}>
          <span style={headerStyle}>Free Tools</span>
          {['WhatsApp Link Gen', 'QR Code Gen', 'Chat Button Gen', 'ROI Calculator'].map(l => (
            <button key={l} style={linkStyle} className="gsap-btn">{l}</button>
          ))}
        </div>

      </div>
    </div>
  );
}
