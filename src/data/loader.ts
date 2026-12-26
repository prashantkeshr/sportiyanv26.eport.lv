const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export async function fetchData<T>(path: string): Promise<T> {
  const url = `${BASE}/data/${path}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to load ${url}: ${res.status}`);
  return res.json() as Promise<T>;
}

// Entity types (minimal — full types live in the JSON)
export interface Sport {
  id: string; name: string; category: string; layout: string;
  icon: string; tagline: string; description: string; hue: number;
  governingBody?: string | { name: string; url?: string }; olympic: boolean; dataStatus: string;
  aliases?: string[];
}

export interface Country {
  id: string; name: string; code: string; region: string; hue: number;
  sportsOverview: string; majorSportIds: string[];
  associations: { name: string; sportId: string | null }[];
}

export interface Athlete {
  id: string; name: string; sportId: string; countryId: string;
  status: string; role: string; bio?: string; birthDate?: string;
  achievements?: unknown[]; statistics?: unknown[]; timeline?: unknown[];
}

export interface Team {
  id: string; name: string; shortName: string; sportId: string;
  countryId: string; kind: string; city?: string; founded?: number;
  description?: string; honours?: unknown[];
}

export interface Competition {
  id: string; name: string; shortName?: string; sportId: string;
  tier: string; region: string; format: string; inception?: number;
  govBody?: string; winners?: unknown[]; seasons?: unknown[];
}

export interface Match {
  id: string; sportId: string; competitionId?: string; matchType: string;
  teams: { teamId: string | null; label: string }[];
  venueId?: string; date: string; status: string;
  result?: { winner?: string; winnerLabel?: string; summary: string };
}

export interface Ranking {
  id: string; sportId: string; governingBody: string; rankingType: string;
  asOf: string; entries: { rank: number; label: string; teamId: string | null; points: number | null }[];
}

export interface Record {
  id: string; sportId: string; category: string; title: string;
  holder: { name: string; athleteId?: string; teamId?: string; countryId?: string };
  value: number | string; unit: string; context: string; date?: string;
}

export interface SearchEntry {
  id: string; type: string; label: string; tags: string[]; route: string; meta?: string;
}
