import React from 'react';

const Credibility = () => {
  return (
    <section className="section" style={{ background: 'var(--slate-100)' }}>
      <div className="container">
        <div className="animate-fade-in" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
          <h2 className="heading-lg">Built with Real Data. Designed for Real Patients.</h2>
          <p className="text-lg">
            Kasayie was developed through years of research and collaboration with speech-impaired individuals in low-resource environments.
          </p>
        </div>
        <div className="grid grid-3">
          <div className="card" style={{ padding: '2rem', background: 'white', borderRadius: '16px', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '2.5rem', marginBottom: '0.5rem' }}>2,500+</div>
            <p style={{ color: 'var(--slate-600)', fontWeight: 500 }}>Speech Samples Collected</p>
          </div>
          <div className="card" style={{ padding: '2rem', background: 'white', borderRadius: '16px', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '2.5rem', marginBottom: '0.5rem' }}>Real Context</div>
            <p style={{ color: 'var(--slate-600)', fontWeight: 500 }}>Trained on actual speech-impaired users</p>
          </div>
          <div className="card" style={{ padding: '2rem', background: 'white', borderRadius: '16px', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '2.5rem', marginBottom: '0.5rem' }}>Local Reach</div>
            <p style={{ color: 'var(--slate-600)', fontWeight: 500 }}>Supports Twi, expanding to more languages</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Credibility;
