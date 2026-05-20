export type Position = 'gk' | 'def' | 'mid' | 'fwd';
export type Tag = 'c' | 'd' | 'a' | null;
export type Tab = 'squad' | 'league' | 'chat' | 'fixtures';

export interface Player {
  id: string;
  name: string;
  position: Position;
  nation: string;
  price: number;
}

export interface DraftedSlot {
  index: number;
  position: Position;
  player: Player | null;
  tag: Tag;
  isBench?: boolean;
}
