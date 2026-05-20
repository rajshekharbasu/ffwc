import React from 'react';

interface AuthScreenProps {
  onComplete: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onComplete }) => {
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
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
        <input 
          type="text" 
          placeholder="Username" 
          className="brutalist-input" 
        />
        <input 
          type="password" 
          placeholder="Password" 
          className="brutalist-input" 
        />
        <input 
          type="text" 
          placeholder="Manager Name" 
          className="brutalist-input" 
        />
        <input 
          type="text" 
          placeholder="Squad Name" 
          className="brutalist-input" 
        />
        
        <div style={{ marginTop: 'var(--spacing-xxl)' }}>
          <button className="text-action-link" onClick={onComplete}>
            [ Create Club ]
          </button>
        </div>
      </div>
    </div>
  );
};
