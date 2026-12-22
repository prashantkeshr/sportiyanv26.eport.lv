import { Link } from 'react-router-dom';
import SportIcon from '../ui/SportIcon';
import { type MatchData, UNVERIFIED, eventTitle, fmtDate, isWinner, sideScore, sportName, statusLabel } from './format';
import s from './match.module.css';

/** One fixture line. Head-to-head sports list both sides; motorsport lists the event. */
export default function MatchRow({ match: m }: { match: MatchData }) {
  const race = m.sportId === 'formula-1';
  return (
    <Link to={`/matches/${m.id}`} className={s.row}>
      <span className={s.when}>
        <span className="num">{fmtDate(m.date)}</span>
        <span className={s.status}>{statusLabel(m)}</span>
      </span>
      <span className={s.sides}>
        {race ? (
          <>
            <span className={`${s.side} ${s.won}`}>{eventTitle(m)}</span>
            <span className={s.side}>
              {m.result?.winnerLabel
                ? <>Winner: {m.result.winnerLabel}</>
                : <span className="text-muted">{m.teams.map(t => t.label).join(', ')}</span>}
            </span>
          </>
        ) : m.teams.map((t, i) => {
          const score = sideScore(m, i);
          const won = isWinner(m, t);
          return (
            <span key={i} className={`${s.side} ${won ? s.won : ''}`}>
              <span className={s.name}>{t.label}{won && <span className="sr-only"> (winner)</span>}</span>
              {score ? (
                <span className={s.score}>
                  {score.sub && <small>{score.sub}</small>} {score.main}
                </span>
              ) : won && <span className={s.mark} aria-hidden>Won</span>}
            </span>
          );
        })}
        <span className={s.meta}>
          <SportIcon id={m.sportId} size={13} />
          <span>{sportName(m.sportId)} · {m.matchType}</span>
          {UNVERIFIED.has(m.id) && <span className="badge badge--demo">Unverified</span>}
        </span>
      </span>
    </Link>
  );
}
