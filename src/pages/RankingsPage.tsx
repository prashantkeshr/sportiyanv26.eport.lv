import { useSearchParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import type { Ranking } from '../data/loader';
import { fmtDate, uniq, useNames } from '../components/entity/data';
import { Empty, Loading, PageHeader, Panel, Tabs } from '../components/entity/ui';
import { RankingTable } from '../components/entity/tables';
import s from '../components/entity/entity.module.css';

export default function RankingsPage() {
  usePageMeta('Rankings', 'Dated reference rankings by sport on Sportiya.');
  const { data, loading } = useFetch<Ranking[]>('rankings/all.json');
  const { sport } = useNames();
  const [params] = useSearchParams();
  const sports = uniq((data ?? []).map(r => r.sportId));

  return (
    <div className={`container ${s.page}`}>
      <PageHeader title="Rankings" sub="Dated reference snapshots, not live standings" crumbs={[{ label: 'Rankings' }]} />
      {loading && <Loading />}
      {!loading && sports.length === 0 && <Empty title="No rankings available" />}
      {sports.length > 0 && (
        <Tabs key={params.get('sport') ?? ''} label="Sport" tabs={sports.map(id => ({
          id, label: sport(id), content: () => (
            <div className={s.cols}>
              {data!.filter(r => r.sportId === id).map(r => (
                <Panel key={r.id} title={r.rankingType} note={`${r.governingBody} · as of ${fmtDate(r.asOf)}`}>
                  <RankingTable ranking={r} />
                </Panel>
              ))}
            </div>
          ),
        }))} />
      )}
    </div>
  );
}
