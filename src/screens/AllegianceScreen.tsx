import React, { useState } from 'react';

interface AllegianceScreenProps {
  onComplete: (nations: string[]) => void;
}

const NATIONS = [
  'Argentina', 'Brazil', 'France', 'England', 
  'Spain', 'Germany', 'Portugal', 'Netherlands',
  'Italy', 'Belgium', 'Uruguay', 'Croatia'
];

export const AllegianceScreen: React.FC<AllegianceScreenProps> = ({ onComplete }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleNation = (nation: string) => {
    setSelected(prev => {
      if (prev.includes(nation)) {
        return prev.filter(n => n !== nation);
      }
      if (prev.length < 2) {
        return [...prev, nation];
      }
      return prev;
    });
  };

  const handleConfirm = () => {
    if (selected.length === 2) {
      onComplete(selected);
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      padding: 'var(--spacing-xl)',
      maxWidth: '600px',
      margin: '0 auto',
      textAlign: 'center'
    }}>
      <div style={{ marginBottom: 'var(--spacing-xxl)' }}>
        <h1 className="display-lg" style={{ color: 'var(--color-body-on-dark)' }}>
          Who are you backing?<br />Pick your top 2.
        </h1>
        <p className="caption" style={{ color: 'var(--color-body-muted)', marginTop: 'var(--spacing-xs)' }}>
          Sets your locker room theme.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 'var(--spacing-md)',
        width: '100%',
        marginBottom: 'var(--spacing-section)'
      }}>
        {NATIONS.map(nation => {
          const isSelected = selected.includes(nation);
          return (
            <button
              key={nation}
              onClick={() => toggleNation(nation)}
              style={{
                background: 'none',
                border: isSelected ? '1px solid var(--color-primary)' : '1px solid transparent',
                padding: 'var(--spacing-sm)',
                cursor: 'pointer',
                fontFamily: 'var(--font-text)',
                fontSize: '20px',
                fontWeight: isSelected ? 600 : 400,
                color: isSelected ? 'var(--color-body-on-dark)' : 'var(--color-ink-muted-48)',
                transition: 'all 0.2s ease',
                textAlign: 'center'
              }}
            >
              {nation}{isSelected ? ' *' : ''}
            </button>
          );
        })}
      </div>

      <div style={{ minHeight: '60px' }}>
        {selected.length === 2 && (
          <button className="text-action-link" onClick={handleConfirm} style={{ textAlign: 'center' }}>
            [ Confirm Allegiance ]
          </button>
        )}
      </div>
    </div>
  );
};
