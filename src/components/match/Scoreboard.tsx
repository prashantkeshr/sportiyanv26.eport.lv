import { Link } from 'react-router-dom';
import MatchRow from './MatchRow';
import { type MatchData, sportName } from './format';
import s from './match.module.css';

interface Props {
  matches: MatchData[];
  competitions?: { id: string; name: string }[] | null;
}

/** Fixtures grouped by competition, in the order the list first mentions each. */
export default function Scoreboard({ matches, competitions }: Props) {
  const names = new Map(competitions?.map(c => [c.id, c.name]));
  const groups = new Map<string, MatchData[]>();
  for (const m of matches) {
    const key = m.competitionId ?? `sport:${m.sportId}`;
    groups.set(key, [...(groups.get(key) ?? []), m]);
  }

  return (
    <div className="panel">
      {[...groups].map(([key, list]) => {
        const comp = list[0].competitionId;
        return (
          <section key={key} className={s.group}>
            <h3 className={s.groupHead}>
              {comp
                ? <Link to={`/competitions/${comp}`} className={s.groupLink}>{names.get(comp) ?? sportName(comp)}</Link>
                : <span>{sportName(list[0].sportId)}: other fixtures</span>}
              <span className="num text-faint">{list.length}</span>
            </h3>
            <ul className="list-rows">
              {list.map(m => <li key={m.id}><MatchRow match={m} /></li>)}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
