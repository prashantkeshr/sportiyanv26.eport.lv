import { useMemo, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { MediaItem } from '../../data/media';
import Photo from '../ui/Photo';
import EmptyState from '../ui/EmptyState';
import type { Source } from './data';
import s from './entity.module.css';

export interface Crumb { label: string; to?: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link to="/">Home</Link></li>
        {items.map((c, i) => (
          <li key={i}>{c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({ title, sub, crumbs, children }: { title: string; sub?: ReactNode; crumbs: Crumb[]; children?: ReactNode }) {
  return (
    <>
      <Breadcrumbs items={crumbs} />
      <header className={`page-head ${s.head}`}>
        <div>
          <h1 className="page-title">{title}</h1>
          {sub && <p className="page-sub">{sub}</p>}
        </div>
        {children}
      </header>
    </>
  );
}

export function FilterInput({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <label className={s.field}>
      <span className="sr-only">{label}</span>
      <input type="search" className={`input ${s.input}`} value={value} placeholder={label} onChange={e => onChange(e.target.value)} />
    </label>
  );
}

export function Select({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[];
}) {
  return (
    <label className={s.field}>
      <span className="sr-only">{label}</span>
      <select className={`select ${s.select}`} value={value} onChange={e => onChange(e.target.value)}>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}

export function Segmented({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[];
}) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map(o => (
        <button key={o.value} type="button" aria-pressed={value === o.value}
          className="chip" onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Tab state lives in ?tab= so sections can be linked and survive Back. */
export function Tabs({ label, tabs }: { label: string; tabs: { id: string; label: string; content: () => ReactNode }[] }) {
  const [params, setParams] = useSearchParams();
  const active = tabs.find(t => t.id === params.get('tab')) ?? tabs[0];

  const select = (id: string) => {
    const next = new URLSearchParams(params);
    next.set('tab', id);
    setParams(next, { replace: true });
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = tabs.indexOf(active);
    const to = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1
      : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
    if (to === null) return;
    e.preventDefault();
    const id = tabs[(to + tabs.length) % tabs.length].id;
    select(id);
    e.currentTarget.querySelector<HTMLButtonElement>(`#tab-${id}`)?.focus();
  };

  return (
    <>
      <div className={`tabs ${s.tabs}`} role="tablist" aria-label={label} onKeyDown={onKey}>
        {tabs.map(t => (
          <button key={t.id} type="button" role="tab" id={`tab-${t.id}`} aria-selected={t === active}
            aria-controls="tabpanel" tabIndex={t === active ? 0 : -1}
            className="tab" onClick={() => select(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="tabpanel" aria-labelledby={`tab-${active.id}`}>{active.content()}</div>
    </>
  );
}

export function Panel({ title, note, pad, children }: { title: string; note?: ReactNode; pad?: boolean; children: ReactNode }) {
  return (
    <section className={`panel ${s.panel}`}>
      <div className={`panel-head ${s.panelHead}`}>
        <h2 className={s.panelTitle}>{title}</h2>
        {note && <span className={s.panelNote}>{note}</span>}
      </div>
      {pad ? <div className="panel-body">{children}</div> : children}
    </section>
  );
}

export const Empty = ({ title, description }: { title: string; description?: string }) =>
  <EmptyState title={title} description={description ?? ''} />;

export const Loading = () => <p className={s.loading} role="status">Loading…</p>;

export function Missing({ what, to }: { what: string; to: string }) {
  return (
    <div className="container">
      <EmptyState title={`${what} not found`} description="It is not part of this reference dataset." ctaLabel="Back to directory" ctaHref={to} />
    </div>
  );
}

export interface Column<T> {
  key: string; header: string; cell: (row: T) => ReactNode;
  sort?: (row: T) => string | number; numeric?: boolean; hideSm?: boolean;
}

export function DataTable<T>({ caption, columns, rows, rowKey, framed, empty = 'Nothing to show' }: {
  caption: string; columns: Column<T>[]; rows: T[]; rowKey: (row: T) => string; framed?: boolean; empty?: string;
}) {
  const [order, setOrder] = useState<{ key: string; dir: 1 | -1 }>();
  const sorted = useMemo(() => {
    const get = columns.find(c => c.key === order?.key)?.sort;
    if (!order || !get) return rows;
    return [...rows].sort((a, b) => {
      const x = get(a), y = get(b);
      return order.dir * (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y)));
    });
  }, [rows, columns, order]);

  if (rows.length === 0) return <Empty title={empty} />;
  const cls = (c: Column<T>) => [c.numeric ? 'num' : c.key === 'rank' ? 'rank' : '', c.hideSm ? s.hideSm : ''].join(' ').trim() || undefined;

  return (
    <div className={`table-wrap ${framed ? 'panel' : ''}`}>
      <table className={`data-table ${s.table}`}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map(c => (
              <th key={c.key} scope="col" className={cls(c)}
                aria-sort={order?.key === c.key ? (order.dir === 1 ? 'ascending' : 'descending') : undefined}>
                {c.sort ? (
                  <button type="button" className={s.sortBtn}
                    onClick={() => setOrder(o => ({ key: c.key, dir: o?.key === c.key && o.dir === 1 ? -1 : 1 }))}>
                    {c.header}
                    {order?.key === c.key && (order.dir === 1 ? <ChevronUp size={12} aria-hidden /> : <ChevronDown size={12} aria-hidden />)}
                  </button>
                ) : c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map(row => (
            <tr key={rowKey(row)}>
              {columns.map((c, i) => i === 0 && c.key !== 'rank' && c.key !== 'year'
                ? <th key={c.key} scope="row" className={cls(c)}>{c.cell(row)}</th>
                : <td key={c.key} className={cls(c)}>{c.cell(row)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Name cell: optional thumbnail or code, link, and a secondary line shown on narrow screens. */
export function NameCell({ to, name, meta, photo, withPhoto, code }: {
  to?: string; name: string; meta?: string; photo?: MediaItem; withPhoto?: boolean; code?: string;
}) {
  return (
    <span className={s.entity}>
      {withPhoto && <span className={s.avatar} aria-hidden><Photo item={photo} alt={name} small /></span>}
      {code && <span className={s.code} aria-hidden>{code}</span>}
      <span>
        {to ? <Link to={to} className={s.link}>{name}</Link> : <span>{name}</span>}
        {meta && <span className={s.mobileMeta}>{meta}</span>}
      </span>
    </span>
  );
}

export function StatusTag({ status }: { status: string }) {
  return <span className={`${s.tag} ${status === 'active' ? s.tagActive : ''}`}>{status.charAt(0).toUpperCase() + status.slice(1)}</span>;
}

export function Facts({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className={s.facts}>
      {items.filter(([, v]) => v !== null && v !== undefined && v !== '' && v !== false).map(([k, v]) => (
        <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
      ))}
    </dl>
  );
}

export function PhotoCredit({ item }: { item?: MediaItem }) {
  if (!item) return null;
  return (
    <p className={s.credit}>
      Photo: <a href={item.pageUrl} target="_blank" rel="noreferrer">{item.author}</a>,{' '}
      {item.licenseUrl ? <a href={item.licenseUrl} target="_blank" rel="noreferrer">{item.license}</a> : item.license}
    </p>
  );
}

export function Timeline({ items }: { items: { year: number | string; text: string }[] }) {
  return (
    <ol className={s.timeline}>
      {items.map((t, i) => (
        <li key={i}><span className={s.year}>{t.year}</span><span className={s.event}>{t.text}</span></li>
      ))}
    </ol>
  );
}

export function Sources({ sources }: { sources?: Source[] }) {
  if (!sources?.length) return null;
  return (
    <Panel title="Sources" note="Static reference data">
      <ul className={s.list}>
        {sources.map((x, i) => (
          <li key={i}>{x.url ? <a className={s.textLink} href={x.url} target="_blank" rel="noreferrer">{x.label}</a> : <span className={s.muted}>{x.label}</span>}</li>
        ))}
      </ul>
    </Panel>
  );
}
