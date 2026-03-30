import React from 'react';

const Navbar = () => {
  return (
    <nav className="glass-nav">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img src="/logo.png" alt="Kasayie Logo" style={{ height: '40px' }} />
        </div>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <a href="#problem" style={{ fontWeight: 500 }}>The Problem</a>
          <a href="#solution" style={{ fontWeight: 500 }}>Our Solution</a>
          <a href="#features" style={{ fontWeight: 500 }}>Features</a>
          <a href="#impact" style={{ fontWeight: 500 }}>Impact</a>
          <button className="btn btn-primary">Request Demo</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
