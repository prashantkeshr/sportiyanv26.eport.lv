import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import SportIcon from '../components/ui/SportIcon';
import MatchRow from '../components/match/MatchRow';
import {
  type Innings, type MatchData, type MatchTeam, UNVERIFIED, byDateDesc, eventTitle, fmtDate,
  isWinner, sideScore, sportName, statusLabel,
} from '../components/match/format';
import s from './MatchDetailPage.module.css';

interface Named { id: string; name: string }

export default function MatchDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: match, loading, error } = useFetch<MatchData>(`matches/${id}.json`);
  const { data: all } = useFetch<MatchData[]>('matches/all.json');
  const { data: teams } = useFetch<Named[]>('teams/all.json');
  const { data: competitions } = useFetch<Named[]>('competitions/all.json');

  usePageMeta(match ? `${eventTitle(match)}, ${match.matchType}` : 'Match', match?.result?.summary);

  if (loading) return <div className="container"><div className={`skeleton ${s.loading}`} aria-label="Loading match" /></div>;
  if (error || !match) {
    return (
      <div className="container">
        <div className="section empty-state" role="alert">
          <p className="empty-state__title">Match not found</p>
          <p><Link to="/matches" className="section-link">Back to the match centre</Link></p>
        </div>
      </div>
    );
  }

  const race = match.sportId === 'formula-1';
  const competition = competitions?.find(c => c.id === match.competitionId);
  const teamLink = (t: MatchTeam) => (teams?.some(x => x.id === t.teamId) ? `/teams/${t.teamId}` : undefined);
  const related = (all ?? [])
    .filter(m => m.id !== match.id && (match.competitionId
      ? m.competitionId === match.competitionId
      : m.sportId === match.sportId))
    .sort(byDateDesc).slice(0, 5);
  const hasDetail = !!(match.innings?.length || match.goals?.length || match.highlights?.length);

  return (
    <div className="container">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ol>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/matches">Scores</Link></li>
          <li><Link to={`/matches?sport=${match.sportId}`}>{sportName(match.sportId)}</Link></li>
          <li aria-current="page">{eventTitle(match)}</li>
        </ol>
      </nav>

      <header className={`panel ${s.board}`}>
        <div className="panel-head">
          <span className={s.context}>
            <SportIcon id={match.sportId} size={16} />
            {competition
              ? <Link to={`/competitions/${competition.id}`}>{competition.name}</Link>
              : sportName(match.sportId)}
            <span className="text-muted">{match.matchType}{match.season ? `, ${match.season}` : ''}</span>
          </span>
          <span className="badge">{statusLabel(match)}</span>
        </div>

        <h1 className="sr-only">{eventTitle(match)}, {match.matchType}</h1>

        {race ? (
          <div className={s.race}>
            <p className={s.raceName}>{eventTitle(match)}</p>
            {match.result?.winnerLabel
              ? <p><span className="eyebrow">Winner</span> <strong>{match.result.winnerLabel}</strong></p>
              : <p className="text-muted">Listed: {match.teams.map(t => t.label).join(', ')}</p>}
          </div>
        ) : (
          <ul className={`list-rows ${s.sides}`}>
            {match.teams.map((t, i) => {
              const score = sideScore(match, i);
              const to = teamLink(t);
              const won = isWinner(match, t);
              return (
                <li key={i} className={`${s.side} ${won ? s.won : ''}`}>
                  <span className={s.team}>
                    {to ? <Link to={to}>{t.label}</Link> : t.label}
                    {won && <span className="badge badge--reference">Winner</span>}
                  </span>
                  {score && (
                    <span className={s.score}>
                      {score.sub && <small>{score.sub}</small>} {score.main}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        )}

        <div className={s.facts}>
          {match.result?.summary && <p className={s.summary}>{match.result.summary}</p>}
          <dl>
            <div><dt>Date</dt><dd>{fmtDate(match.date, true)}</dd></div>
            {match.venueLabel && <div><dt>Venue</dt><dd>{match.venueLabel}</dd></div>}
            {match.result?.score && <div><dt>Recorded score</dt><dd className="num">{match.result.score}</dd></div>}
          </dl>
        </div>
      </header>

      {UNVERIFIED.has(match.id) && (
        <p className={`notice ${s.warn}`} role="note">
          <span className="badge badge--fire">Unverified</span>
          This entry is demonstration data that has not been confirmed and may not reflect what happened.
        </p>
      )}

      <div className={s.layout}>
        <div>
          {match.sportId === 'cricket' && !!match.innings?.length && (
            <section className="section" aria-labelledby="card-h">
              <div className="section-head"><h2 className="section-title" id="card-h">Scorecard highlights</h2></div>
              <div className={s.stack}>{match.innings.map((inn, i) => <InningsCard key={i} inn={inn} />)}</div>
            </section>
          )}

          {!!match.goals?.length && (
            <section className="section" aria-labelledby="goals-h">
              <div className="section-head"><h2 className="section-title" id="goals-h">Goals</h2></div>
              <div className="panel table-wrap">
                <table className="data-table">
                  <thead><tr><th className="rank">Min</th><th>Scorer</th><th>Team</th><th>Type</th></tr></thead>
                  <tbody>
                    {match.goals.map((g, i) => (
                      <tr key={i}>
                        <td className="rank">{g.minute}&prime;</td>
                        <td>{g.scorer}</td>
                        <td>{g.team}</td>
                        <td className="text-muted">{g.type === 'penalty' ? 'Penalty' : g.type === 'own goal' ? 'Own goal' : 'Goal'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {!!match.highlights?.length && (
            <section className="section" aria-labelledby="notes-h">
              <div className="section-head"><h2 className="section-title" id="notes-h">Match notes</h2></div>
              <ul className="panel list-rows">
                {match.highlights.map((h, i) => <li key={i} className="list-row">{h}</li>)}
              </ul>
            </section>
          )}

          {!hasDetail && (
            <div className="section empty-state">
              <p className="empty-state__title">No {match.sportId === 'cricket' ? 'scorecard' : 'detail'} on file</p>
              <p>The dataset records only the fixture{match.result ? ' and its result' : ''}.</p>
            </div>
          )}
        </div>

        <aside>
          {related.length > 0 && (
            <section className="section" aria-labelledby="rel-h">
              <div className="section-head">
                <h2 className="section-title" id="rel-h">Related fixtures</h2>
                <Link to="/matches" className="section-link">All scores</Link>
              </div>
              <ul className="panel list-rows">{related.map(m => <li key={m.id}><MatchRow match={m} /></li>)}</ul>
            </section>
          )}
          <div className="section notice">
            <span className="badge badge--demo">Demonstration data</span>
            {match.sources?.map((src, i) => (
              <span key={i}>{src.url ? <a href={src.url} rel="noopener noreferrer">{src.label}</a> : src.label}</span>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

function InningsCard({ inn }: { inn: Innings }) {
  return (
    <div className="panel">
      <div className="panel-head">
        <span>{inn.team}</span>
        <span className="num">{inn.runs}/{inn.wickets} <small className="text-muted">({inn.overs} ov)</small></span>
      </div>
      {!!inn.topScorers?.length && (
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Batter</th><th className="num">Runs</th><th className="num">Balls</th><th className="num">SR</th></tr></thead>
            <tbody>
              {inn.topScorers.map((b, i) => (
                <tr key={i}>
                  <td>{b.name}</td><td className="num">{b.runs}</td><td className="num">{b.balls}</td>
                  <td className="num">{b.balls ? ((b.runs / b.balls) * 100).toFixed(1) : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {!!inn.topBowlers?.length && (
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Opposing bowler</th><th className="num">Overs</th><th className="num">Runs</th><th className="num">Wkts</th></tr></thead>
            <tbody>
              {inn.topBowlers.map((b, i) => (
                <tr key={i}>
                  <td>{b.name}</td><td className="num">{b.overs}</td><td className="num">{b.runs}</td><td className="num">{b.wickets}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
