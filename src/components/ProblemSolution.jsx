import React from 'react';

const ProblemSolution = () => {
  return (
    <>
      <section id="problem" className="section" style={{ background: 'var(--slate-100)' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <div style={{ color: 'var(--secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem' }}>The Context</div>
            <h2 className="heading-lg">Addressing the Voice-to-Care Discrepancy</h2>
            <p className="text-lg">Communication barriers in clinical settings lead to systematic exclusion and diagnostic inaccuracy for speech-impaired patients.</p>
          </div>
          <div className="grid grid-2" style={{ gap: '4rem', alignItems: 'center' }}>
            <div className="animate-fade-in" style={{ padding: '3rem', background: 'white', border: 'var(--border-light)', borderRadius: '8px' }}>
              <h3 className="heading-md" style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Critical Systemic Failures</h3>
              <ul style={{ listStyle: 'none', color: 'var(--slate-600)', lineHeight: '2' }}>
                <li style={{ marginBottom: '1rem' }}>• Diagnostic delays in acute clinical environments</li>
                <li style={{ marginBottom: '1rem' }}>• High variance in patient-provider interpretation</li>
                <li style={{ marginBottom: '1rem' }}>• Inaccessibility of standard digital assistive tools</li>
              </ul>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.2s', padding: '3rem', background: 'var(--primary)', color: 'white', borderRadius: '8px' }}>
              <h3 className="heading-md" style={{ marginBottom: '1.5rem', color: 'white' }}>"Healthcare is fundamentally an exchange of information."</h3>
              <p style={{ opacity: 0.8, fontStyle: 'italic' }}>— Research Paper: Inclusive Communication in Low-Resource Clinical Settings</p>
            </div>
          </div>
        </div>
      </section>

      <section id="solution" className="section" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
            <h2 className="heading-lg">The Kasayie Interpretation Framework</h2>
            <p className="text-lg">A unified pipeline for converting non-standard speech into structured clinical data.</p>
          </div>
          <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <img 
              src="/pipeline.png" 
              alt="Kasayie Interpretation Pipeline" 
              style={{ width: '100%', marginBottom: '4rem', filter: 'grayscale(1) contrast(1.1) brightness(1.1)' }}
            />
            <p style={{ color: 'var(--slate-400)', fontSize: '0.9rem', maxWidth: '600px', margin: '0 auto' }}>
              Our proprietary framework (v2.1) utilizes a multi-layer neural architecture to decode impaired speech patterns and bridge them to clinical ontologies in real-time.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProblemSolution;
