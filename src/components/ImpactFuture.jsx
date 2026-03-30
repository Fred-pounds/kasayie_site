import React from 'react';

const ImpactFuture = () => {
  return (
    <>
      <section id="impact" className="section">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center' }}>
            <div className="animate-fade-in" style={{ background: 'var(--slate-100)', padding: '3rem', borderRadius: '24px' }}>
              <div style={{ color: 'var(--primary)', fontWeight: 700, marginBottom: '1rem' }}>IMPACT STORY</div>
              <h3 className="heading-md">Bridging the Gap for Ama</h3>
              <p style={{ color: 'var(--slate-600)', marginBottom: '1.5rem' }}>
                Ama, a 45-year-old patient from a rural clinic, struggled for years to communicate her symptoms due to speech impairment. Appointments were long, frustrating, and often ended with confusing prescriptions.
              </p>
              <div style={{ borderLeft: '3px solid var(--primary)', paddingLeft: '1.5rem', margin: '2rem 0' }}>
                <p style={{ fontStyle: 'italic', color: 'var(--slate-900)', fontWeight: 500 }}>
                  "With Kasayie, I spoke in Twi, it understood my struggle, and the doctor saw exactly what I needed to say. For the first time, I felt heard."
                </p>
              </div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.2s', paddingLeft: '2rem' }}>
              <h2 className="heading-lg">A Future of Inclusive Healthcare</h2>
              <p className="text-lg">Our roadmap is driven by data and community need.</p>
              <ul style={{ listStyle: 'none' }}>
                <li style={{ marginBottom: '1.5rem' }}>
                  <h4 className="heading-md" style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Language Expansion</h4>
                  <p style={{ fontSize: '0.95rem', color: 'var(--slate-600)' }}>Integrating more Ghanaian and African languages into our models.</p>
                </li>
                <li style={{ marginBottom: '1.5rem' }}>
                  <h4 className="heading-md" style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Large-Scale Deployment</h4>
                  <p style={{ fontSize: '0.95rem', color: 'var(--slate-600)' }}>Deploying across public hospitals and rural clinics nationwide.</p>
                </li>
                <li style={{ marginBottom: '1.5rem' }}>
                  <h4 className="heading-md" style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Iterative Improvement</h4>
                  <p style={{ fontSize: '0.95rem', color: 'var(--slate-600)' }}>Continuously refining accuracy with every new speech sample collected.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--slate-100)', textAlign: 'center' }}>
        <div className="container animate-fade-in">
          <h2 className="heading-lg">Help us make healthcare more inclusive.</h2>
          <p className="text-lg" style={{ marginBottom: '2.5rem' }}>Join us in our mission to give every patient a voice.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button className="btn btn-primary" style={{ padding: '1rem 2.5rem' }}>Request Demo</button>
            <button className="btn btn-secondary" style={{ padding: '1rem 2.5rem' }}>Partner With Us</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default ImpactFuture;
