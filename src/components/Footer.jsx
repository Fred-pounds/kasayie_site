import React from 'react';

const Footer = () => {
  return (
    <footer className="section" style={{ background: '#081c3a', color: 'white', padding: '4rem 0 2rem 0' }}>
      <div className="container">
        <div className="grid grid-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '3rem', marginBottom: '2rem' }}>
          <div>
            <img src="/logo.png" alt="Kasayie Logo" style={{ height: '35px', filter: 'brightness(0) invert(1)', marginBottom: '1.5rem' }} />
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
              Optimizing healthcare communication through real-world AI data and social-impact focus.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <h4 style={{ marginBottom: '1.5rem', fontSize: '1rem' }}>Kasayie</h4>
              <ul style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: '2' }}>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Research</a></li>
                <li><a href="#">Impact</a></li>
                <li><a href="#">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 style={{ marginBottom: '1.5rem', fontSize: '1rem' }}>Support</h4>
              <ul style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: '2' }}>
                <li><a href="#">Contact</a></li>
                <li><a href="#">Documentation</a></li>
                <li><a href="#">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.5rem', fontSize: '1rem' }}>Stay Updated</h4>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              Follow our progress as we scale across Africa.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {/* Social icons placeholders */}
              <div style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
              <div style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
              <div style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>
          © {new Date().getFullYear()} Kasayie Health-Tech. All rights reserved. Built with social impact focus.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
