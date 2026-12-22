import { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import type { Competition } from '../data/loader';
import { useMany, useNames, uniq, titleCase, type FullCompetition } from '../components/entity/data';
import { FilterInput, Loading, PageHeader, Segmented, Select } from '../components/entity/ui';
import { CompetitionTable } from '../components/entity/tables';
import s from '../components/entity/entity.module.css';

export default function CompetitionsPage() {
  usePageMeta('Competitions', 'Tournaments and leagues across sports on Sportiya.');
  const { data: index } = useFetch<Competition[]>('competitions/all.json');
  const data = useMany<FullCompetition>((index ?? []).map(c => `competitions/${c.id}.json`));
  const { sport } = useNames();
  const [q, setQ] = useState('');
  const [level, setLevel] = useState('');
  const [sp, setSp] = useState('');

  const all = data ?? [];
  const needle = q.trim().toLowerCase();
  const rows = all.filter(c =>
    `${c.name} ${c.shortName ?? ''}`.toLowerCase().includes(needle) &&
    (!level || c.level === level) && (!sp || (c.sportId ?? 'multi') === sp));

  return (
    <div className={`container ${s.page}`}>
      <PageHeader title="Competitions" sub="Tournaments, leagues and multi-sport games" crumbs={[{ label: 'Competitions' }]}>
        <Segmented label="Level" value={level} onChange={setLevel}
          options={[{ value: '', label: 'All' }, ...uniq(all.map(c => c.level ?? '').filter(Boolean)).map(v => ({ value: v, label: titleCase(v) }))]} />
      </PageHeader>
      <div className={s.toolbar}>
        <FilterInput label="Filter by name" value={q} onChange={setQ} />
        <Select label="Sport" value={sp} onChange={setSp}
          options={[{ value: '', label: 'All sports' }, ...uniq(all.map(c => c.sportId ?? 'multi')).map(v => ({ value: v, label: v === 'multi' ? 'Multi-sport' : sport(v) }))]} />
        <span className={s.count} aria-live="polite">{rows.length} of {all.length}</span>
      </div>
      {!index || data === null ? <Loading /> : <CompetitionTable rows={rows} framed empty="No competitions match these filters" />}
    </div>
  );
}
