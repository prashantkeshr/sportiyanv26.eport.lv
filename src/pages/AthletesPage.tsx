import { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import { useMedia } from '../data/media';
import { useNames, uniq, titleCase, type AthleteSummary } from '../components/entity/data';
import { FilterInput, Loading, PageHeader, Select } from '../components/entity/ui';
import { AthleteTable } from '../components/entity/tables';
import s from '../components/entity/entity.module.css';

export default function AthletesPage() {
  usePageMeta('Athletes', 'Athlete profiles across sports on Sportiya.');
  const { data, loading } = useFetch<AthleteSummary[]>('athletes/all.json');
  const media = useMedia('athletes');
  const { sport, country } = useNames();
  const [q, setQ] = useState('');
  const [sp, setSp] = useState('');
  const [co, setCo] = useState('');
  const [status, setStatus] = useState('');

  const all = data ?? [];
  const rows = all.filter(a =>
    a.name.toLowerCase().includes(q.trim().toLowerCase()) &&
    (!sp || a.sportId === sp) && (!co || a.countryId === co) && (!status || a.status === status));

  return (
    <div className={`container ${s.page}`}>
      <PageHeader title="Athletes" sub="Profiles, career statistics and achievements" crumbs={[{ label: 'Athletes' }]} />
      <div className={s.toolbar}>
        <FilterInput label="Filter by name" value={q} onChange={setQ} />
        <Select label="Sport" value={sp} onChange={setSp}
          options={[{ value: '', label: 'All sports' }, ...uniq(all.map(a => a.sportId)).map(v => ({ value: v, label: sport(v) }))]} />
        <Select label="Nationality" value={co} onChange={setCo}
          options={[{ value: '', label: 'All nationalities' }, ...uniq(all.map(a => a.countryId)).map(v => ({ value: v, label: country(v) }))]} />
        <Select label="Status" value={status} onChange={setStatus}
          options={[{ value: '', label: 'Any status' }, ...uniq(all.map(a => a.status)).map(v => ({ value: v, label: titleCase(v) }))]} />
        <span className={s.count} aria-live="polite">{rows.length} of {all.length}</span>
      </div>
      {loading ? <Loading /> : <AthleteTable rows={rows} media={media} framed empty="No athletes match these filters" />}
    </div>
  );
}
