import React from 'react';
import { mockManagerSquads, defaultMockSquad, mockTable } from '../data/mockLeague';
import type { MockSquadPlayer } from '../data/mockLeague';

interface ManagerSquadViewerProps {
  manager: string;
  onBack: () => void;
}

type Position = 'gk' | 'def' | 'mid' | 'fwd';

const POSITION_ORDER: Position[] = ['fwd', 'mid', 'def', 'gk'];

export const ManagerSquadViewer: React.FC<ManagerSquadViewerProps> = ({ manager, onBack }) => {
  const tableEntry = mockTable.find(e => e.manager === manager);
  const data = mockManagerSquads[manager] ?? defaultMockSquad(manager, tableEntry?.squad ?? manager);

  const byPosition = (pos: Position) => data.players.filter(p => p.position === pos);

  const tagColor = (tag?: string) => {
    if (tag === 'c') return 'var(--color-body-on-dark)';
    if (tag === 'd') return 'var(--color-primary)';
    if (tag === 'a') return 'var(--color-danger-red)';
    return 'transparent';
  };

  const renderPlayer = (p: MockSquadPlayer, isBench = false) => (
    <div key={p.name} style={{ textAlign: 'center', flex: 1, padding: '0 4px' }}>
      <div style={{
        fontFamily: 'var(--font-text)',
        fontSize: isBench ? 'clamp(12px, 2.4vw, 20px)' : 'clamp(14px, 3.5vw, 28px)',
        fontWeight: p.tag === 'a' ? 300 : 600,
        color: 'var(--color-body-on-dark)',
        letterSpacing: '-0.374px',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      }}>
        {p.name.toLowerCase()}
        {p.tag && (
          <sup style={{ color: tagColor(p.tag), fontSize: '0.5em', fontWeight: 700 }}>
            {p.tag}
          </sup>
        )}
      </div>
      <div style={{
        fontFamily: 'var(--font-text)',
        fontSize: isBench ? '10px' : 'clamp(10px, 1.2vw, 13px)',
        fontWeight: 400,
        color: 'var(--color-body-muted)',
        letterSpacing: '-0.224px',
      }}>
        {p.nation} {p.price.toFixed(1)}
      </div>
    </div>
  );

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'var(--color-surface-tile-1)',
      zIndex: 200,
      display: 'flex',
      flexDirection: 'column',
      overflowY: 'auto',
    }}>
      {/* ── HEADER ── */}
      <div style={{
        position: 'sticky', top: 0,
        backgroundColor: 'var(--color-surface-tile-1)',
        borderBottom: '1px solid var(--color-ink-muted-80)',
        padding: '16px var(--spacing-lg)',
        zIndex: 10,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-text)', fontSize: '22px', fontWeight: 600,
            color: 'var(--color-body-on-dark)', letterSpacing: '-0.374px',
          }}>
            {data.squadName}
          </div>
          <div style={{
            fontFamily: 'var(--font-text)', fontSize: '13px', fontWeight: 400,
            color: 'var(--color-ink-muted-48)', letterSpacing: '0.05em',
            textTransform: 'uppercase',
          }}>
            {data.manager} · {data.formation} · {data.budget}m left
          </div>
        </div>
        <button onClick={onBack} style={{
          background: 'none', border: 'none',
          color: 'var(--color-body-muted)', cursor: 'pointer',
          fontFamily: 'var(--font-text)', fontSize: '14px', letterSpacing: '-0.224px',
        }}>
          [ close ]
        </button>
      </div>

      {/* ── PITCH ── */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-evenly',
        padding: 'var(--spacing-lg) 0',
        gap: 'var(--spacing-md)',
        minHeight: '60vh',
      }}>
        {POSITION_ORDER.map(pos => {
          const row = byPosition(pos);
          if (!row.length) return null;
          return (
            <div key={pos} style={{
              display: 'flex',
              justifyContent: 'space-evenly',
              alignItems: 'flex-start',
              padding: '0 var(--spacing-lg)',
            }}>
              {row.map(p => renderPlayer(p))}
            </div>
          );
        })}
      </div>

      {/* ── BENCH ── */}
      <div style={{ padding: 'var(--spacing-sm) var(--spacing-lg) 100px' }}>
        <div style={{
          fontFamily: 'var(--font-text)', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.12em', textTransform: 'uppercase',
          color: 'var(--color-ink-muted-48)',
          borderTop: '1px solid var(--color-ink-muted-80)',
          paddingTop: 'var(--spacing-sm)',
          marginBottom: 'var(--spacing-sm)',
        }}>bench</div>
        <div style={{ display: 'flex', justifyContent: 'space-evenly', gap: 4 }}>
          {data.bench.map(p => renderPlayer(p, true))}
        </div>
      </div>
    </div>
  );
};
