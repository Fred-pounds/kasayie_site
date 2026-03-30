import React from 'react';

const ResearchPillars = () => {
  const pillars = [
    {
      title: 'Multimodal Neural Interpretation',
      description: 'End-to-end models trained on thousands of unique impaired speech profiles to map phonetic variance to clinical intent.'
    },
    {
      title: 'Contextual Clinical Intelligence',
      description: 'Advanced NLP layers that bridge the gap between patient expressions and internationally recognized medical standards.'
    },
    {
      title: 'Edge-Optimized Local Execution',
      description: 'Proprietary model compression techniques allowing full interpretation pipelines to run offline on standard mobile hardware.'
    }
  ];

  return (
    <section id="technology" className="section" style={{ background: 'white' }}>
      <div className="container">
        <div style={{ maxWidth: '800px', marginBottom: '5rem' }}>
          <div style={{ color: 'var(--secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem' }}>Our Research</div>
          <h2 className="heading-lg">Pioneering Inclusive Healthcare Intelligence</h2>
          <p className="text-lg">We focus on three core research pillars that define the technical depth and clinical reliability of Kasayie.</p>
        </div>
        <div className="grid grid-3" style={{ gap: '4rem' }}>
          {pillars.map((p, i) => (
            <div key={i} className="animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
              <div style={{ width: '40px', height: '2px', background: 'var(--secondary)', marginBottom: '1.5rem' }}></div>
              <h3 className="heading-md" style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>{p.title}</h3>
              <p style={{ color: 'var(--slate-600)', fontSize: '1rem', lineHeight: '1.7' }}>{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResearchPillars;
