import React from 'react';

const Metrics = () => {
  const stats = [
    { value: '2,500+', label: 'Speech samples collected', detail: 'Trained on real impaired speech' },
    { value: '78–85%', label: 'Speech accuracy', detail: 'Specifically for speech-impairments' },
    { value: '82–88%', label: 'Medical intent accuracy', detail: 'Precise clinical understanding' },
    { value: '1.2–2.5s', label: 'Response time', detail: 'Real-time interactive performance' },
    { value: '90%+', label: 'System reliability', detail: 'Uptime in critical clinic environments' }
  ];

  return (
    <section className="section" style={{ background: 'var(--primary)', color: 'white' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="heading-lg" style={{ color: 'white' }}>Performance Rooted in Reality</h2>
          <p className="text-lg" style={{ color: 'rgba(255,255,255,0.8)' }}>We don't just promise—we measure.</p>
        </div>
        <div className="grid grid-5" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
          {stats.map((s, i) => (
            <div key={i} className="animate-fade-in" style={{ 
              textAlign: 'center',
              animationDelay: `${i * 0.1}s`
            }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>{s.value}</div>
              <div style={{ fontWeight: 600, fontSize: '1rem', color: 'rgba(255,255,255,0.9)' }}>{s.label}</div>
              <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.5rem' }}>{s.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Metrics;
