import React from 'react';

const AppShowcase = () => {
  const screens = [
    {
      title: 'Adaptive Voice Training',
      description: 'The system learns unique speech patterns through iterative training sessions, improving interpretation accuracy for every user.',
      image: '/ui_training.jpg'
    },
    {
      title: 'Contextual Clinical Logs',
      description: 'Automatically transcribes and translates impaired speech into structured medical notes for clinicians.',
      image: '/ui_logs.jpg'
    },
    {
      title: 'On-Device Configuration',
      description: 'Full control over offline models, language settings, and accessibility features for low-resource environments.',
      image: '/ui_settings.jpg'
    }
  ];

  return (
    <section className="section" style={{ background: 'var(--slate-100)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div style={{ color: 'var(--secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem' }}>User Interface</div>
          <h2 className="heading-lg">A Prototyped Experience for Real-World Use</h2>
          <p className="text-lg">Designed for clinicians and patients in intense healthcare environments.</p>
        </div>
        <div className="grid grid-3" style={{ gap: '3rem' }}>
          {screens.map((s, i) => (
            <div key={i} className="animate-fade-in" style={{ animationDelay: `${i * 0.1}s`, textAlign: 'center' }}>
              <div style={{ position: 'relative', marginBottom: '2rem', display: 'inline-block' }}>
                <img 
                  src={s.image} 
                  alt={s.title} 
                  style={{ width: '100%', maxWidth: '300px', borderRadius: '32px', boxShadow: 'var(--shadow-lg)' }}
                />
              </div>
              <h3 className="heading-md" style={{ marginBottom: '1rem' }}>{s.title}</h3>
              <p style={{ color: 'var(--slate-600)', fontSize: '0.95rem' }}>{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;
