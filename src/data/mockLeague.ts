export interface H2HMatchup {
  id: string;
  home: { manager: string; pts: number };
  away: { manager: string; pts: number };
  isLive: boolean;
  duel: {
    homePlayer: string; homeRating: number;
    awayPlayer: string; awayRating: number;
  };
  antiheroes: {
    home: { manager: string; player: string; fouls: number; redCards: number; pts: number };
    away: { manager: string; player: string; fouls: number; redCards: number; pts: number };
  };
}

export interface LeagueEntry {
  rank: number;
  manager: string;
  squad: string;
  w: number; d: number; l: number;
  pts: number;
}

export interface MockSquadPlayer {
  name: string;
  position: 'gk' | 'def' | 'mid' | 'fwd';
  nation: string;
  price: number;
  tag?: 'c' | 'd' | 'a';
}

export interface MockManagerSquad {
  manager: string;
  squadName: string;
  formation: string;
  budget: string;
  players: MockSquadPlayer[];
  bench: MockSquadPlayer[];
}

export const mockManagerSquads: Record<string, MockManagerSquad> = {
  zoe: {
    manager: 'zoe', squadName: 'Le Classique FC', formation: '4-3-3', budget: '2.5',
    players: [
      { name: 'Alisson', position: 'gk', nation: 'bra', price: 6.0 },
      { name: 'Hernandez', position: 'def', nation: 'fra', price: 7.0, tag: 'a' },
      { name: 'Dias', position: 'def', nation: 'por', price: 6.5 },
      { name: 'Marquinhos', position: 'def', nation: 'bra', price: 6.0 },
      { name: 'Stones', position: 'def', nation: 'eng', price: 6.0 },
      { name: 'De Bruyne', position: 'mid', nation: 'bel', price: 11.0, tag: 'c' },
      { name: 'Bellingham', position: 'mid', nation: 'eng', price: 10.5 },
      { name: 'Rodri', position: 'mid', nation: 'spa', price: 9.0 },
      { name: 'Mbappe', position: 'fwd', nation: 'fra', price: 12.5 },
      { name: 'Griezmann', position: 'fwd', nation: 'fra', price: 10.0, tag: 'd' },
      { name: 'Vinicius', position: 'fwd', nation: 'bra', price: 11.0 },
    ],
    bench: [
      { name: 'Pickford', position: 'gk', nation: 'eng', price: 5.0 },
      { name: 'Romero', position: 'def', nation: 'arg', price: 5.5 },
      { name: 'Valverde', position: 'mid', nation: 'uru', price: 8.5 },
      { name: 'Alvarez', position: 'fwd', nation: 'arg', price: 9.5 },
      { name: 'Saliba', position: 'def', nation: 'fra', price: 6.0 },
    ],
  },
  aryan: {
    manager: 'aryan', squadName: 'Desert Storm XI', formation: '4-4-2', budget: '3.0',
    players: [
      { name: 'Martinez', position: 'gk', nation: 'arg', price: 6.0 },
      { name: 'Romero', position: 'def', nation: 'arg', price: 5.5 },
      { name: 'Otamendi', position: 'def', nation: 'arg', price: 5.0 },
      { name: 'Saliba', position: 'def', nation: 'fra', price: 6.0 },
      { name: 'Hernandez', position: 'def', nation: 'fra', price: 7.0 },
      { name: 'Tchouameni', position: 'mid', nation: 'fra', price: 8.5 },
      { name: 'Enzo', position: 'mid', nation: 'arg', price: 8.0 },
      { name: 'Mac Allister', position: 'mid', nation: 'arg', price: 8.5 },
      { name: 'Valverde', position: 'mid', nation: 'uru', price: 8.5, tag: 'c' },
      { name: 'Kane', position: 'fwd', nation: 'eng', price: 11.5, tag: 'd' },
      { name: 'Messi', position: 'fwd', nation: 'arg', price: 12.0, tag: 'a' },
    ],
    bench: [
      { name: 'Pickford', position: 'gk', nation: 'eng', price: 5.0 },
      { name: 'Dias', position: 'def', nation: 'por', price: 6.5 },
      { name: 'Rodri', position: 'mid', nation: 'spa', price: 9.0 },
      { name: 'Alvarez', position: 'fwd', nation: 'arg', price: 9.5 },
      { name: 'Dembele', position: 'fwd', nation: 'fra', price: 9.0 },
    ],
  },
  rajshekhar: {
    manager: 'rajshekhar', squadName: 'OFFSIDE United', formation: '4-3-3', budget: '1.5',
    players: [
      { name: 'Maignan', position: 'gk', nation: 'fra', price: 5.5 },
      { name: 'Dias', position: 'def', nation: 'por', price: 6.5 },
      { name: 'Saliba', position: 'def', nation: 'fra', price: 6.0 },
      { name: 'Marquinhos', position: 'def', nation: 'bra', price: 6.0 },
      { name: 'Stones', position: 'def', nation: 'eng', price: 6.0 },
      { name: 'De Bruyne', position: 'mid', nation: 'bel', price: 11.0, tag: 'c' },
      { name: 'Tchouameni', position: 'mid', nation: 'fra', price: 8.5, tag: 'a' },
      { name: 'Bellingham', position: 'mid', nation: 'eng', price: 10.5 },
      { name: 'Mbappe', position: 'fwd', nation: 'fra', price: 12.5, tag: 'd' },
      { name: 'Dembele', position: 'fwd', nation: 'fra', price: 9.0 },
      { name: 'Kane', position: 'fwd', nation: 'eng', price: 11.5 },
    ],
    bench: [
      { name: 'Alisson', position: 'gk', nation: 'bra', price: 6.0 },
      { name: 'Romero', position: 'def', nation: 'arg', price: 5.5 },
      { name: 'Valverde', position: 'mid', nation: 'uru', price: 8.5 },
      { name: 'Alvarez', position: 'fwd', nation: 'arg', price: 9.5 },
      { name: 'Vinicius', position: 'fwd', nation: 'bra', price: 11.0 },
    ],
  },
};

