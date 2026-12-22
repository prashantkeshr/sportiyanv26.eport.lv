import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { useFavorites, type FavoriteItem } from '../hooks/useFavorites';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import { useMedia } from '../data/media';
import { teamMatches, type FullTeam, type MatchItem } from '../components/entity/data';
import { NameCell, PageHeader, Panel } from '../components/entity/ui';
import { MatchTable, sortMatches } from '../components/entity/tables';
import EmptyState from '../components/ui/EmptyState';
import s from '../components/entity/entity.module.css';

const GROUPS: [FavoriteItem['type'], string][] = [
  ['athlete', 'Athletes'], ['team', 'Teams'], ['competition', 'Competitions'], ['sport', 'Sports'], ['country', 'Countries'],
];

export default function FavoritesPage() {
  usePageMeta('My Favorites', 'Your saved sports, athletes, teams and competitions on Sportiya.');
  const { favorites, toggle, clear } = useFavorites();
  const { data: matches } = useFetch<MatchItem[]>('matches/all.json');
  const { data: teams } = useFetch<FullTeam[]>('teams/all.json');
  const media = useMedia('athletes');

  const ids = (type: FavoriteItem['type']) => new Set(favorites.filter(f => f.type === type).map(f => f.id));
  const sportIds = ids('sport'), compIds = ids('competition'), teamIds = ids('team');
  const followedTeams = (teams ?? []).filter(t => teamIds.has(t.id));
  const teamMatchIds = new Set(followedTeams.flatMap(t => teamMatches(t, matches ?? []).map(m => m.id)));
  const related = sortMatches((matches ?? []).filter(m =>
    teamMatchIds.has(m.id) || sportIds.has(m.sportId) || (m.competitionId != null && compIds.has(m.competitionId)))).slice(0, 10);

  return (
    <div className={`container ${s.page}`}>
      <PageHeader title="Favorites" sub="Saved in this browser only" crumbs={[{ label: 'Favorites' }]}>
        {favorites.length > 0 && (
          <button type="button" className="btn btn--sm"
            onClick={() => { if (window.confirm('Remove all favorites?')) clear(); }}>
            Clear all
          </button>
        )}
      </PageHeader>

      {favorites.length === 0 ? (
        <EmptyState variant="favorites" ctaLabel="Explore sports" ctaHref="/sports" />
      ) : (
        <>
          <div className={s.cols}>
            {GROUPS.map(([type, label]) => {
              const items = favorites.filter(f => f.type === type);
              if (!items.length) return null;
              return (
                <Panel key={type} title={label} note={items.length}>
                  <ul className={s.list}>
                    {items.map(item => (
                      <li key={item.id}>
                        <NameCell to={item.route} name={item.label} withPhoto={type === 'athlete'} photo={media[item.id]} />
                        <button type="button" className="btn btn--sm" onClick={() => toggle(item)}
                          aria-label={`Remove ${item.label} from favorites`}>
                          <X size={12} aria-hidden />Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                </Panel>
              );
            })}
          </div>
          {related.length > 0 && (
            <Panel title="Matches involving your favorites" note={<Link to="/calendar">Full calendar</Link>}>
              <MatchTable rows={related} />
            </Panel>
          )}
        </>
      )}
    </div>
  );
}
