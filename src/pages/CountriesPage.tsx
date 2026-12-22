import { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import type { Country } from '../data/loader';
import { useNames, uniq, type AthleteSummary, type FullTeam } from '../components/entity/data';
import { DataTable, FilterInput, Loading, NameCell, PageHeader, Select } from '../components/entity/ui';
import s from '../components/entity/entity.module.css';

export default function CountriesPage() {
  usePageMeta('Countries', 'National sporting profiles on Sportiya.');
  const { data, loading } = useFetch<Country[]>('countries/all.json');
  const { data: athletes } = useFetch<AthleteSummary[]>('athletes/all.json');
  const { data: teams } = useFetch<FullTeam[]>('teams/all.json');
  const { sport } = useNames();
  const [q, setQ] = useState('');
  const [region, setRegion] = useState('');

  const all = data ?? [];
  const needle = q.trim().toLowerCase();
  const rows = all
    .filter(c => `${c.name} ${c.code}`.toLowerCase().includes(needle) && (!region || c.region === region))
    .sort((a, b) => a.name.localeCompare(b.name));
  const athleteCount = (id: string) => athletes?.filter(a => a.countryId === id).length ?? 0;
  const teamCount = (id: string) => teams?.filter(t => t.countryId === id).length ?? 0;

  return (
    <div className={`container ${s.page}`}>
      <PageHeader title="Countries" sub="National teams, athletes and governing bodies" crumbs={[{ label: 'Countries' }]} />
      <div className={s.toolbar}>
        <FilterInput label="Filter by name or code" value={q} onChange={setQ} />
        <Select label="Region" value={region} onChange={setRegion}
          options={[{ value: '', label: 'All regions' }, ...uniq(all.map(c => c.region)).map(v => ({ value: v, label: v }))]} />
        <span className={s.count} aria-live="polite">{rows.length} of {all.length}</span>
      </div>
      {loading ? <Loading /> : (
        <DataTable caption="Countries" framed rows={rows} rowKey={c => c.id} empty="No countries match these filters" columns={[
          { key: 'name', header: 'Country', sort: c => c.name, cell: c => <NameCell to={`/countries/${c.id}`} name={c.name} code={c.code} meta={c.region} /> },
          { key: 'region', header: 'Region', hideSm: true, sort: c => c.region, cell: c => c.region },
          { key: 'sports', header: 'Major sports', hideSm: true, cell: c => <span className={s.muted}>{c.majorSportIds.slice(0, 4).map(sport).join(', ')}</span> },
          { key: 'athletes', header: 'Athletes', numeric: true, sort: c => athleteCount(c.id), cell: c => athleteCount(c.id) },
          { key: 'teams', header: 'Teams', numeric: true, sort: c => teamCount(c.id), cell: c => teamCount(c.id) },
        ]} />
      )}
    </div>
  );
}
