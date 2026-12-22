import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import SportIcon from '../components/ui/SportIcon';
import type { Sport, Competition } from '../data/loader';
import { uniq, titleCase, type AthleteSummary, type FullTeam } from '../components/entity/data';
import { DataTable, FilterInput, Loading, PageHeader, Segmented, Select } from '../components/entity/ui';
import s from '../components/entity/entity.module.css';

export default function SportsPage() {
  usePageMeta('Sports', 'Directory of sports covered by Sportiya.');
  const { data, loading } = useFetch<Sport[]>('sports/all.json');
  const { data: athletes } = useFetch<AthleteSummary[]>('athletes/all.json');
  const { data: teams } = useFetch<FullTeam[]>('teams/all.json');
  const { data: comps } = useFetch<Competition[]>('competitions/all.json');
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const [games, setGames] = useState('');

  const all = data ?? [];
  const needle = q.trim().toLowerCase();
  const olympic = (x: Sport) => (x as unknown as { olympic: string | boolean | null }).olympic;
  const rows = all.filter(x =>
    [x.name, ...(x.aliases ?? [])].some(n => n.toLowerCase().includes(needle)) &&
    (!cat || x.category === cat) &&
    (!games || (games === 'olympic' ? Boolean(olympic(x)) : !olympic(x))));
  const count = (list: { sportId: string }[] | null, id: string) => list?.filter(x => x.sportId === id).length ?? 0;

  return (
    <div className={`container ${s.page}`}>
      <PageHeader title="Sports" sub="Competitions, teams, athletes and records by sport" crumbs={[{ label: 'Sports' }]} />
      <div className={s.toolbar}>
        <FilterInput label="Filter by name" value={q} onChange={setQ} />
        <Segmented label="Category" value={cat} onChange={setCat}
          options={[{ value: '', label: 'All' }, ...uniq(all.map(x => x.category)).map(v => ({ value: v, label: titleCase(v) }))]} />
        <Select label="Olympic programme" value={games} onChange={setGames}
          options={[{ value: '', label: 'All sports' }, { value: 'olympic', label: 'Olympic' }, { value: 'other', label: 'Non-Olympic' }]} />
        <span className={s.count} aria-live="polite">{rows.length} of {all.length}</span>
      </div>
      {loading ? <Loading /> : (
        <DataTable caption="Sports" framed rows={rows} rowKey={x => x.id} empty="No sports match these filters" columns={[
          { key: 'name', header: 'Sport', sort: x => x.name, cell: x => (
            <span className={s.entity}>
              <SportIcon id={x.id} size={20} />
              <span><Link to={`/sports/${x.id}`} className={s.link}>{x.name}</Link><span className={s.mobileMeta}>{titleCase(x.category)}</span></span>
            </span>) },
          { key: 'cat', header: 'Category', hideSm: true, sort: x => x.category, cell: x => titleCase(x.category) },
          { key: 'olympic', header: 'Olympic', hideSm: true, cell: x => { const o = olympic(x); return o ? (typeof o === 'string' ? titleCase(o) : 'Yes') : '—'; } },
          { key: 'athletes', header: 'Athletes', numeric: true, sort: x => count(athletes, x.id), cell: x => count(athletes, x.id) },
          { key: 'teams', header: 'Teams', numeric: true, sort: x => count(teams, x.id), cell: x => count(teams, x.id) },
          { key: 'comps', header: 'Competitions', numeric: true, hideSm: true,
            sort: x => count(comps as { sportId: string }[] | null, x.id), cell: x => count(comps as { sportId: string }[] | null, x.id) },
        ]} />
      )}
    </div>
  );
}
