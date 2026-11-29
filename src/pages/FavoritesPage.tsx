import { Link } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';
import { usePageMeta } from '../hooks/usePageMeta';
import EmptyState from '../components/ui/EmptyState';
import s from './FavoritesPage.module.css';

const TYPE_LABEL: Record<string, string> = {
  sport: 'Sport', athlete: 'Athlete', team: 'Team',
  competition: 'Competition', country: 'Country',
};

export default function FavoritesPage() {
  usePageMeta('My Favorites', 'Your saved sports, athletes, teams and competitions on Sportiya.');
  const { favorites, toggle, clear } = useFavorites();

  const grouped = favorites.reduce<Record<string, typeof favorites>>((acc, item) => {
    (acc[item.type] ??= []).push(item);
    return acc;
  }, {});

  return (
    <div className="container">
      <div className={s.head}>
        <h1 className={s.title}>My Favorites</h1>
        {favorites.length > 0 && (
          <button className={s.clearBtn} onClick={clear}>Clear all</button>
        )}
      </div>

      {favorites.length === 0 ? (
        <EmptyState
          variant="favorites"
          ctaLabel="Explore sports"
          ctaHref="/sports"
        />
      ) : (
        Object.entries(grouped).map(([type, items]) => (
          <div key={type} className={s.group}>
            <h2 className={s.groupTitle}>{TYPE_LABEL[type] ?? type}s</h2>
            <div className={s.grid}>
              {items.map(item => (
                <div key={item.id} className={`card ${s.card}`}>
                  {item.icon && <span className={s.cardIcon}>{item.icon}</span>}
                  <Link to={item.route} className={s.cardLabel}>{item.label}</Link>
                  <span className="badge badge--muted">{TYPE_LABEL[item.type]}</span>
                  <button
                    className={s.removeBtn}
                    onClick={() => toggle(item)}
                    aria-label={`Remove ${item.label} from favorites`}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
