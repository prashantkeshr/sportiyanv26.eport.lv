import { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import type { Record as SportRecord } from '../data/loader';
import { uniq, useNames } from '../components/entity/data';
import { FilterInput, Loading, PageHeader, Select } from '../components/entity/ui';
import { RecordTable } from '../components/entity/tables';
import s from '../components/entity/entity.module.css';

export default function RecordsPage() {
  usePageMeta('Records', 'Sporting records reference on Sportiya.');
  const { data, loading } = useFetch<SportRecord[]>('records/all.json');
  const { sport } = useNames();
  const [q, setQ] = useState('');
  const [sp, setSp] = useState('');

  const all = data ?? [];
  const needle = q.trim().toLowerCase();
  const rows = all.filter(r =>
    `${r.title} ${r.holder.name} ${r.category}`.toLowerCase().includes(needle) && (!sp || r.sportId === sp));

  return (
    <div className={`container ${s.page}`}>
      <PageHeader title="Records" sub="Marks and milestones as recorded in this reference dataset" crumbs={[{ label: 'Records' }]} />
      <div className={s.toolbar}>
        <FilterInput label="Filter by record or holder" value={q} onChange={setQ} />
        <Select label="Sport" value={sp} onChange={setSp}
          options={[{ value: '', label: 'All sports' }, ...uniq(all.map(r => r.sportId)).map(v => ({ value: v, label: sport(v) }))]} />
        <span className={s.count} aria-live="polite">{rows.length} of {all.length}</span>
      </div>
      {loading ? <Loading /> : <RecordTable rows={rows} framed showSport empty="No records match these filters" />}
    </div>
  );
}
