import { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import { fmtMonth, uniq, useNames, type MatchItem } from '../components/entity/data';
import { Empty, Loading, PageHeader, Panel, Segmented, Select } from '../components/entity/ui';
import { MatchTable, sortMatches } from '../components/entity/tables';
import s from '../components/entity/entity.module.css';

export default function CalendarPage() {
  usePageMeta('Calendar', 'Browse all Sportiya fixtures and results, grouped by month.');
  const { data, loading } = useFetch<MatchItem[]>('matches/all.json');
  const { sport } = useNames();
  const [status, setStatus] = useState('');
  const [sp, setSp] = useState('');
  const [month, setMonth] = useState('');

  const all = data ?? [];
  const base = all.filter(m =>
    (!status || (status === 'completed') === (m.status === 'completed')) && (!sp || m.sportId === sp));
  const months = uniq(base.map(m => m.date.slice(0, 7))).reverse();
  // A filter change can leave the chosen month empty; fall back to all months.
  const chosen = months.includes(month) ? month : '';

  return (
    <div className={`container ${s.page}`}>
      <PageHeader title="Calendar" sub="Fixtures and results in this reference dataset" crumbs={[{ label: 'Calendar' }]}>
        <Segmented label="Status" value={status} onChange={setStatus}
          options={[{ value: '', label: 'All' }, { value: 'upcoming', label: 'Scheduled' }, { value: 'completed', label: 'Results' }]} />
      </PageHeader>
      <div className={s.toolbar}>
        <Select label="Sport" value={sp} onChange={setSp}
          options={[{ value: '', label: 'All sports' }, ...uniq(all.map(m => m.sportId)).map(v => ({ value: v, label: sport(v) }))]} />
        <Select label="Month" value={chosen} onChange={setMonth}
          options={[{ value: '', label: 'All months' }, ...months.map(v => ({ value: v, label: fmtMonth(v) }))]} />
        <span className={s.count} aria-live="polite">{base.filter(m => !chosen || m.date.startsWith(chosen)).length} matches</span>
      </div>
      {loading && <Loading />}
      {!loading && months.length === 0 && <Empty title="No matches for these filters" />}
      {months.filter(k => !chosen || k === chosen).map(k => (
        <Panel key={k} title={fmtMonth(k)}>
          <MatchTable rows={sortMatches(base.filter(m => m.date.startsWith(k)), false)} />
        </Panel>
      ))}
    </div>
  );
}
