import React from 'react';

const ValidatedResults = () => {
  const metrics = [
    { value: '2,500+', label: 'Speech Profiles', detail: 'Primary research dataset' },
    { value: '85%', label: 'Interpretation Accuracy', detail: 'Validated across dialects' },
    { value: '1.8s', label: 'Inference Latency', detail: 'On-device processing' }
  ];

  return (
    <section className="section" style={{ background: 'var(--slate-900)', color: 'white' }}>
      <div className="container">
        <div className="grid grid-2" style={{ alignItems: 'flex-start' }}>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem' }}>Validation</div>
            <h2 className="heading-lg" style={{ color: 'white' }}>Results Grounded in Rigorous Testing</h2>
            <p className="text-lg" style={{ color: 'var(--slate-400)' }}>
              Kasayie is not just a promise; it is a validated system. Our research paper details the iterative model training process and real-world deployment outcomes.
            </p>
            <button className="btn btn-primary" style={{ marginTop: '2rem' }}>Request Research Access</button>
          </div>
          <div className="grid grid-2" style={{ gap: '2rem', paddingLeft: '2rem', borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
            {metrics.map((m, i) => (
              <div key={i} className="animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                <div style={{ fontSize: '3rem', fontWeight: 800, color: 'white' }}>{m.value}</div>
                <div style={{ fontWeight: 600, color: 'var(--secondary)', marginBottom: '0.5rem' }}>{m.label}</div>
                <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.4)' }}>{m.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValidatedResults;
