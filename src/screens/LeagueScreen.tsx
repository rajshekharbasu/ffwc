import React, { useState } from 'react';
import { mockMatchweek, mockTable } from '../data/mockLeague';
import type { H2HMatchup } from '../data/mockLeague';
import { ManagerSquadViewer } from './ManagerSquadViewer';

type LeagueView = 'matchweek' | 'table';

export const LeagueScreen: React.FC = () => {
  const [view, setView] = useState<LeagueView>('matchweek');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [viewingManager, setViewingManager] = useState<string | null>(null);

  if (viewingManager) {
    return (
      <ManagerSquadViewer
        manager={viewingManager}
        onBack={() => setViewingManager(null)}
      />
    );
  }

  // measure real header height: ~64px
  const HEADER_H = 64;

  return (
    <div className="screen-base" style={{ paddingBottom: '80px' }}>

      {/* ── TOP HEADER TOGGLE ── */}
      <header className="league-header">
        <button
          className={`league-toggle ${view === 'matchweek' ? 'active' : ''}`}
          onClick={() => setView('matchweek')}
        >
          [ matchweek 04 ]
        </button>
        <button
          className={`league-toggle ${view === 'table' ? 'active' : ''}`}
          onClick={() => setView('table')}
        >
          [ overall ]
        </button>
      </header>

      {/* ── MATCHWEEK VIEW ── */}
      {view === 'matchweek' && (
        <div style={{ paddingTop: `${HEADER_H}px` }}>
          {mockMatchweek.map(match => (
            <MatchupRow
              key={match.id}
              match={match}
              isExpanded={expandedId === match.id}
              onToggle={() => setExpandedId(expandedId === match.id ? null : match.id)}
              onViewManager={setViewingManager}
            />
          ))}
        </div>
      )}

      {/* ── OVERALL TABLE VIEW ── */}
      {view === 'table' && (
        <div style={{ paddingTop: `${HEADER_H}px` }}>
          {/* Column headers */}
          <div className="table-header-row">
            <span className="table-col-pos">pos</span>
            <span className="table-col-manager">manager</span>
            <span className="table-col-record">w-d-l</span>
            <span className="table-col-pts">pts</span>
          </div>
          {mockTable.map(entry => (
            <div
              key={entry.rank}
              className={`table-row ${entry.rank === 1 ? 'rank-1' : ''}`}
              onClick={() => setViewingManager(entry.manager)}
              style={{ cursor: 'pointer' }}
            >
              <span className="table-col-pos">{entry.rank}</span>
              <div className="table-col-manager">
                <span className="table-manager-name">{entry.manager}</span>
                <span className="table-squad-name">{entry.squad}</span>
              </div>
              <span className="table-col-record">{entry.w}-{entry.d}-{entry.l}</span>
              <span className="table-col-pts">{entry.pts}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// MATCHUP ROW
// ─────────────────────────────────────────────────────────
interface MatchupRowProps {
  match: H2HMatchup;
  isExpanded: boolean;
  onToggle: () => void;
  onViewManager: (manager: string) => void;
}

const MatchupRow: React.FC<MatchupRowProps> = ({ match, isExpanded, onToggle, onViewManager }) => {
  const homeDuel = match.duel.homeRating > match.duel.awayRating;
  const awayDuel = match.duel.awayRating > match.duel.homeRating;
  const homeAntiPos = match.antiheroes.home.pts > 0;
  const awayAntiPos = match.antiheroes.away.pts > 0;

  return (
    <div className={`matchup-row ${isExpanded ? 'expanded' : ''}`} onClick={onToggle}>

      {/* ── SCORE LINE ── */}
      <div className="matchup-score-line">
        {/* Clickable manager name */}
        <button
          className="matchup-manager matchup-manager-btn"
          onClick={e => { e.stopPropagation(); onViewManager(match.home.manager); }}
        >
          {match.home.manager}
        </button>

        <div className="matchup-score-block">
          {match.isLive && <span className="live-dot" />}
          <span className="matchup-score">{match.home.pts}</span>
          <span className="matchup-divider"> — </span>
          <span className="matchup-score">{match.away.pts}</span>
        </div>

        <button
          className="matchup-manager matchup-manager-btn matchup-manager-right"
          onClick={e => { e.stopPropagation(); onViewManager(match.away.manager); }}
        >
          {match.away.manager}
        </button>
      </div>

      {/* ── EXPANDED: TALE OF THE TAPE ── */}
      {isExpanded && (
        <div className="tale-of-tape" onClick={e => e.stopPropagation()}>

          {/* DUEL */}
          <div className="tape-section">
            <span className="tape-label">[ duel ]</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span className={`tape-player ${homeDuel ? 'tape-winner' : ''}`}>
                {match.duel.homePlayer} ({match.duel.homeRating})
                {homeDuel && <span className="tape-bonus"> +5</span>}
              </span>
              <span className="tape-vs-inline">vs</span>
              <span className={`tape-player ${awayDuel ? 'tape-winner' : ''}`}>
                {match.duel.awayPlayer} ({match.duel.awayRating})
                {awayDuel && <span className="tape-bonus"> +5</span>}
              </span>
            </div>
          </div>

          {/* ANTIHERO HOME */}
          <div className="tape-section">
            <span className="tape-label">{match.antiheroes.home.manager}'s liability</span>
            <span className={`tape-antihero ${homeAntiPos ? 'tape-antihero-hot' : ''}`}>
              {match.antiheroes.home.player}{' '}
              <span className="tape-antihero-stat">
                ({match.antiheroes.home.redCards > 0
                  ? `${match.antiheroes.home.redCards} red card${match.antiheroes.home.redCards > 1 ? 's' : ''}`
                  : `${match.antiheroes.home.fouls} foul${match.antiheroes.home.fouls !== 1 ? 's' : ''}`},
                {' '}{match.antiheroes.home.pts > 0 ? '+' : ''}{match.antiheroes.home.pts} pts)
              </span>
            </span>
          </div>

          {/* ANTIHERO AWAY */}
          <div className="tape-section">
            <span className="tape-label">{match.antiheroes.away.manager}'s liability</span>
            <span className={`tape-antihero ${awayAntiPos ? 'tape-antihero-hot' : ''}`}>
              {match.antiheroes.away.player}{' '}
              <span className="tape-antihero-stat">
                ({match.antiheroes.away.redCards > 0
                  ? `${match.antiheroes.away.redCards} red card${match.antiheroes.away.redCards > 1 ? 's' : ''}`
                  : `${match.antiheroes.away.fouls} foul${match.antiheroes.away.fouls !== 1 ? 's' : ''}`},
                {' '}{match.antiheroes.away.pts > 0 ? '+' : ''}{match.antiheroes.away.pts} pts)
              </span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
