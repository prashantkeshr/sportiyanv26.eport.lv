import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader, Panel } from '../components/entity/ui';
import s from '../components/entity/entity.module.css';

const LINKS: [string, string][] = [
  ['Home', '/'], ['Sports', '/sports'], ['Athletes', '/athletes'], ['Teams', '/teams'],
  ['Competitions', '/competitions'], ['Calendar', '/calendar'], ['Search', '/search'],
];

export default function NotFoundPage() {
  usePageMeta('Page not found');
  return (
    <div className={`container ${s.page}`}>
      <PageHeader title="Page not found" sub="Error 404. The address does not match any page." crumbs={[{ label: 'Not found' }]} />
      <Panel title="Continue to">
        <ul className={s.list}>{LINKS.map(([label, to]) => <li key={to}><Link to={to} className={s.link}>{label}</Link></li>)}</ul>
      </Panel>
    </div>
  );
}
