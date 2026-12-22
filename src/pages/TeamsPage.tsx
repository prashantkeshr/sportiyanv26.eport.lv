import { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import { useNames, uniq, titleCase, type FullTeam } from '../components/entity/data';
import { FilterInput, Loading, PageHeader, Segmented, Select } from '../components/entity/ui';
import { TeamTable } from '../components/entity/tables';
import s from '../components/entity/entity.module.css';

export default function TeamsPage() {
  usePageMeta('Teams', 'National, club and franchise team profiles on Sportiya.');
  const { data, loading } = useFetch<FullTeam[]>('teams/all.json');
  const { sport, country } = useNames();
  const [q, setQ] = useState('');
  const [kind, setKind] = useState('');
  const [sp, setSp] = useState('');
  const [co, setCo] = useState('');

  const all = data ?? [];
  const needle = q.trim().toLowerCase();
  const rows = all.filter(t =>
    `${t.name} ${t.shortName}`.toLowerCase().includes(needle) &&
    (!kind || t.kind === kind) && (!sp || t.sportId === sp) && (!co || t.countryId === co));

  return (
    <div className={`container ${s.page}`}>
      <PageHeader title="Teams" sub="National, club and franchise sides" crumbs={[{ label: 'Teams' }]}>
        <Segmented label="Team type" value={kind} onChange={setKind}
          options={[{ value: '', label: 'All' }, ...uniq(all.map(t => t.kind)).map(v => ({ value: v, label: titleCase(v) }))]} />
      </PageHeader>
      <div className={s.toolbar}>
        <FilterInput label="Filter by name" value={q} onChange={setQ} />
        <Select label="Sport" value={sp} onChange={setSp}
          options={[{ value: '', label: 'All sports' }, ...uniq(all.map(t => t.sportId)).map(v => ({ value: v, label: sport(v) }))]} />
        <Select label="Country" value={co} onChange={setCo}
          options={[{ value: '', label: 'All countries' }, ...uniq(all.map(t => t.countryId)).map(v => ({ value: v, label: country(v) }))]} />
        <span className={s.count} aria-live="polite">{rows.length} of {all.length}</span>
      </div>
      {loading ? <Loading /> : <TeamTable rows={rows} framed empty="No teams match these filters" />}
    </div>
  );
}
