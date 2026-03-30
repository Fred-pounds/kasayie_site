import React from 'react';

const Features = () => {
  const features = [
    {
      title: 'Real-Time Speech Interpretation',
      description: 'Advanced neural networks interpret impaired speech with minimal latency, ensuring smooth interaction.'
    },
    {
      title: 'Medical Context Understanding',
      description: 'The system recognizes medical terminology and context, converting vague inputs into clinical-grade data.'
    },
    {
      title: 'Offline Functionality',
      description: 'Optimized for low-resource environments, the core models run locally on mobile devices without internet.'
    },
    {
      title: 'Local Language Support',
      description: 'Native Twi support with integrated translation to English for healthcare providers.'
    },
    {
      title: 'Personalized Learning',
      description: 'The AI adapts to the unique speech patterns of each user over time, improving accuracy through use.'
    },
    {
      title: 'Emergency Mode',
      description: 'Quick-access medical emergencies mode for rapid data entry and broadcast to clinic staff.'
    }
  ];

  return (
    <section id="features" className="section" style={{ background: 'var(--slate-100)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="heading-lg">Built for the Toughest Healthcare Contexts</h2>
          <p className="text-lg">Technical depth meets social impact.</p>
        </div>
        <div className="grid grid-3">
          {features.map((f, i) => (
            <div key={i} className="animate-fade-in" style={{ 
              background: 'white', 
              padding: '2.5rem', 
              borderRadius: '20px', 
              boxShadow: 'var(--shadow-sm)',
              borderBottom: '4px solid var(--primary-light)',
              animationDelay: `${i * 0.1}s`
            }}>
              <h3 className="heading-md" style={{ color: 'var(--primary)' }}>{f.title}</h3>
              <p style={{ color: 'var(--slate-600)' }}>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
