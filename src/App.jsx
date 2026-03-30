import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Credibility from './components/Credibility';
import ProblemSolution from './components/ProblemSolution';
import ResearchPillars from './components/ResearchPillars';
import ValidatedResults from './components/ValidatedResults';
import AppShowcase from './components/AppShowcase';
import ImpactFuture from './components/ImpactFuture';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Credibility />
      <ProblemSolution />
      <ResearchPillars />
      <AppShowcase />
      <ValidatedResults />
      <ImpactFuture />
      <Footer />
    </div>
  );
}

export default App;
