import React, { useState, useMemo, useRef, useCallback } from 'react';
import type { DraftedSlot, Player, Tag, Position } from '../types';
import { PlayerIndex } from './PlayerIndex';

// ─────────────────────────────────────────────
// FORMATION DEFINITIONS
// ─────────────────────────────────────────────
type FormationKey = '4-3-3' | '4-4-2' | '3-5-2' | '4-2-3-1' | '5-3-2';
const FORMATIONS: FormationKey[] = ['4-3-3', '4-4-2', '3-5-2', '4-2-3-1', '5-3-2'];

const FORMATION_SLOTS: Record<FormationKey, Position[]> = {
  '4-3-3':  ['gk','def','def','def','def','mid','mid','mid','fwd','fwd','fwd'],
  '4-4-2':  ['gk','def','def','def','def','mid','mid','mid','mid','fwd','fwd'],
  '3-5-2':  ['gk','def','def','def','mid','mid','mid','mid','mid','fwd','fwd'],
  '4-2-3-1':['gk','def','def','def','def','mid','mid','mid','mid','mid','fwd'],
  '5-3-2':  ['gk','def','def','def','def','def','mid','mid','mid','fwd','fwd'],
};

// Bench: 1 GK + 4 any (any position)
const BENCH_POSITIONS: Position[] = ['gk', 'mid', 'def', 'fwd', 'mid'];
const BENCH_OFFSET = 100; // bench slot indices start at 100 to avoid collision

function buildSquadFromFormation(
  formation: FormationKey,
  existingSquad: DraftedSlot[]
): DraftedSlot[] {
  const positions = FORMATION_SLOTS[formation];
  const byPosition: Record<Position, Array<{ player: Player; tag: Tag }>> = {
    gk: [], def: [], mid: [], fwd: []
  };
  existingSquad
    .filter(s => !s.isBench)
    .forEach(s => {
      if (s.player) byPosition[s.position].push({ player: s.player, tag: s.tag });
    });

  return positions.map((pos, idx) => {
    const existing = byPosition[pos].shift() ?? null;
    return { index: idx, position: pos, player: existing?.player ?? null, tag: existing?.tag ?? null, isBench: false };
  });
}

function buildBench(existingBench: DraftedSlot[]): DraftedSlot[] {
  return BENCH_POSITIONS.map((pos, i) => {
    const existing = existingBench[i];
    return {
      index: BENCH_OFFSET + i,
      position: pos,
      player: existing?.player ?? null,
      tag: null,
      isBench: true,
    };
  });
}

const SAVE_KEY = 'offside_squad_v1';

function loadSavedSquad(): { squad: DraftedSlot[]; bench: DraftedSlot[] } | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

