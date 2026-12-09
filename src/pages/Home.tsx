import React from 'react';

export default function Home() {
  // General layout styles
  const containerStyle: React.CSSProperties = {
    minHeight: '100vh',
    backgroundColor: '#09090b',
    color: '#fff',
    fontFamily: 'Arial, sans-serif',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '0',
    boxSizing: 'border-box',
  };

  const contentWrapperStyle: React.CSSProperties = {
    width: '100%',
    maxWidth: '1200px',
    padding: '0 20px',
    boxSizing: 'border-box',
  };

  // Navbar
  const navbarStyle: React.CSSProperties = {
    position: 'sticky',
    top: 0,
    width: '100%',
    backgroundColor: '#121216',
    padding: '12px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #27272a',
    zIndex: 1000,
  };

  const brandStyle: React.CSSProperties = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    background: 'linear-gradient(90deg, #a855f7, #06b6d4)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  };

  const navLinkStyle: React.CSSProperties = {
    marginLeft: '20px',
    cursor: 'pointer',
    color: '#fff',
    opacity: 0.85,
    textDecoration: 'none',
  };

  // Hero
  const heroStyle: React.CSSProperties = {
    textAlign: 'center',
    margin: '40px 0',
    maxWidth: '800px',
    width: '100%',
  };

  const badgeStyle: React.CSSProperties = {
    display: 'inline-block',
    backgroundColor: '#06b6d4',
    color: '#09090b',
    padding: '4px 12px',
    borderRadius: '9999px',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    marginBottom: '12px',
  };

  const titleStyle: React.CSSProperties = {
    background: 'linear-gradient(90deg, #a855f7, #06b6d4)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontSize: '3rem',
    fontWeight: 'bold',
    margin: '0 0 20px 0',
  };

  const subtitleStyle: React.CSSProperties = {
    fontSize: '1.2rem',
    opacity: 0.9,
    marginBottom: '8px',
  };

  const subsubtitleStyle: React.CSSProperties = {
    fontSize: '1rem',
    opacity: 0.7,
  };

  // Pricing
  const pricingContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    justifyContent: 'center',
    marginBottom: '40px',
  };

  const cardBaseStyle: React.CSSProperties = {
    backgroundColor: '#121216',
    borderRadius: '12px',
    padding: '24px',
    width: '260px',
    border: '1px solid #27272a',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
    position: 'relative',
  };

  const popularBadgeStyle: React.CSSProperties = {
    position: 'absolute',
    top: '-12px',
    backgroundColor: '#a855f7',
    color: '#09090b',
    padding: '4px 8px',
    borderRadius: '8px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
  };

  const priceStyle: React.CSSProperties = {
    fontSize: '2rem',
    fontWeight: 'bold',
    margin: '12px 0',
    background: 'linear-gradient(90deg, #a855f7, #06b6d4)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  };

  const buttonStyle: React.CSSProperties = {
    background: 'linear-gradient(90deg, #a855f7, #06b6d4)',
    border: 'none',
    borderRadius: '8px',
    color: '#fff',
    padding: '12px 24px',
    fontSize: '1rem',
    cursor: 'pointer',
    textDecoration: 'none',
    marginTop: '20px',
  };

  const handleTelegramClick = () => {
    window.open('https://t.me/your_telegram_handle', '_blank');
  };

  // How It Works
  const howItWorksStyle: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    justifyContent: 'center',
    marginBottom: '40px',
  };

  const stepStyle: React.CSSProperties = {
    backgroundColor: '#121216',
    borderRadius: '12px',
    padding: '20px',
    width: '260px',
    textAlign: 'center',
    border: '1px solid #27272a',
  };

  const stepNumberStyle: React.CSSProperties = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '8px',
    color: '#a855f7',
  };

  // Trust Stats
  const statsBarStyle: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    justifyContent: 'center',
    backgroundColor: '#121216',
    padding: '20px',
    borderRadius: '12px',
    border: '1px solid #27272a',
    marginBottom: '40px',
  };

  const statItemStyle: React.CSSProperties = {
    textAlign: 'center',
    minWidth: '120px',
  };

  const statNumberStyle: React.CSSProperties = {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    background: 'linear-gradient(90deg, #a855f7, #06b6d4)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  };

  // FAQ
  const faqContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '40px',
  };

  const platformsStripStyle: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    justifyContent: 'center',
    marginBottom: '40px',
    backgroundColor: '#121216',
    padding: '12px',
    borderRadius: '12px',
    border: '1px solid #27272a',
  };

  const platformPillStyle: React.CSSProperties = {
    backgroundColor: '#27272a',
    color: '#fff',
    padding: '4px 12px',
    borderRadius: '9999px',
    fontSize: '0.9rem',
  };

  const reviewsContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    justifyContent: 'center',
    marginBottom: '40px',
  };

  const reviewCardStyle: React.CSSProperties = {
    backgroundColor: '#121216',
    borderRadius: '8px',
    padding: '12px',
    border: '1px solid #27272a',
    width: '260px',
    textAlign: 'center',
  };

  const reviewTitleStyle: React.CSSProperties = {
    fontWeight: 'bold',
    marginBottom: '8px',
    color: '#06b6d4',
  };

  const floatingButtonStyle: React.CSSProperties = {
    position: 'fixed',
    bottom: '20px',
    right: '20px',
    background: 'linear-gradient(90deg, #a855f7, #06b6d4)',
    border: 'none',
    borderRadius: '50%',
    width: '56px',
    height: '56px',
    color: '#fff',
    fontSize: '24px',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  };

  const faqCardStyle: React.CSSProperties = {
    backgroundColor: '#121216',
    borderRadius: '8px',
    padding: '16px',
    border: '1px solid #27272a',
  };

  const faqQuestionStyle: React.CSSProperties = {
    fontWeight: 'bold',
    marginBottom: '8px',
  };

  // Footer
  const footerStyle: React.CSSProperties = {
    width: '100%',
    backgroundColor: '#121216',
    padding: '20px',
    textAlign: 'center',
    borderTop: '1px solid #27272a',
  };

  const footerLinkStyle: React.CSSProperties = {
    ...buttonStyle,
    marginTop: '0',
  };

  return (
    <div style={containerStyle}>
      {/* Navbar */}
      <nav style={navbarStyle}>
        <div style={brandStyle}>VaultX Digital</div>
        <div>
          <a href="#" style={navLinkStyle}>Home</a>
          <a href="#how" style={navLinkStyle}>How It Works</a>
          <a href="#faq" style={navLinkStyle}>FAQ</a>
        </div>
      </nav>

      <div style={contentWrapperStyle}>
        {/* Hero Section */}
        <section style={heroStyle}>
          <div style={badgeStyle}>Instant Delivery</div>
          <h1 style={titleStyle}>VaultX Digital OTT</h1>
          <p style={subtitleStyle}>
            Experience the future of digital subscriptions with our cyber‑punk inspired OTT platform.
          </p>
          <p style={subsubtitleStyle}>Choose a plan below and get instant access.</p>
        </section>

        {/* Pricing */}
        <div style={pricingContainerStyle}>
          {/* Basic */}
          <div style={cardBaseStyle}>
            <h2 style={{ margin: '0 0 10px 0' }}>Basic</h2>
            <div style={priceStyle}>₹99</div>
            <ul style={{ listStyle: 'none', padding: 0, textAlign: 'center', margin: 0 }}>
              <li>Access to standard library</li>
              <li>HD streaming</li>
            </ul>
            <button style={buttonStyle} onClick={handleTelegramClick}>Order via Telegram</button>
          </div>

          {/* Pro (Most Popular) */}
          <div style={cardBaseStyle}>
            <div style={popularBadgeStyle}>Most Popular</div>
            <h2 style={{ margin: '0 0 10px 0' }}>Pro</h2>
            <div style={priceStyle}>₹199</div>
            <ul style={{ listStyle: 'none', padding: 0, textAlign: 'center', margin: 0 }}>
              <li>Everything in Basic</li>
              <li>4K streaming</li>
              <li>Multiple devices</li>
            </ul>
            <button style={buttonStyle} onClick={handleTelegramClick}>Order via Telegram</button>
          </div>

          {/* Ultra */}
          <div style={cardBaseStyle}>
            <h2 style={{ margin: '0 0 10px 0' }}>Ultra</h2>
            <div style={priceStyle}>₹399</div>
            <ul style={{ listStyle: 'none', padding: 0, textAlign: 'center', margin: 0 }}>
              <li>All Pro features</li>
              <li>Early access to new releases</li>
              <li>Priority support</li>
            </ul>
            <button style={buttonStyle} onClick={handleTelegramClick}>Order via Telegram</button>
          </div>
        </div>

        {/* How It Works */}
        <section id="how" style={howItWorksStyle}>
          <div style={stepStyle}>
            <div style={stepNumberStyle}>1</div>
            <h3>Choose Plan</h3>
            <p>Select the subscription that fits you.</p>
          </div>
          <div style={stepStyle}>
            <div style={stepNumberStyle}>2</div>
            <h3>Instant Payment</h3>
            <p>Pay via Telegram and get immediate access.</p>
          </div>
          <div style={stepStyle}>
            <div style={stepNumberStyle}>3</div>
            <h3>Enjoy Content</h3>
            <p>Stream on any device, anytime.</p>
          </div>
        </section>

        {/* Trust Stats */}
        <div style={statsBarStyle}>
          <div style={statItemStyle}>
            <div style={statNumberStyle}>10K+</div>
            <div>Subscribers</div>
          </div>
          <div style={statItemStyle}>
            <div style={statNumberStyle}>99.9%</div>
            <div>Uptime</div>
          </div>
          <div style={statItemStyle}>
            <div style={statNumberStyle}>5M+</div>
            <div>Hours Streamed</div>
          </div>
        </div>

        {/* FAQ */}
        <section id="faq" style={faqContainerStyle}>
          <div style={faqCardStyle}>
            <div style={faqQuestionStyle}>How do I get started?</div>
            <p>Click the Telegram button on your chosen plan and follow the instructions.</p>
          </div>
          <div style={faqCardStyle}>
            <div style={faqQuestionStyle}>What devices are supported?</div>
            <p>All modern smartphones, tablets, smart TVs, and browsers.</p>
          </div>
          <div style={faqCardStyle}>
            <div style={faqQuestionStyle}>Can I cancel anytime?</div>
            <p>Yes, cancel through the Telegram bot with no extra fees.</p>
          </div>
        </section>

        {/* Footer */}
{/* Supported OTT & Digital Platforms Strip */}
<div style={platformsStripStyle}>
  <span style={platformPillStyle}>Netflix 4K</span>
  <span style={platformPillStyle}>Prime Video</span>
  <span style={platformPillStyle}>Hotstar Super</span>
  <span style={platformPillStyle}>SonyLIV</span>
  <span style={platformPillStyle}>YouTube Premium</span>
  <span style={platformPillStyle}>Canva Pro</span>
</div>

{/* Live Customer Trust & Recent Deliveries Section */}
<div style={reviewsContainerStyle}>
  <div style={reviewCardStyle}>
    <h4 style={reviewTitleStyle}>Chennai</h4>
    <p>5‑minute Telegram activation</p>
    <p>UPI payment ease</p>
    <p>Instant replacement support</p>
  </div>
  <div style={reviewCardStyle}>
    <h4 style={reviewTitleStyle}>Bengaluru</h4>
    <p>5‑minute Telegram activation</p>
    <p>UPI payment ease</p>
    <p>Instant replacement support</p>
  </div>
  <div style={reviewCardStyle}>
    <h4 style={reviewTitleStyle}>Mumbai</h4>
    <p>5‑minute Telegram activation</p>
    <p>UPI payment ease</p>
    <p>Instant replacement support</p>
  </div>
</div>

<footer style={footerStyle}>
  <p>Ready to join? Connect with us on Telegram.</p>
  <button style={footerLinkStyle} onClick={handleTelegramClick}>Join Telegram</button>
</footer>

{/* Floating Telegram Quick-Order Button */}
<button style={floatingButtonStyle} onClick={handleTelegramClick}>✉️</button>
        <footer style={footerStyle}>
          <p>Ready to join? Connect with us on Telegram.</p>
          <button style={footerLinkStyle} onClick={handleTelegramClick}>Join Telegram</button>
        </footer>
      </div>
    </div>
  );
}
