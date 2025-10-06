import { useState } from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import JourneySetup from './components/JourneySetup';
import LiveJourney from './components/LiveJourney';
import Statistics from './components/Statistics';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState<'home' | 'setup' | 'journey'>('home');
  const [journeyData, setJourneyData] = useState({
    name: '',
    from: '',
    to: ''
  });

  const handleStartJourney = (name: string, from: string, to: string) => {
    setJourneyData({ name, from, to });
    setActiveSection('journey');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {activeSection === 'home' ? (
        <>
          <Hero onStartJourney={() => setActiveSection('setup')} />
          <Statistics />
          <Features />
          <Footer />
        </>
      ) : activeSection === 'setup' ? (
        <JourneySetup
          onBack={() => setActiveSection('home')}
          onStartJourney={handleStartJourney}
        />
      ) : (
        <LiveJourney
          onBack={() => setActiveSection('home')}
          journeyName={journeyData.name}
          from={journeyData.from}
          to={journeyData.to}
        />
      )}
    </div>
  );
}

export default App;
