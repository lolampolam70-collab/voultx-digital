import React from 'react';

export default function Home() {
  // Inline style objects
  const containerStyle: React.CSSProperties = {
    minHeight: '100vh',
    backgroundColor: '#09090b',
    color: '#fff',
    fontFamily: 'Arial, sans-serif',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '40px',
    boxSizing: 'border-box',
  };

  const gradientTextStyle: React.CSSProperties = {
    background: 'linear-gradient(90deg, #a855f7, #06b6d4)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontSize: '3rem',
    fontWeight: 'bold',
    margin: '0 0 20px 0',
    textAlign: 'center',
  };

  const heroStyle: React.CSSProperties = {
    maxWidth: '800px',
    textAlign: 'center',
    marginBottom: '40px',
  };

  const pricingContainerStyle: React.CSSProperties = {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: '30px',
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: '#111',
    borderRadius: '12px',
    padding: '20px',
    width: '260px',
    border: '2px solid',
    borderImage: 'linear-gradient(45deg, #a855f7, #06b6d4) 1',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
  };

  const priceStyle: React.CSSProperties = {
    fontSize: '2rem',
    fontWeight: 'bold',
    margin: '10px 0',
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

  return (
    <div style={containerStyle}>
      <h1 style={gradientTextStyle}>VaultX Digital OTT</h1>
      <section style={heroStyle}>
        <p style={{ fontSize: '1.2rem', marginBottom: '10px' }}>
          Experience the future of digital subscriptions with our cyber‑punk inspired OTT platform.
        </p>
        <p style={{ fontSize: '1rem', opacity: 0.8 }}>
          Choose a plan below and get instant access.
        </p>
      </section>

      <div style={pricingContainerStyle}>
        {/* Basic Plan */}
        <div style={cardStyle}>
          <h2 style={{ margin: '0 0 10px 0' }}>Basic</h2>
          <div style={priceStyle}>₹99</div>
          <ul style={{ listStyle: 'none', padding: 0, textAlign: 'center', margin: 0 }}>
            <li>Access to standard library</li>
            <li>HD streaming</li>
          </ul>
          <button style={buttonStyle} onClick={handleTelegramClick}>
            Order via Telegram
          </button>
        </div>

        {/* Standard Plan */}
        <div style={cardStyle}>
          <h2 style={{ margin: '0 0 10px 0' }}>Standard</h2>
          <div style={priceStyle}>₹199</div>
          <ul style={{ listStyle: 'none', padding: 0, textAlign: 'center', margin: 0 }}>
            <li>Everything in Basic</li>
            <li>4K streaming</li>
            <li>Multiple devices</li>
          </ul>
          <button style={buttonStyle} onClick={handleTelegramClick}>
            Order via Telegram
          </button>
        </div>

        {/* Premium Plan */}
        <div style={cardStyle}>
          <h2 style={{ margin: '0 0 10px 0' }}>Premium</h2>
          <div style={priceStyle}>₹399</div>
          <ul style={{ listStyle: 'none', padding: 0, textAlign: 'center', margin: 0 }}>
            <li>All Standard features</li>
            <li>Early access to new releases</li>
            <li>Priority support</li>
          </ul>
          <button style={buttonStyle} onClick={handleTelegramClick}>
            Order via Telegram
          </button>
        </div>
      </div>
    </div>
  );
}
