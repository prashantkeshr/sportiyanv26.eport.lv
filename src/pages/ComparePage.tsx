import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from './ComparePage.module.css';

type Mode = 'athletes' | 'teams';

interface AthleteSum {
  id: string; name: string; sportId: string; countryId: string;
  role: string; status: string; bio?: string;
  achievementCount: number; statCount: number;
}
interface TeamSum {
  id: string; name: string; shortName: string; sportId: string;
  countryId: string; kind: string; city?: string; founded?: number; bio?: string;
}

interface StatEntry { id: string; label: string; value: string | number; scope?: string; asOf?: string; unit?: string; }
interface TimelineEntry { year: number; text?: string; event?: string; }
interface Honour { title: string; years: number[]; count: number; }

interface FullAthlete extends AthleteSum {
  achievements?: string[];
  statistics?: StatEntry[];
  timeline?: TimelineEntry[];
  awards?: string[];
  birthDate?: string;
  birthPlace?: string;
}
interface FullTeam extends TeamSum {
  description?: string;
  honours?: Honour[];
}

function Row({ label, a, b }: { label: string; a: React.ReactNode; b: React.ReactNode }) {
  return (
    <tr className={styles.row}>
      <td className={styles.cellA}>{a}</td>
      <td className={styles.label}>{label}</td>
      <td className={styles.cellB}>{b}</td>
    </tr>
  );
}

function statusBadge(status: string) {
  const cls = status === 'active' ? 'badge--live' : status === 'legend' ? 'badge--reference' : 'badge--completed';
  return <span className={`badge ${cls}`}>{status}</span>;
}

function AthleteCompare({ idA, idB }: { idA: string; idB: string }) {
  const { data: a, loading: la } = useFetch<FullAthlete>(`athletes/${idA}.json`);
  const { data: b, loading: lb } = useFetch<FullAthlete>(`athletes/${idB}.json`);

  if (la || lb) return <p className={styles.hint}>Loading comparison…</p>;
  if (!a || !b) return <p className={styles.hint}>Could not load athlete data.</p>;

  return (
    <div className={styles.compareWrap}>
      <div className={styles.compareHeader}>
        <div className={styles.nameA}>
          <Link to={`/athletes/${a.id}`} className={styles.nameLink}>{a.name}</Link>
          <span className={styles.nameSub}>{a.sportId} · {a.countryId}</span>
        </div>
        <div className={styles.vsLabel}>VS</div>
        <div className={styles.nameB}>
          <Link to={`/athletes/${b.id}`} className={styles.nameLink}>{b.name}</Link>
          <span className={styles.nameSub}>{b.sportId} · {b.countryId}</span>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className={styles.table}>
          <tbody>
            <Row label="Role"      a={a.role}       b={b.role} />
            <Row label="Country"   a={a.countryId}  b={b.countryId} />
            <Row label="Status"    a={statusBadge(a.status)} b={statusBadge(b.status)} />
            {(a.birthDate || b.birthDate) && (
              <Row label="Born"  a={a.birthDate ?? '—'} b={b.birthDate ?? '—'} />
            )}
            {(a.birthPlace || b.birthPlace) && (
              <Row label="From"  a={a.birthPlace ?? '—'} b={b.birthPlace ?? '—'} />
            )}
            <Row
              label="Achievements"
              a={<strong className={styles.stat}>{a.achievementCount}</strong>}
              b={<strong className={styles.stat}>{b.achievementCount}</strong>}
            />
            <Row
              label="Career stats"
              a={<strong className={styles.stat}>{a.statCount}</strong>}
              b={<strong className={styles.stat}>{b.statCount}</strong>}
            />
            <Row
              label="Timeline events"
              a={<strong className={styles.stat}>{a.timeline?.length ?? 0}</strong>}
              b={<strong className={styles.stat}>{b.timeline?.length ?? 0}</strong>}
            />
          </tbody>
        </table>
      </div>

      {((a.achievements?.length ?? 0) > 0 || (b.achievements?.length ?? 0) > 0) && (
        <div className={styles.listsGrid}>
          <div className={styles.listCol}>
            <h3 className={styles.listHead}>{a.name}</h3>
            {a.achievements?.map((ach, i) => <div key={i} className={styles.listItem}>{ach}</div>)}
          </div>
          <div className={styles.listDivider}>Achievements</div>
          <div className={styles.listCol}>
            <h3 className={styles.listHead}>{b.name}</h3>
            {b.achievements?.map((ach, i) => <div key={i} className={styles.listItem}>{ach}</div>)}
          </div>
        </div>
      )}
    </div>
  );
}

