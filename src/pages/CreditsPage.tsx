import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import { useMedia, type MediaMap } from '../data/media';

type Named = { id: string; name: string };

function CreditsTable({ title, media, names }: { title: string; media: MediaMap; names: Named[] }) {
  const label = new Map(names.map(n => [n.id, n.name]));
  const rows = Object.entries(media)
    .map(([id, m]) => ({ id, name: label.get(id) ?? id, ...m }))
    .sort((a, b) => a.name.localeCompare(b.name));
  if (!rows.length) return null;
  return (
    <section className="section">
      <div className="section-head"><h2 className="section-title">{title}</h2></div>
      <div className="panel table-wrap">
        <table className="data-table">
          <thead><tr><th>Subject</th><th>Author</th><th>Licence</th><th>Source</th></tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id}>
                <td>{r.name}</td>
                <td>{r.author}</td>
                <td>{r.licenseUrl ? <a href={r.licenseUrl} target="_blank" rel="noreferrer">{r.license}</a> : r.license}</td>
                <td><a href={r.pageUrl} target="_blank" rel="noreferrer">Wikimedia Commons</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function CreditsPage() {
  usePageMeta('Photo credits', 'Authors, licences and sources of the photographs used on Sportiya.');
  const athletes = useFetch<Named[]>('athletes/all.json').data ?? [];
  const sports = useFetch<Named[]>('sports/all.json').data ?? [];
  const athleteMedia = useMedia('athletes');
  const sportMedia = useMedia('sports');

  return (
    <div className="container">
      <div className="page-head">
        <h1 className="page-title">Photo credits</h1>
        <p className="page-sub">
          Photographs are loaded from Wikimedia Commons and remain the work of their authors, under the licence shown.
          Images may be resized or cropped for display.
        </p>
      </div>
      <CreditsTable title="Athletes" media={athleteMedia} names={athletes} />
      <CreditsTable title="Sports" media={sportMedia} names={sports} />
    </div>
  );
}
