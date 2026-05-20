import React, { useState, useMemo } from 'react';
import type { Player, Position } from '../types';
import { mockPlayers } from '../data/mockPlayers';

interface PlayerIndexProps {
  onBack: () => void;
  onDraftPlayer: (player: Player) => void;
  targetPosition: Position;
  draftedPlayerIds: Set<string>;
  allowAllPositions?: boolean;
}

export const PlayerIndex: React.FC<PlayerIndexProps> = ({
  onBack, onDraftPlayer, targetPosition, draftedPlayerIds, allowAllPositions = false
}) => {
  const [search, setSearch] = useState('');
  const [sortPriceDesc, setSortPriceDesc] = useState(true);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filteredPlayers = useMemo(() => {
    return mockPlayers
      .filter(p => allowAllPositions || p.position === targetPosition)
      .filter(p => !draftedPlayerIds.has(p.id))
      .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => sortPriceDesc ? b.price - a.price : a.price - b.price);
  }, [targetPosition, search, sortPriceDesc, draftedPlayerIds]);

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'var(--color-surface-tile-1)',
      zIndex: 100,
      display: 'flex',
      flexDirection: 'column',
      overflowY: 'auto',
    }}>
      {/* ── STICKY HEADER ── */}
      <div style={{
        position: 'sticky',
        top: 0,
        backgroundColor: 'var(--color-surface-tile-1)',
        padding: 'var(--spacing-lg) var(--spacing-lg) 0',
        zIndex: 10,
      }}>
        <button
          onClick={onBack}
          style={{
            background: 'none', border: 'none',
            color: 'var(--color-body-muted)',
            fontFamily: 'var(--font-text)',
            fontSize: '14px', letterSpacing: '-0.224px',
            cursor: 'pointer', padding: 0,
            marginBottom: 'var(--spacing-md)',
            display: 'block',
          }}
        >
          [ ← back to pitch ]
        </button>

        {/* Position badge */}
        <div style={{
          fontFamily: 'var(--font-text)',
          fontSize: '12px',
          fontWeight: 600,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'var(--color-ink-muted-48)',
          marginBottom: '6px',
        }}>
          drafting · {targetPosition}
        </div>

        <input
          type="text"
          placeholder="search players..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          autoFocus
          style={{
            background: 'transparent',
            border: 'none',
            borderBottom: '1px solid var(--color-hairline)',
            color: search ? 'var(--color-body-on-dark)' : 'var(--color-ink-muted-48)',
            fontFamily: 'var(--font-display)',
            fontSize: '40px',
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            padding: '12px 0',
            width: '100%',
            outline: 'none',
          }}
        />

        {/* Filter row */}
        <div style={{
          display: 'flex',
          gap: 'var(--spacing-sm)',
          marginTop: 'var(--spacing-md)',
          paddingBottom: 'var(--spacing-md)',
          flexWrap: 'wrap',
        }}>
          <button
            onClick={() => setSortPriceDesc(!sortPriceDesc)}
            style={{
              background: 'none', border: 'none',
              color: 'var(--color-primary)',
              fontFamily: 'var(--font-text)',
              fontSize: '17px', fontWeight: 400,
              cursor: 'pointer', padding: 0,
            }}
          >
            [ sort: price {sortPriceDesc ? '↓' : '↑'} ]
          </button>
          <span style={{ color: 'var(--color-ink-muted-48)', fontFamily: 'var(--font-text)', fontSize: '17px' }}>
            [ nation: all ]
          </span>
        </div>
      </div>

      {/* ── PLAYER LIST ── */}
      <div style={{ padding: '0 var(--spacing-lg) var(--spacing-xl)' }}>
        {filteredPlayers.length === 0 && (
          <div style={{
            fontFamily: 'var(--font-text)',
            fontSize: '24px', fontWeight: 300,
            color: 'var(--color-ink-muted-48)',
            paddingTop: 'var(--spacing-xl)',
          }}>
            no players found.
          </div>
        )}
        {filteredPlayers.map(player => (
          <div
            key={player.id}
            onClick={() => onDraftPlayer(player)}
            onMouseEnter={() => setHoveredId(player.id)}
            onMouseLeave={() => setHoveredId(null)}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              padding: 'var(--spacing-lg) 0',
              cursor: 'pointer',
            }}
          >
            <span style={{
              fontFamily: 'var(--font-text)',
              fontSize: '34px',
              fontWeight: 600,
              lineHeight: 1.47,
              letterSpacing: '-0.374px',
              color: hoveredId === player.id ? 'var(--color-primary)' : 'var(--color-body-on-dark)',
              transition: 'color 0.15s ease',
            }}>
              {player.name.toLowerCase()}
            </span>
            <span style={{
              fontFamily: 'var(--font-text)',
              fontSize: '17px',
              fontWeight: 400,
              color: 'var(--color-body-muted)',
              whiteSpace: 'nowrap',
              marginLeft: 'var(--spacing-lg)',
            }}>
              {player.nation} {player.price.toFixed(1)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