function TeamCompare({ idA, idB }: { idA: string; idB: string }) {
  const { data: a, loading: la } = useFetch<FullTeam>(`teams/${idA}.json`);
  const { data: b, loading: lb } = useFetch<FullTeam>(`teams/${idB}.json`);

  if (la || lb) return <p className={styles.hint}>Loading comparison…</p>;
  if (!a || !b) return <p className={styles.hint}>Could not load team data.</p>;

  const honA = a.honours?.reduce((n, h) => n + h.count, 0) ?? 0;
  const honB = b.honours?.reduce((n, h) => n + h.count, 0) ?? 0;

  return (
    <div className={styles.compareWrap}>
      <div className={styles.compareHeader}>
        <div className={styles.nameA}>
          <Link to={`/teams/${a.id}`} className={styles.nameLink}>{a.name}</Link>
          <span className={styles.nameSub}>{a.sportId} · {a.countryId}</span>
        </div>
        <div className={styles.vsLabel}>VS</div>
        <div className={styles.nameB}>
          <Link to={`/teams/${b.id}`} className={styles.nameLink}>{b.name}</Link>
          <span className={styles.nameSub}>{b.sportId} · {b.countryId}</span>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className={styles.table}>
          <tbody>
            <Row label="Kind"    a={a.kind}            b={b.kind} />
            <Row label="Country" a={a.countryId}       b={b.countryId} />
            <Row label="City"    a={a.city ?? '—'}     b={b.city ?? '—'} />
            <Row label="Founded" a={a.founded ?? '—'}  b={b.founded ?? '—'} />
            <Row
              label="Total honours"
              a={<strong className={styles.stat}>{honA}</strong>}
              b={<strong className={styles.stat}>{honB}</strong>}
            />
          </tbody>
        </table>
      </div>

      {((a.honours?.length ?? 0) > 0 || (b.honours?.length ?? 0) > 0) && (
        <div className={styles.listsGrid}>
          <div className={styles.listCol}>
            <h3 className={styles.listHead}>{a.name}</h3>
            {a.honours?.map((h, i) => (
              <div key={i} className={styles.listItem}>{h.title} <strong>×{h.count}</strong></div>
            ))}
          </div>
          <div className={styles.listDivider}>Titles</div>
          <div className={styles.listCol}>
            <h3 className={styles.listHead}>{b.name}</h3>
            {b.honours?.map((h, i) => (
              <div key={i} className={styles.listItem}>{h.title} <strong>×{h.count}</strong></div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ComparePage() {
  usePageMeta('Compare', 'Compare two athletes or teams side by side on Sportiya.');

  const [mode, setMode] = useState<Mode>('athletes');
  const [idA, setIdA] = useState('');
  const [idB, setIdB] = useState('');

  const { data: athletes } = useFetch<AthleteSum[]>('athletes/all.json');
  const { data: teams }    = useFetch<TeamSum[]>('teams/all.json');

  const list = mode === 'athletes' ? (athletes ?? []) : (teams ?? []);
  const ready = idA !== '' && idB !== '' && idA !== idB;

  const handleMode = (m: Mode) => { setMode(m); setIdA(''); setIdB(''); };

  return (
    <div className="container">
      <div className={styles.head}>
        <h1 className={styles.title}>Compare</h1>
        <p className={styles.sub}>Pick two athletes or teams to see them side by side.</p>
      </div>

      <div className={styles.controls}>
        <div className={styles.modeToggle}>
          <button
            className={`${styles.modeBtn} ${mode === 'athletes' ? styles.modeActive : ''}`}
            onClick={() => handleMode('athletes')}
          >
            Athletes
          </button>
          <button
            className={`${styles.modeBtn} ${mode === 'teams' ? styles.modeActive : ''}`}
            onClick={() => handleMode('teams')}
          >
            Teams
          </button>
        </div>

        <div className={styles.selects}>
          <div className={styles.selectWrap}>
            <label className={styles.selectLabel}>
              First {mode === 'athletes' ? 'athlete' : 'team'}
            </label>
            <select
              className={styles.select}
              value={idA}
              onChange={e => setIdA(e.target.value)}
            >
              <option value="">— select —</option>
              {list
                .filter(x => x.id !== idB)
                .map(x => (
                  <option key={x.id} value={x.id}>
                    {x.name} ({x.sportId})
                  </option>
                ))}
            </select>
          </div>

          <div className={styles.selectWrap}>
            <label className={styles.selectLabel}>
              Second {mode === 'athletes' ? 'athlete' : 'team'}
            </label>
            <select
              className={styles.select}
              value={idB}
              onChange={e => setIdB(e.target.value)}
            >
              <option value="">— select —</option>
              {list
                .filter(x => x.id !== idA)
                .map(x => (
                  <option key={x.id} value={x.id}>
                    {x.name} ({x.sportId})
                  </option>
                ))}
            </select>
          </div>
        </div>
      </div>

      {!ready && (
        <p className={styles.hint}>
          Select two {mode} above to compare them.
        </p>
      )}

      {ready && mode === 'athletes' && <AthleteCompare key={`${idA}-${idB}`} idA={idA} idB={idB} />}
      {ready && mode === 'teams'    && <TeamCompare    key={`${idA}-${idB}`} idA={idA} idB={idB} />}
    </div>
  );
}
