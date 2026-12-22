import { Fragment, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeftRight } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import { useMedia } from '../data/media';
import Photo from '../components/ui/Photo';
import { fmtDate, fmtNum, titleCase, uniq, useNames, type AthleteSummary, type FullAthlete, type FullTeam, type Stat } from '../components/entity/data';
import { Empty, Loading, PageHeader, Panel, Segmented, StatusTag } from '../components/entity/ui';
import s from '../components/entity/entity.module.css';
import styles from './ComparePage.module.css';

type Mode = 'athletes' | 'teams';
interface Line { label: string; a: ReactNode; b: ReactNode }

function Sheet({ title, names, lines }: { title: string; names: [ReactNode, ReactNode]; lines: Line[] }) {
  const rows = lines.filter(l => l.a || l.b);
  if (!rows.length) return null;
  return (
    <Panel title={title}>
      <table className={`data-table ${s.table} ${styles.sheet}`}>
        <caption className="sr-only">{title}</caption>
        <thead><tr><th scope="col">{names[0]}</th><th scope="col"><span className="sr-only">Measure</span></th><th scope="col">{names[1]}</th></tr></thead>
        <tbody>
          {rows.map(l => (
            <tr key={l.label}><td>{l.a || '—'}</td><th scope="row">{l.label}</th><td>{l.b || '—'}</td></tr>
          ))}
        </tbody>
      </table>
    </Panel>
  );
}

function AthleteCompare({ idA, idB }: { idA: string; idB: string }) {
  const { data: a, loading: la } = useFetch<FullAthlete>(`athletes/${idA}.json`);
  const { data: b, loading: lb } = useFetch<FullAthlete>(`athletes/${idB}.json`);
  const media = useMedia('athletes');
  const { sport, country } = useNames();

  if (la || lb) return <Loading />;
  if (!a || !b) return <Empty title="Could not load athlete data" />;

  const names: [ReactNode, ReactNode] = [a.name, b.name];
  const statIds = Array.from(new Set([...(a.statistics ?? []), ...(b.statistics ?? [])].map(x => x.id)));
  const stat = (x?: Stat) => x && (
    <><strong>{fmtNum(x.value)}{x.unit ? ` ${x.unit}` : ''}</strong>{x.asOf && <span className={styles.asOf}>{x.asOf}</span>}</>
  );
  const list = (x?: string[]) => !!x?.length && <ul className={styles.items}>{x.map(v => <li key={v}>{v}</li>)}</ul>;

  return (
    <>
      <div className={styles.heads}>
        {[a, b].map(p => (
          <Fragment key={p.id}>
            <div className={styles.head}>
              <div className={styles.photo}><Photo item={media[p.id]} alt={p.name} /></div>
              <Link to={`/athletes/${p.id}`} className={s.link}>{p.name}</Link>
              <span className={s.faint}>{sport(p.sportId)} · {country(p.countryId)}</span>
              {media[p.id] && (
                <a className={s.faint} href={media[p.id].pageUrl} target="_blank" rel="noreferrer">
                  Photo: {media[p.id].author}, {media[p.id].license}
                </a>
              )}
            </div>
          </Fragment>
        ))}
      </div>
      <Sheet title="Profile" names={names} lines={[
        { label: 'Sport', a: sport(a.sportId), b: sport(b.sportId) },
        { label: 'Nationality', a: country(a.countryId), b: country(b.countryId) },
        { label: 'Role', a: a.role, b: b.role },
        { label: 'Status', a: <StatusTag status={a.status} />, b: <StatusTag status={b.status} /> },
        { label: 'Born', a: a.birthDate && fmtDate(a.birthDate), b: b.birthDate && fmtDate(b.birthDate) },
        { label: 'Birthplace', a: a.birthPlace, b: b.birthPlace },
      ]} />
      <Sheet title="Statistics" names={names} lines={statIds.map(id => {
        const x = a.statistics?.find(v => v.id === id), y = b.statistics?.find(v => v.id === id);
        const def = (x ?? y)!;
        return { label: def.scope ? `${def.label} (${def.scope})` : def.label, a: stat(x), b: stat(y) };
      })} />
      <Sheet title="Achievements" names={names} lines={[{ label: 'Honours', a: list(a.achievements), b: list(b.achievements) }]} />
    </>
  );
}

