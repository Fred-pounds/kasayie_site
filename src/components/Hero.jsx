import React from 'react';

const Hero = () => {
  return (
    <section className="section" style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', paddingTop: '160px', background: 'var(--primary-light)' }}>
      <div className="container">
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <div className="animate-fade-in">
            <h1 className="heading-xl">Giving Every Patient a Voice</h1>
            <p className="text-lg" style={{ maxWidth: '700px', margin: '0 auto 3rem auto' }}>
              Bridging the gap between impaired speech and medical clarity through research-validated AI interpretation.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-primary">Request Demo</button>
              <button className="btn btn-secondary" style={{ background: 'white' }}>Learn About Our Research</button>
            </div>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '0.2s', marginTop: '5rem' }}>
            <img 
              src="/hero.png" 
              alt="Kasayie Clinical Trial" 
              style={{ width: '100%', borderRadius: '12px', boxShadow: 'var(--shadow-lg)', border: 'var(--border-light)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
