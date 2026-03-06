
export interface Game {
  game_id: number;
  game_name: string;
  game_uuid: string;
  id: number;
  live_url?: string;
  partner_id: number;
  status: number;
  thumbnail: string;
  category?: string; // Optional for filtering
}

export interface WinStat {
  id: string;
  user: string;
  game: string;
  amount: number;
  time: string;
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  image: string;
  cta: string;
  color: string;
}
