import React, { useState } from 'react';
import { AuthScreen } from './screens/AuthScreen';
import { AllegianceScreen } from './screens/AllegianceScreen';
import { RulebookScreen } from './screens/RulebookScreen';
import { PitchScreen } from './screens/PitchScreen';
import { LeagueScreen } from './screens/LeagueScreen';
import { BottomNav } from './components/BottomNav';
import type { Tab } from './types';

type OnboardingStep = 'AUTH' | 'ALLEGIANCE' | 'RULEBOOK' | 'COMPLETE';

function App() {
  const [step, setStep] = useState<OnboardingStep>('AUTH');
  const [activeTab, setActiveTab] = useState<Tab>('squad');

  if (step !== 'COMPLETE') {
    return (
      <main>
        {step === 'AUTH' && (
          <AuthScreen onComplete={() => setStep('ALLEGIANCE')} />
        )}
        {step === 'ALLEGIANCE' && (
          <AllegianceScreen onComplete={(_n) => { setStep('RULEBOOK'); }} />
        )}
        {step === 'RULEBOOK' && (
          <RulebookScreen onComplete={() => setStep('COMPLETE')} />
        )}
      </main>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-surface-tile-1)', position: 'relative' }}>
      {activeTab === 'squad'    && <PitchScreen />}
      {activeTab === 'league'   && <LeagueScreen />}
      {activeTab === 'chat'     && <PlaceholderScreen label="chat" />}
      {activeTab === 'fixtures' && <PlaceholderScreen label="fixtures" />}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

const PlaceholderScreen: React.FC<{ label: string }> = ({ label }) => (
  <div style={{
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    height: '100vh', paddingBottom: '80px',
  }}>
    <span style={{
      fontFamily: 'var(--font-text)', fontSize: '34px', fontWeight: 300,
      color: 'var(--color-ink-muted-48)', letterSpacing: '-0.374px',
    }}>
      [ {label} ]
    </span>
  </div>
);

export default App;