function TeamCompare({ idA, idB }: { idA: string; idB: string }) {
  const { data: a, loading: la } = useFetch<FullTeam>(`teams/${idA}.json`);
  const { data: b, loading: lb } = useFetch<FullTeam>(`teams/${idB}.json`);
  const { sport, country } = useNames();

  if (la || lb) return <Loading />;
  if (!a || !b) return <Empty title="Could not load team data" />;

  const names: [ReactNode, ReactNode] = [
    <Link to={`/teams/${a.id}`} className={s.link}>{a.name}</Link>,
    <Link to={`/teams/${b.id}`} className={s.link}>{b.name}</Link>,
  ];
  const titles = uniq([...(a.honours ?? []), ...(b.honours ?? [])].map(h => h.title));
  const honour = (t: FullTeam, title: string) => {
    const h = t.honours?.find(x => x.title === title);
    return h && <><strong>{h.count}</strong><span className={styles.asOf}>{h.years.join(', ')}</span></>;
  };

  return (
    <>
      <Sheet title="Profile" names={names} lines={[
        { label: 'Sport', a: sport(a.sportId), b: sport(b.sportId) },
        { label: 'Country', a: country(a.countryId), b: country(b.countryId) },
        { label: 'Type', a: titleCase(a.kind), b: titleCase(b.kind) },
        { label: 'City', a: a.city, b: b.city },
        { label: 'Founded', a: a.founded, b: b.founded },
        { label: 'Coach', a: a.coach, b: b.coach },
        { label: 'Captain', a: a.captain, b: b.captain },
      ]} />
      <Sheet title="Honours" names={names} lines={titles.map(t => ({ label: t, a: honour(a, t), b: honour(b, t) }))} />
    </>
  );
}

export default function ComparePage() {
  usePageMeta('Compare', 'Compare two athletes or teams side by side on Sportiya.');
  const [params, setParams] = useSearchParams();
  const mode: Mode = params.get('type') === 'teams' ? 'teams' : 'athletes';
  const idA = params.get('a') ?? '';
  const idB = params.get('b') ?? '';
  const { data: athletes } = useFetch<AthleteSummary[]>('athletes/all.json');
  const { data: teams } = useFetch<FullTeam[]>('teams/all.json');
  const { sport } = useNames();

  const list: { id: string; name: string; sportId: string }[] = (mode === 'athletes' ? athletes : teams) ?? [];
  const ready = idA !== '' && idB !== '' && idA !== idB;
  const noun = mode === 'athletes' ? 'athlete' : 'team';
  const set = (a: string, b: string, type: Mode = mode) => setParams({ type, ...(a && { a }), ...(b && { b }) }, { replace: true });

  const picker = (label: string, value: string, other: string, onChange: (v: string) => void) => (
    <label className={s.field}>
      <span className={s.faint}>{label}</span>
      <select className={`select ${s.select}`} value={value} onChange={e => onChange(e.target.value)}>
        <option value="">Select {noun}</option>
        {uniq(list.map(x => x.sportId)).map(sp => (
          <optgroup key={sp} label={sport(sp)}>
            {list.filter(x => x.sportId === sp && x.id !== other).map(x => <option key={x.id} value={x.id}>{x.name}</option>)}
          </optgroup>
        ))}
      </select>
    </label>
  );

  return (
    <div className={`container ${s.page}`}>
      <PageHeader title="Compare" sub="Two athletes or two teams, side by side" crumbs={[{ label: 'Compare' }]}>
        <Segmented label="Compare type" value={mode} onChange={v => set('', '', v as Mode)}
          options={[{ value: 'athletes', label: 'Athletes' }, { value: 'teams', label: 'Teams' }]} />
      </PageHeader>
      <div className={styles.pickers}>
        {picker(`First ${noun}`, idA, idB, v => set(v, idB))}
        <button type="button" className="btn btn--sm" onClick={() => set(idB, idA)} disabled={!idA && !idB} aria-label="Swap sides">
          <ArrowLeftRight size={14} aria-hidden />
        </button>
        {picker(`Second ${noun}`, idB, idA, v => set(idA, v))}
      </div>
      {!ready && <Empty title={`Select two ${mode} to compare`} />}
      {ready && mode === 'athletes' && <AthleteCompare key={`${idA}-${idB}`} idA={idA} idB={idB} />}
      {ready && mode === 'teams' && <TeamCompare key={`${idA}-${idB}`} idA={idA} idB={idB} />}
    </div>
  );
}