// ─────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────
export const PitchScreen: React.FC = () => {
  const [formationIndex, setFormationIndex] = useState(0);
  const currentFormation = FORMATIONS[formationIndex];

  const saved = loadSavedSquad();

  const [squad, setSquad] = useState<DraftedSlot[]>(() =>
    saved?.squad ?? buildSquadFromFormation(currentFormation, [])
  );
  const [bench, setBench] = useState<DraftedSlot[]>(() =>
    saved?.bench ?? buildBench([])
  );
  const [saveState, setSaveState] = useState<'idle' | 'saved'>('idle');

  // draftingTarget: null | { area: 'squad' | 'bench'; index: number; position: Position }
  const [draftingTarget, setDraftingTarget] = useState<{
    area: 'squad' | 'bench';
    index: number;
    position: Position;
  } | null>(null);

  const [activeMenu, setActiveMenu] = useState<{ area: 'squad' | 'bench'; index: number } | null>(null);
  const dragSource = useRef<{ area: 'squad' | 'bench'; index: number } | null>(null);

  // ── Computed ───────────────────────────────
  const allPlayers = [...squad, ...bench];
  const draftedStartingCount = squad.filter(s => s.player !== null).length;
  const spent = allPlayers.reduce((acc, s) => acc + (s.player?.price ?? 0), 0);
  const budget = (100.0 - spent).toFixed(1);

  const homerTaxNations = useMemo(() => {
    const counts: Record<string, number> = {};
    squad.forEach(s => {
      if (s.player) counts[s.player.nation] = (counts[s.player.nation] ?? 0) + 1;
    });
    return Object.entries(counts).filter(([, c]) => c >= 4).map(([n]) => n);
  }, [squad]);

  const draftedPlayerIds = useMemo(
    () => new Set(allPlayers.filter(s => s.player).map(s => s.player!.id)),
    [squad, bench]
  );

  // ── Formation Cycling ──────────────────────
  const cycleFormation = () => {
    const nextIndex = (formationIndex + 1) % FORMATIONS.length;
    setSquad(prev => buildSquadFromFormation(FORMATIONS[nextIndex], prev));
    setFormationIndex(nextIndex);
    setActiveMenu(null);
  };

  // ── Drafting ───────────────────────────────
  const handleDraftPlayer = useCallback((player: Player) => {
    if (!draftingTarget) return;
    if (draftingTarget.area === 'squad') {
      setSquad(prev => {
        const next = [...prev];
        const idx = next.findIndex(s => s.index === draftingTarget.index);
        if (idx !== -1) next[idx] = { ...next[idx], player, tag: null };
        return next;
      });
    } else {
      setBench(prev => {
        const next = [...prev];
        const idx = next.findIndex(s => s.index === draftingTarget.index);
        if (idx !== -1) next[idx] = { ...next[idx], player, tag: null };
        return next;
      });
    }
    setDraftingTarget(null);
  }, [draftingTarget]);

  // ── Tags ───────────────────────────────────
  const handleSetTag = (area: 'squad' | 'bench', slotIndex: number, newTag: Tag) => {
    const setter = area === 'squad' ? setSquad : setBench;
    setter(prev => {
      const alreadySet = prev.find(s => s.index === slotIndex)?.tag === newTag;
      return prev.map(s => {
        if (s.index === slotIndex) return { ...s, tag: alreadySet ? null : newTag };
        if (s.tag === newTag) return { ...s, tag: null };
        return s;
      });
    });
    // Also clear from the other list
    const otherSetter = area === 'squad' ? setBench : setSquad;
    otherSetter(prev => prev.map(s => s.tag === newTag ? { ...s, tag: null } : s));
    setActiveMenu(null);
  };

  const handleDrop = (area: 'squad' | 'bench', slotIndex: number) => {
    const setter = area === 'squad' ? setSquad : setBench;
    setter(prev => prev.map(s => s.index === slotIndex ? { ...s, player: null, tag: null } : s));
    setActiveMenu(null);
  };

  // ── Drag & Drop ────────────────────────────
  const onDragStart = (area: 'squad' | 'bench', index: number) => {
    dragSource.current = { area, index };
  };

  const onDragOver = (e: React.DragEvent) => e.preventDefault();

  const onDropSlot = (targetArea: 'squad' | 'bench', targetIndex: number) => {
    const src = dragSource.current;
    if (!src) return;
    if (src.area === targetArea && src.index === targetIndex) return;

    const getList = (area: 'squad' | 'bench') => area === 'squad' ? squad : bench;
    const srcSlot = getList(src.area).find(s => s.index === src.index);
    const tgtSlot = getList(targetArea).find(s => s.index === targetIndex);
    if (!srcSlot || !tgtSlot) return;
    // Same position type ONLY (bench gk can swap with starting gk etc.)
    if (srcSlot.position !== tgtSlot.position) return;

    const update = (list: DraftedSlot[], fromIdx: number, toPlayer: Player | null, toTag: Tag) =>
      list.map(s => s.index === fromIdx ? { ...s, player: toPlayer, tag: toTag } : s);

    if (src.area === targetArea) {
      const setter = src.area === 'squad' ? setSquad : setBench;
      setter(prev =>
        prev.map(s => {
          if (s.index === src.index) return { ...s, player: tgtSlot.player, tag: tgtSlot.tag };
          if (s.index === targetIndex) return { ...s, player: srcSlot.player, tag: srcSlot.tag };
          return s;
        })
      );
    } else {
      if (src.area === 'squad') {
        setSquad(prev => update(prev, src.index, tgtSlot.player, tgtSlot.tag));
        setBench(prev => update(prev, targetIndex, srcSlot.player, srcSlot.tag));
      } else {
        setBench(prev => update(prev, src.index, tgtSlot.player, tgtSlot.tag));
        setSquad(prev => update(prev, targetIndex, srcSlot.player, srcSlot.tag));
      }
    }
    dragSource.current = null;
  };

  // ── Save ───────────────────────────────────
  const handleSave = () => {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({ squad, bench }));
      setSaveState('saved');
      setTimeout(() => setSaveState('idle'), 2000);
    } catch { /* noop */ }
  };

  // ── Player Index Overlay ───────────────────
  if (draftingTarget) {
    return (
      <PlayerIndex
        targetPosition={draftingTarget.position}
        draftedPlayerIds={draftedPlayerIds}
        onBack={() => setDraftingTarget(null)}
        onDraftPlayer={handleDraftPlayer}
        allowAllPositions={draftingTarget.area === 'bench' && draftingTarget.index !== BENCH_OFFSET}
      />
    );
  }

  // ── Render Slot ────────────────────────────
  const renderSlot = (slot: DraftedSlot, area: 'squad' | 'bench') => {
    const isMenuOpen = activeMenu?.area === area && activeMenu?.index === slot.index;
    const isHomerTaxed = !slot.isBench && homerTaxNations.includes(slot.player?.nation ?? '');
    const weakened = isHomerTaxed || slot.tag === 'a';

    if (!slot.player) {
      return (
        <div
          key={slot.index}
          style={{ textAlign: 'center', flex: 1 }}
          onDragOver={onDragOver}
          onDrop={() => onDropSlot(area, slot.index)}
        >
          <button
            className="pitch-slot-empty"
            onClick={() => {
              setActiveMenu(null);
              setDraftingTarget({ area, index: slot.index, position: slot.position });
            }}
          >
            + {slot.position}
          </button>
        </div>
      );
    }

    return (
      <div
        key={slot.index}
        style={{ textAlign: 'center', flex: 1, position: 'relative', padding: '0 4px' }}
        draggable
        onDragStart={() => onDragStart(area, slot.index)}
        onDragOver={onDragOver}
        onDrop={() => onDropSlot(area, slot.index)}
      >
        <button
          className="pitch-slot-drafted"
          onClick={e => {
            e.stopPropagation();
            setActiveMenu(isMenuOpen ? null : { area, index: slot.index });
          }}
          style={{ fontWeight: weakened ? 300 : 600 }}
        >
          <span className={`pitch-player-name ${slot.isBench ? 'bench-name' : ''}`}>
            {slot.player.name.toLowerCase()}
            {slot.tag === 'c' && <sup style={{ color: 'var(--color-body-on-dark)', fontSize: '0.55em', fontWeight: 700 }}>c</sup>}
            {slot.tag === 'd' && <sup style={{ color: 'var(--color-primary)', fontSize: '0.55em', fontWeight: 700 }}>d</sup>}
            {slot.tag === 'a' && <sup style={{ color: 'var(--color-danger-red)', fontSize: '0.55em', fontWeight: 700 }}>a</sup>}
          </span>
          <span className={`pitch-player-meta ${slot.isBench ? 'bench-meta' : ''}`}>
            {slot.player.nation} {slot.player.price.toFixed(1)}
          </span>
        </button>

        {isMenuOpen && (
          <div className="tactical-menu" onClick={e => e.stopPropagation()}>
            {!slot.isBench && (
              <>
                <button onClick={() => handleSetTag(area, slot.index, 'a')}>
                  <span style={{ color: slot.tag === 'a' ? 'var(--color-body-on-dark)' : 'var(--color-danger-red)' }}>[ a ]</span>
                </button>
                <span style={{ color: 'var(--color-ink-muted-48)' }}>·</span>
                <button onClick={() => handleSetTag(area, slot.index, 'd')}>
                  <span style={{ color: slot.tag === 'd' ? 'var(--color-body-on-dark)' : 'var(--color-primary)' }}>[ d ]</span>
                </button>
                <span style={{ color: 'var(--color-ink-muted-48)' }}>·</span>
                <button onClick={() => handleSetTag(area, slot.index, 'c')}>
                  <span style={{ color: 'var(--color-body-on-dark)' }}>[ c ]</span>
                </button>
                <span style={{ color: 'var(--color-ink-muted-48)' }}>·</span>
              </>
            )}
            <button onClick={() => handleDrop(area, slot.index)}>
              <span style={{ color: 'var(--color-body-muted)' }}>[ drop ]</span>
            </button>
          </div>
        )}
      </div>
    );
  };

  const positions: Position[] = ['fwd', 'mid', 'def', 'gk'];

  return (
    <div
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-surface-tile-1)', userSelect: 'none', paddingBottom: '80px' }}
      onClick={() => setActiveMenu(null)}
    >
      {/* ── HEADER ── */}
      <header className="pitch-header">
        <button className="pitch-formation-toggle" onClick={cycleFormation}>
          [ {currentFormation} ]
        </button>
        <div className="pitch-status">
          <span>{budget}m</span>
          <span style={{ color: 'var(--color-ink-muted-48)', margin: '0 6px' }}>//</span>
          <span>{draftedStartingCount}/11</span>
        </div>
        <button
          className="pitch-save-btn"
          onClick={handleSave}
          style={{ color: saveState === 'saved' ? 'var(--color-success-green)' : 'var(--color-body-muted)' }}
        >
          {saveState === 'saved' ? '[ saved ✓ ]' : '[ save ]'}
        </button>
      </header>

      {/* ── HOMER TAX BANNER ── */}
      {homerTaxNations.length > 0 && (
        <div className="homer-tax-banner">
          <span className="homer-tax-icon">!</span>
          <div>
            <span className="homer-tax-title">stacking penalty active</span>
            <span className="homer-tax-detail">
              {homerTaxNations.join(', ')} yields <strong>0.75×</strong>
            </span>
          </div>
        </div>
      )}

      {/* ── STARTING XI ── */}
      <div
        className="pitch-canvas"
        style={{ paddingTop: homerTaxNations.length > 0 ? '116px' : '60px' }}
      >
        {positions.map(pos =>
          squad.some(s => s.position === pos) && (
            <div key={pos} style={{ display: 'flex', justifyContent: 'space-evenly', alignItems: 'flex-start', width: '100%', padding: '0 var(--spacing-lg)' }}>
              {squad.filter(s => s.position === pos).map(slot => renderSlot(slot, 'squad'))}
            </div>
          )
        )}
      </div>

      {/* ── BENCH ── */}
      <div className="bench-section">
        <div className="bench-label">bench</div>
        <div className="bench-row">
          {bench.map(slot => renderSlot(slot, 'bench'))}
        </div>
      </div>
    </div>
  );
};
