import { useParams, Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import s from './DetailPage.module.css';
import ms from './MatchDetailPage.module.css';

interface MatchTeam { teamId: string | null; label: string; }

interface Innings {
  team: string;
  runs: number;
  wickets: number;
  overs: number;
  extras?: number;
  topScorers?: { name: string; runs: number; balls: number }[];
  topBowlers?: { name: string; wickets: number; runs: number; overs: number }[];
}

interface FootballGoal {
  minute: number;
  scorer: string;
  team: string;
  type?: 'goal' | 'penalty' | 'own goal';
}

interface MatchDetail {
  id: string;
  sportId: string;
  competitionId?: string;
  matchType: string;
  teams: MatchTeam[];
  venueId?: string;
  venueLabel?: string;
  date: string;
  status: string;
  season?: string;
  result?: {
    winner?: string;
    winnerLabel?: string;
    summary: string;
    score?: string;
  };
  innings?: Innings[];
  goals?: FootballGoal[];
  highlights?: string[];
  dataStatus: string;
  sources?: { label: string; url?: string }[];
}

export default function MatchDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: match, loading, error } = useFetch<MatchDetail>(`matches/${id}.json`);

  usePageMeta(
    match ? `${match.teams.map(t => t.label).join(' vs ')} — ${match.matchType}` : 'Match',
    match ? match.result?.summary : undefined,
  );

  if (loading) return <div className={`container ${s.loading}`}>Loading match…</div>;
  if (error || !match) return <div className={`container ${s.error}`}>Match not found.</div>;

  const home = match.teams[0];
  const away = match.teams[1];
  const isWinnerHome = match.result?.winner && home.teamId === match.result.winner;
  const isWinnerAway = match.result?.winner && away.teamId === match.result.winner;

  return (
    <div className="container">
      {/* Hero */}
      <div className={ms.matchHero}>
        <div className={ms.matchMeta}>
          <span className="badge badge--muted">{match.matchType}</span>
          {match.competitionId && (
            <Link to={`/competitions/${match.competitionId}`} className="badge badge--muted">
              {match.competitionId.replace(/-/g, ' ')}
            </Link>
          )}
          {match.season && <span className="badge badge--muted">{match.season}</span>}
          <span className={`badge ${match.status === 'completed' ? 'badge--success' : 'badge--live'}`}>
            {match.status}
          </span>
        </div>

        <div className={ms.scoreline}>
          <div className={`${ms.team} ${isWinnerHome ? ms.winner : ''}`}>
            <Link to={home.teamId ? `/teams/${home.teamId}` : '#'} className={ms.teamName}>
              {home.label}
            </Link>
            {match.result?.score && <span className={ms.score}>{match.result.score.split(/[-–]/)[0]?.trim()}</span>}
          </div>

          <div className={ms.vs}>
            <span>vs</span>
            <span className={ms.date}>{new Date(match.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            {match.venueLabel && <span className={ms.venue}>{match.venueLabel}</span>}
          </div>

          <div className={`${ms.team} ${ms.teamRight} ${isWinnerAway ? ms.winner : ''}`}>
            <Link to={away.teamId ? `/teams/${away.teamId}` : '#'} className={ms.teamName}>
              {away.label}
            </Link>
            {match.result?.score && <span className={ms.score}>{match.result.score.split(/[-–]/)[1]?.trim()}</span>}
          </div>
        </div>

        {match.result?.summary && (
          <p className={ms.resultSummary}>{match.result.summary}</p>
        )}
      </div>

      <div className={s.body}>
        {/* Cricket innings */}
        {match.sportId === 'cricket' && match.innings && match.innings.length > 0 && (
          <div className={s.section}>
            <h2 className={s.sectionTitle}>Scorecard</h2>
            <div className={ms.inningsGrid}>
              {match.innings.map((inn, i) => (
                <div key={i} className={`card ${ms.inningsCard}`}>
                  <div className={ms.inningsHeader}>
                    <span className={ms.inningsTeam}>{inn.team}</span>
                    <span className={ms.inningsScore}>
                      {inn.runs}/{inn.wickets} <span className={ms.inningsOvers}>({inn.overs} ov)</span>
                    </span>
                  </div>
                  {inn.topScorers && inn.topScorers.length > 0 && (
                    <>
                      <p className={ms.inningsSub}>Top Scorers</p>
                      <table className={s.statsTable}>
                        <thead><tr><th>Batter</th><th>R</th><th>B</th></tr></thead>
                        <tbody>
                          {inn.topScorers.map((b, j) => (
                            <tr key={j}><td>{b.name}</td><td>{b.runs}</td><td>{b.balls}</td></tr>
                          ))}
                        </tbody>
                      </table>
                    </>
                  )}
                  {inn.topBowlers && inn.topBowlers.length > 0 && (
                    <>
                      <p className={ms.inningsSub}>Top Bowlers</p>
                      <table className={s.statsTable}>
                        <thead><tr><th>Bowler</th><th>W</th><th>R</th><th>O</th></tr></thead>
                        <tbody>
                          {inn.topBowlers.map((b, j) => (
                            <tr key={j}><td>{b.name}</td><td>{b.wickets}</td><td>{b.runs}</td><td>{b.overs}</td></tr>
                          ))}
                        </tbody>
                      </table>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Football goals */}
        {match.sportId === 'football' && match.goals && match.goals.length > 0 && (
          <div className={s.section}>
            <h2 className={s.sectionTitle}>Goals</h2>
            <div className={ms.goalTimeline}>
              {match.goals.map((g, i) => (
                <div key={i} className={`${ms.goalRow} ${g.team === home.label || g.team === home.teamId ? ms.goalHome : ms.goalAway}`}>
                  <span className={ms.goalMinute}>{g.minute}&apos;</span>
                  <span className={ms.goalScorer}>{g.scorer}</span>
                  {g.type && g.type !== 'goal' && <span className="badge badge--muted">{g.type}</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Highlights */}
        {match.highlights && match.highlights.length > 0 && (
          <div className={s.section}>
            <h2 className={s.sectionTitle}>Match Highlights</h2>
            <ul className={ms.highlights}>
              {match.highlights.map((h, i) => <li key={i}>{h}</li>)}
            </ul>
          </div>
        )}

        {/* Data notice */}
        {match.dataStatus === 'demo' && (
          <div className={ms.dataNotice}>
            <span className="badge badge--demo">Demo data</span>
            <span>Scorecard compiled from public record. Detailed ball-by-ball data not included.</span>
          </div>
        )}

        {/* Quick links */}
        <div className={s.quickLinks}>
          {match.competitionId && (
            <Link to={`/competitions/${match.competitionId}`} className={s.quickLink}>
              Competition
            </Link>
          )}
          {home.teamId && <Link to={`/teams/${home.teamId}`} className={s.quickLink}>{home.label}</Link>}
          {away.teamId && <Link to={`/teams/${away.teamId}`} className={s.quickLink}>{away.label}</Link>}
          <Link to="/sports/cricket" className={s.quickLink}>Cricket hub</Link>
        </div>
      </div>
    </div>
  );
}
