import React from 'react';

interface RulebookScreenProps {
  onComplete: () => void;
}

export const RulebookScreen: React.FC<RulebookScreenProps> = ({ onComplete }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: 'var(--spacing-xl)',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)', marginBottom: 'var(--spacing-section)' }}>
        
        <div>
          <h2 className="display-md" style={{ color: 'var(--color-body-on-dark)', marginBottom: 'var(--spacing-xs)' }}>
            1. The Antihero
          </h2>
          <p className="lead-airy" style={{ color: 'var(--color-body-muted)' }}>
            Draft one liability weekly. Yellows = +4. Reds = +8.
          </p>
        </div>

        <div>
          <h2 className="display-md" style={{ color: 'var(--color-body-on-dark)', marginBottom: 'var(--spacing-xs)' }}>
            2. The Duel
          </h2>
          <p className="lead-airy" style={{ color: 'var(--color-body-muted)' }}>
            Target one opponent’s player. Higher match rating steals 5 points.
          </p>
        </div>

        <div>
          <h2 className="display-md" style={{ color: 'var(--color-body-on-dark)', marginBottom: 'var(--spacing-xs)' }}>
            3. The Squad
          </h2>
          <p className="lead-airy" style={{ color: 'var(--color-body-muted)' }}>
            Max 3 players per nation. Standard scoring applies.
          </p>
        </div>

      </div>

      <div>
        <button className="text-action-link" onClick={onComplete}>
          [ Enter the Pitch ]
        </button>
      </div>
    </div>
  );
};
