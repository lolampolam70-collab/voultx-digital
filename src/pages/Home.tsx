import React, { useState } from 'react';

const TELEGRAM_USERNAME = 'Shanofficial_671';
export default function Home() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const handleTelegramClick = (planName?: string) => {
    const message = planName
      ? `Hi VaultX Digital! I want to order the *${planName}* plan.`
      : `Hi VaultX Digital! I would like to know more about your OTT & Digital plans.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://t.me/${TELEGRAM_USERNAME}?text=${encodedMessage}`, '_blank');
  };

  // General layout styles
  const containerStyle: React.CSSProperties = {
    minHeight: '100vh',
    backgroundColor: '#09090b',
    backgroundImage:
      'radial-gradient(circle at 50% 0%, rgba(168, 85, 247, 0.16) 0%, rgba(6, 182, 212, 0.08) 35%, rgba(9, 9, 11, 1) 70%)',
    color: '#f4f4f5',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '0',
    boxSizing: 'border-box',
  };

  const contentWrapperStyle: React.CSSProperties = {
    width: '100%',
    maxWidth: '1140px',
    padding: '0 20px',
    boxSizing: 'border-box',
  };

  // Navbar
  const navbarStyle: React.CSSProperties = {
    position: 'sticky',
    top: 0,
    width: '100%',
    backgroundColor: 'rgba(18, 18, 22, 0.8)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    padding: '14px 28px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    boxSizing: 'border-box',
    zIndex: 1000,
  };

  const brandStyle: React.CSSProperties = {
    fontSize: '1.45rem',
    fontWeight: 800,
    letterSpacing: '-0.5px',
    background: 'linear-gradient(90deg, #a855f7, #06b6d4)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  };

  const navLinksWrapperStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '22px',
  };

  const navLinkStyle: React.CSSProperties = {
    cursor: 'pointer',
    color: '#d4d4d8',
    fontSize: '0.95rem',
    fontWeight: 500,
    textDecoration: 'none',
  };

  const navCtaStyle: React.CSSProperties = {
    background: 'linear-gradient(90deg, #a855f7, #06b6d4)',
    border: 'none',
    borderRadius: '8px',
    color: '#fff',
    padding: '8px 16px',
    fontSize: '0.9rem',
    fontWeight: 600,
    cursor: 'pointer',
  };

  // Hero
  const heroStyle: React.CSSProperties = {
    textAlign: 'center',
    margin: '56px auto 44px auto',
    maxWidth: '780px',
    width: '100%',
  };

  const badgeStyle: React.CSSProperties = {
    display: 'inline-block',
    backgroundColor: 'rgba(6, 182, 212, 0.14)',
    border: '1px solid rgba(6, 182, 212, 0.4)',
    color: '#22d3ee',
    padding: '6px 16px',
    borderRadius: '9999px',
    fontSize: '0.85rem',
    fontWeight: 600,
    letterSpacing: '0.3px',
    marginBottom: '18px',
  };

  const titleStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #ffffff 20%, #c084fc 60%, #22d3ee 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
    fontWeight: 800,
    lineHeight: 1.15,
    letterSpacing: '-1px',
    margin: '0 0 18px 0',
  };

  const subtitleStyle: React.CSSProperties = {
    fontSize: '1.15rem',
    color: '#a1a1aa',
    lineHeight: 1.6,
    margin: '0 auto 28px auto',
    maxWidth: '620px',
  };

  const heroActionsStyle: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '14px',
    justifyContent: 'center',
  };

  const primaryBtnStyle: React.CSSProperties = {
    background: 'linear-gradient(90deg, #a855f7, #06b6d4)',
    border: 'none',
    borderRadius: '10px',
    color: '#fff',
    padding: '13px 26px',
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
    textDecoration: 'none',
    boxShadow: '0 8px 24px rgba(168, 85, 247, 0.28)',
  };

  const secondaryBtnStyle: React.CSSProperties = {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.14)',
    borderRadius: '10px',
    color: '#f4f4f5',
    padding: '13px 26px',
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
    textDecoration: 'none',
  };

  // Supported Platforms Strip
  const platformsStripStyle: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    justifyContent: 'center',
    marginBottom: '48px',
    backgroundColor: 'rgba(18, 18, 22, 0.7)',
    backdropFilter: 'blur(10px)',
    padding: '14px 18px',
    borderRadius: '14px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  };

  const platformPillStyle: React.CSSProperties = {
    backgroundColor: 'rgba(39, 39, 42, 0.8)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    color: '#e4e4e7',
    padding: '6px 14px',
    borderRadius: '9999px',
    fontSize: '0.88rem',
    fontWeight: 500,
  };

  // Section Heading
  const sectionTitleStyle: React.CSSProperties = {
    textAlign: 'center',
    fontSize: '1.8rem',
    fontWeight: 700,
    marginBottom: '8px',
    color: '#ffffff',
  };

  const sectionSubStyle: React.CSSProperties = {
    textAlign: 'center',
    fontSize: '0.98rem',
    color: '#a1a1aa',
    marginBottom: '32px',
  };

  // Pricing
  const pricingContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '24px',
    justifyContent: 'center',
    alignItems: 'stretch',
    marginBottom: '56px',
  };

  const getCardStyle = (id: string, isPopular = false): React.CSSProperties => {
    const isHovered = hoveredCard === id;
    return {
      backgroundColor: isPopular ? 'rgba(24, 24, 32, 0.92)' : 'rgba(18, 18, 22, 0.82)',
      backdropFilter: 'blur(14px)',
      borderRadius: '16px',
      padding: '28px 24px',
      width: '290px',
      border: isPopular
        ? '1px solid rgba(168, 85, 247, 0.65)'
        : isHovered
        ? '1px solid rgba(6, 182, 212, 0.55)'
        : '1px solid rgba(255, 255, 255, 0.09)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: isPopular
        ? '0 12px 32px rgba(168, 85, 247, 0.2)'
        : isHovered
        ? '0 10px 28px rgba(6, 182, 212, 0.14)'
        : '0 6px 20px rgba(0, 0, 0, 0.45)',
      transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
      transition: 'all 0.25s ease',
      position: 'relative',
    };
  };

  const popularBadgeStyle: React.CSSProperties = {
    position: 'absolute',
    top: '-13px',
    background: 'linear-gradient(90deg, #a855f7, #06b6d4)',
    color: '#ffffff',
    padding: '4px 14px',
    borderRadius: '9999px',
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.4px',
    textTransform: 'uppercase',
  };

  const priceStyle: React.CSSProperties = {
    fontSize: '2.4rem',
    fontWeight: 800,
    margin: '10px 0 4px 0',
    background: 'linear-gradient(90deg, #c084fc, #22d3ee)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  };

  const featureListStyle: React.CSSProperties = {
    listStyle: 'none',
    padding: 0,
    margin: '18px 0 24px 0',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    color: '#d4d4d8',
    fontSize: '0.95rem',
    textAlign: 'left',
  };

  const cardButtonStyle: React.CSSProperties = {
    background: 'linear-gradient(90deg, #a855f7, #06b6d4)',
    border: 'none',
    borderRadius: '10px',
    color: '#fff',
    padding: '12px 20px',
    width: '100%',
    fontSize: '0.98rem',
    fontWeight: 600,
    cursor: 'pointer',
  };

  // How It Works
  const howItWorksStyle: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    justifyContent: 'center',
    marginBottom: '48px',
  };

  const stepStyle: React.CSSProperties = {
    backgroundColor: 'rgba(18, 18, 22, 0.8)',
    borderRadius: '14px',
    padding: '24px 20px',
    width: '290px',
    textAlign: 'center',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  };

  const stepNumberStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: 'rgba(168, 85, 247, 0.16)',
    border: '1px solid rgba(168, 85, 247, 0.45)',
    fontSize: '1.1rem',
    fontWeight: 700,
    marginBottom: '12px',
    color: '#c084fc',
  };

  // Trust Stats
  const statsBarStyle: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '32px',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(18, 18, 22, 0.85)',
    padding: '24px 20px',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    marginBottom: '48px',
  };

  const statItemStyle: React.CSSProperties = {
    textAlign: 'center',
    minWidth: '140px',
  };

  const statNumberStyle: React.CSSProperties = {
    fontSize: '2rem',
    fontWeight: 800,
    background: 'linear-gradient(90deg, #a855f7, #06b6d4)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  };

  // Reviews
  const reviewsContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    justifyContent: 'center',
    marginBottom: '48px',
  };

  const reviewCardStyle: React.CSSProperties = {
    backgroundColor: 'rgba(18, 18, 22, 0.8)',
    borderRadius: '14px',
    padding: '20px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    width: '290px',
    textAlign: 'left',
  };

  const reviewTitleStyle: React.CSSProperties = {
    fontWeight: 700,
    fontSize: '1.05rem',
    margin: '0 0 10px 0',
    color: '#22d3ee',
  };

  // FAQ
  const faqContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    maxWidth: '820px',
    margin: '0 auto 56px auto',
  };

  const faqCardStyle: React.CSSProperties = {
    backgroundColor: 'rgba(18, 18, 22, 0.85)',
    borderRadius: '12px',
    padding: '18px 20px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  };

  const faqQuestionStyle: React.CSSProperties = {
    fontWeight: 700,
    fontSize: '1.02rem',
    color: '#f4f4f5',
    marginBottom: '6px',
  };

  // Floating Button & Single Footer
  const floatingButtonStyle: React.CSSProperties = {
    position: 'fixed',
    bottom: '22px',
    right: '22px',
    background: 'linear-gradient(135deg, #a855f7, #06b6d4)',
    border: 'none',
    borderRadius: '50%',
    width: '56px',
    height: '56px',
    color: '#fff',
    fontSize: '24px',
    cursor: 'pointer',
    boxShadow: '0 8px 24px rgba(168, 85, 247, 0.4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  };

  const footerStyle: React.CSSProperties = {
    width: '100%',
    backgroundColor: '#121216',
    padding: '32px 20px',
    textAlign: 'center',
    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
    boxSizing: 'border-box',
  };

  return (
    <div style={containerStyle}>
      {/* Navbar */}
      <nav style={navbarStyle}>
        <div style={brandStyle}>VaultX Digital</div>
        <div style={navLinksWrapperStyle}>
          <a href="#plans" style={navLinkStyle}>Plans</a>
          <a href="#how" style={navLinkStyle}>How It Works</a>
          <a href="#faq" style={navLinkStyle}>FAQ</a>
          <button style={navCtaStyle} onClick={() => handleTelegramClick()}>
            Order on Telegram
          </button>
        </div>
      </nav>

      <div style={contentWrapperStyle}>
        {/* Hero Section */}
        <section style={heroStyle}>
          <div style={badgeStyle}>Instant Activation • Verified Accounts • 24/7 Support</div>
          <h1 style={titleStyle}>Stream Premium OTT & Digital Tools at Unbeatable Prices</h1>
          <p style={subtitleStyle}>
            Choose a plan, message us on Telegram, and pay easily via UPI. Your access is delivered in minutes with full replacement warranty.
          </p>
          <div style={heroActionsStyle}>
            <a href="#plans" style={primaryBtnStyle}>View Plans</a>
            <button style={secondaryBtnStyle} onClick={() => handleTelegramClick()}>
              Chat on Telegram
            </button>
          </div>
        </section>

        {/* Supported OTT & Digital Platforms Strip */}
        <div style={platformsStripStyle}>
          <span style={platformPillStyle}>Netflix 4K</span>
          <span style={platformPillStyle}>Prime Video</span>
          <span style={platformPillStyle}>JioHotstar Super</span>
          <span style={platformPillStyle}>SonyLIV</span>
          <span style={platformPillStyle}>YouTube Premium</span>
          <span style={platformPillStyle}>Canva Pro</span>
          <span style={platformPillStyle}>ChatGPT Plus</span>
        </div>

        {/* Pricing */}
        <section id="plans">
          <h2 style={sectionTitleStyle}>Transparent Plans</h2>
          <p style={sectionSubStyle}>No hidden charges. Instant UPI checkout on Telegram.</p>

          <div style={pricingContainerStyle}>
            {/* Basic */}
            <div
              style={getCardStyle('basic')}
              onMouseEnter={() => setHoveredCard('basic')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={{ textAlign: 'center', width: '100%' }}>
                <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Basic</h3>
                <div style={priceStyle}>₹99</div>
                <div style={{ fontSize: '0.82rem', color: '#a1a1aa' }}>per month</div>
                <ul style={featureListStyle}>
                  <li>✓ Access to standard OTT library</li>
                  <li>✓ Full HD (1080p) streaming</li>
                  <li>✓ Single device login</li>
                  <li>✓ 5-minute Telegram delivery</li>
                </ul>
              </div>
              <button style={cardButtonStyle} onClick={() => handleTelegramClick('Basic (₹99)')}>
                Order via Telegram
              </button>
            </div>

            {/* Pro (Most Popular) */}
            <div
              style={getCardStyle('pro', true)}
              onMouseEnter={() => setHoveredCard('pro')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={popularBadgeStyle}>Most Popular</div>
              <div style={{ textAlign: 'center', width: '100%' }}>
                <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Pro</h3>
                <div style={priceStyle}>₹199</div>
                <div style={{ fontSize: '0.82rem', color: '#a1a1aa' }}>per month</div>
                <ul style={featureListStyle}>
                  <li>✓ Everything in Basic</li>
                  <li>✓ Ultra HD 4K + Dolby Atmos</li>
                  <li>✓ Multi-device support</li>
                  <li>✓ Full validity replacement guarantee</li>
                </ul>
              </div>
              <button style={cardButtonStyle} onClick={() => handleTelegramClick('Pro (₹199)')}>
                Order via Telegram
              </button>
            </div>

            {/* Ultra */}
            <div
              style={getCardStyle('ultra')}
              onMouseEnter={() => setHoveredCard('ultra')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={{ textAlign: 'center', width: '100%' }}>
                <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Ultra Bundle</h3>
                <div style={priceStyle}>₹399</div>
                <div style={{ fontSize: '0.82rem', color: '#a1a1aa' }}>per month</div>
                <ul style={featureListStyle}>
                  <li>✓ All Pro OTT features</li>
                  <li>✓ Digital productivity tools included</li>
                  <li>✓ Early access & family slots</li>
                  <li>✓ 24/7 Priority Telegram support</li>
                </ul>
              </div>
              <button style={cardButtonStyle} onClick={() => handleTelegramClick('Ultra Bundle (₹399)')}>
                Order via Telegram
              </button>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how">
          <h2 style={sectionTitleStyle}>How It Works</h2>
          <p style={sectionSubStyle}>Get your subscription activated in 3 quick steps.</p>
          <div style={howItWorksStyle}>
            <div style={stepStyle}>
              <div style={stepNumberStyle}>1</div>
              <h3 style={{ margin: '0 0 8px 0' }}>Choose Plan</h3>
              <p style={{ color: '#a1a1aa', margin: 0, fontSize: '0.94rem' }}>
                Select the OTT or digital bundle that matches your needs.
              </p>
            </div>
            <div style={stepStyle}>
              <div style={stepNumberStyle}>2</div>
              <h3 style={{ margin: '0 0 8px 0' }}>Pay via UPI</h3>
              <p style={{ color: '#a1a1aa', margin: 0, fontSize: '0.94rem' }}>
                Message us on Telegram and complete quick UPI payment.
              </p>
            </div>
            <div style={stepStyle}>
              <div style={stepNumberStyle}>3</div>
              <h3 style={{ margin: '0 0 8px 0' }}>Instant Access</h3>
              <p style={{ color: '#a1a1aa', margin: 0, fontSize: '0.94rem' }}>
                Receive credentials or invite link within 5 minutes.
              </p>
            </div>
          </div>
        </section>

        {/* Trust Stats */}
        <div style={statsBarStyle}>
          <div style={statItemStyle}>
            <div style={statNumberStyle}>10K+</div>
            <div style={{ color: '#a1a1aa', fontSize: '0.92rem' }}>Happy Customers</div>
          </div>
          <div style={statItemStyle}>
            <div style={statNumberStyle}>99.9%</div>
            <div style={{ color: '#a1a1aa', fontSize: '0.92rem' }}>Service Uptime</div>
          </div>
          <div style={statItemStyle}>
            <div style={statNumberStyle}>&lt; 5 Min</div>
            <div style={{ color: '#a1a1aa', fontSize: '0.92rem' }}>Avg. Delivery Time</div>
          </div>
        </div>

        {/* Live Customer Trust & Recent Deliveries */}
        <div style={reviewsContainerStyle}>
          <div style={reviewCardStyle}>
            <h4 style={reviewTitleStyle}>Chennai • Verified Buyer</h4>
            <p style={{ color: '#d4d4d8', margin: '0 0 6px 0', fontSize: '0.92rem' }}>
              "Got my 4K plan activated in under 4 minutes on Telegram. Smooth UPI payment."
            </p>
            <span style={{ fontSize: '0.8rem', color: '#71717a' }}>Instant Telegram activation</span>
          </div>
          <div style={reviewCardStyle}>
            <h4 style={reviewTitleStyle}>Bengaluru • Verified Buyer</h4>
            <p style={{ color: '#d4d4d8', margin: '0 0 6px 0', fontSize: '0.92rem' }}>
              "Using VaultX Digital for 6 months now. Super responsive support whenever needed."
            </p>
            <span style={{ fontSize: '0.8rem', color: '#71717a' }}>Instant replacement support</span>
          </div>
          <div style={reviewCardStyle}>
            <h4 style={reviewTitleStyle}>Mumbai • Verified Buyer</h4>
            <p style={{ color: '#d4d4d8', margin: '0 0 6px 0', fontSize: '0.92rem' }}>
              "Best pricing for OTT + Canva Pro combo. Zero hassle and genuine validity."
            </p>
            <span style={{ fontSize: '0.8rem', color: '#71717a' }}>Verified digital bundle</span>
          </div>
        </div>

        {/* FAQ */}
        <section id="faq" style={faqContainerStyle}>
          <h2 style={sectionTitleStyle}>Frequently Asked Questions</h2>
          <div style={faqCardStyle}>
            <div style={faqQuestionStyle}>How fast will I get my subscription after payment?</div>
            <p style={{ color: '#a1a1aa', margin: 0, fontSize: '0.94rem' }}>
              Delivery typically takes under 5 minutes once you share your UPI payment screenshot on Telegram.
            </p>
          </div>
          <div style={faqCardStyle}>
            <div style={faqQuestionStyle}>What devices are supported?</div>
            <p style={{ color: '#a1a1aa', margin: 0, fontSize: '0.94rem' }}>
              All modern smartphones, tablets, laptops, smart TVs, and web browsers are supported depending on the chosen tier.
            </p>
          </div>
          <div style={faqCardStyle}>
            <div style={faqQuestionStyle}>What if an account stops working mid-month?</div>
            <p style={{ color: '#a1a1aa', margin: 0, fontSize: '0.94rem' }}>
              Every plan comes with full validity support — message us on Telegram for an instant replacement.
            </p>
          </div>
        </section>
      </div>

      {/* Floating Telegram Quick-Order Button */}
      <button
        style={floatingButtonStyle}
        onClick={() => handleTelegramClick()}
        title="Chat on Telegram"
      >
        ✈️
      </button>

      {/* Single Clean Footer */}
      <footer style={footerStyle}>
        <div style={{ ...brandStyle, marginBottom: '8px' }}>VaultX Digital</div>
        <p style={{ color: '#a1a1aa', margin: '0 0 16px 0', fontSize: '0.95rem' }}>
          Ready to stream? Connect with us directly on Telegram for instant activation.
        </p>
        <button style={primaryBtnStyle} onClick={() => handleTelegramClick()}>
          Message on Telegram
        </button>
        <p style={{ color: '#52525b', fontSize: '0.82rem', marginTop: '24px', marginBottom: 0 }}>
          © {new Date().getFullYear()} VaultX Digital. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