// Fallback for managers without a specific squad
export const defaultMockSquad = (manager: string, squadName: string): MockManagerSquad => ({
  manager, squadName, formation: '4-3-3', budget: '4.0',
  players: [
    { name: 'Pickford', position: 'gk', nation: 'eng', price: 5.0 },
    { name: 'Stones', position: 'def', nation: 'eng', price: 6.0 },
    { name: 'Romero', position: 'def', nation: 'arg', price: 5.5 },
    { name: 'Dias', position: 'def', nation: 'por', price: 6.5 },
    { name: 'Hernandez', position: 'def', nation: 'fra', price: 7.0 },
    { name: 'Bellingham', position: 'mid', nation: 'eng', price: 10.5, tag: 'c' },
    { name: 'Rodri', position: 'mid', nation: 'spa', price: 9.0 },
    { name: 'Valverde', position: 'mid', nation: 'uru', price: 8.5, tag: 'd' },
    { name: 'Mbappe', position: 'fwd', nation: 'fra', price: 12.5 },
    { name: 'Kane', position: 'fwd', nation: 'eng', price: 11.5 },
    { name: 'Vinicius', position: 'fwd', nation: 'bra', price: 11.0 },
  ],
  bench: [
    { name: 'Maignan', position: 'gk', nation: 'fra', price: 5.5 },
    { name: 'Saliba', position: 'def', nation: 'fra', price: 6.0 },
    { name: 'Enzo', position: 'mid', nation: 'arg', price: 8.0 },
    { name: 'Alvarez', position: 'fwd', nation: 'arg', price: 9.5 },
    { name: 'Dembele', position: 'fwd', nation: 'fra', price: 9.0 },
  ],
});

export const mockMatchweek: H2HMatchup[] = [
  {
    id: 'h1',
    home: { manager: 'rajshekhar', pts: 42 },
    away: { manager: 'chris', pts: 38 },
    isLive: true,
    duel: { homePlayer: 'mbappe', homeRating: 7.8, awayPlayer: 'dembele', awayRating: 6.2 },
    antiheroes: {
      home: { manager: 'rajshekhar', player: 'tchouameni', fouls: 0, redCards: 0, pts: -2 },
      away: { manager: 'chris',      player: 'otamendi',   fouls: 0, redCards: 1, pts: 8  },
    },
  },
  {
    id: 'h2',
    home: { manager: 'priya', pts: 55 },
    away: { manager: 'sam', pts: 55 },
    isLive: false,
    duel: { homePlayer: 'bellingham', homeRating: 8.1, awayPlayer: 'de bruyne', awayRating: 7.5 },
    antiheroes: {
      home: { manager: 'priya', player: 'martinez', fouls: 1, redCards: 0, pts: 4 },
      away: { manager: 'sam',   player: 'romero',   fouls: 2, redCards: 0, pts: 8 },
    },
  },
  {
    id: 'h3',
    home: { manager: 'lena', pts: 31 },
    away: { manager: 'aryan', pts: 47 },
    isLive: true,
    duel: { homePlayer: 'vinicius', homeRating: 6.9, awayPlayer: 'kane', awayRating: 8.3 },
    antiheroes: {
      home: { manager: 'lena',  player: 'otamendi', fouls: 0, redCards: 0, pts: -2 },
      away: { manager: 'aryan', player: 'saliba',   fouls: 1, redCards: 0, pts:  4 },
    },
  },
  {
    id: 'h4',
    home: { manager: 'zoe', pts: 60 },
    away: { manager: 'dev', pts: 44 },
    isLive: false,
    duel: { homePlayer: 'griezmann', homeRating: 7.2, awayPlayer: 'rodri', awayRating: 7.0 },
    antiheroes: {
      home: { manager: 'zoe', player: 'hernandez', fouls: 2, redCards: 1, pts: 16 },
      away: { manager: 'dev', player: 'dias',      fouls: 0, redCards: 0, pts: -2 },
    },
  },
];

export const mockTable: LeagueEntry[] = [
  { rank: 1, manager: 'zoe',        squad: 'Le Classique FC',   w: 3, d: 1, l: 0, pts: 244 },
  { rank: 2, manager: 'aryan',      squad: 'Desert Storm XI',   w: 3, d: 0, l: 1, pts: 201 },
  { rank: 3, manager: 'priya',      squad: 'Neon Wolves',       w: 2, d: 1, l: 1, pts: 193 },
  { rank: 4, manager: 'sam',        squad: "Sam's Army",        w: 2, d: 1, l: 1, pts: 188 },
  { rank: 5, manager: 'rajshekhar', squad: 'OFFSIDE United',    w: 2, d: 0, l: 2, pts: 172 },
  { rank: 6, manager: 'chris',      squad: 'The Underdogs',     w: 1, d: 1, l: 2, pts: 149 },
  { rank: 7, manager: 'dev',        squad: "Dev's Eleven",      w: 1, d: 0, l: 3, pts: 131 },
  { rank: 8, manager: 'lena',       squad: 'Ghost Brigade',     w: 0, d: 0, l: 4, pts: 98  },
];
