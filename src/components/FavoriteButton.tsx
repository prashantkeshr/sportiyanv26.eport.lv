import { Star } from 'lucide-react';
import { useFavorites, type FavoriteItem } from '../hooks/useFavorites';
import fbs from './FavoriteButton.module.css';

interface Props {
  item: FavoriteItem;
}

export default function FavoriteButton({ item }: Props) {
  const { isFavorited, toggle } = useFavorites();
  const active = isFavorited(item.id, item.type);
  return (
    <button
      type="button"
      className={`${fbs.btn} ${active ? fbs.active : ''}`}
      onClick={() => toggle(item)}
      aria-pressed={active}
      aria-label={active ? `Remove ${item.label} from favorites` : `Add ${item.label} to favorites`}
    >
      <Star size={14} aria-hidden fill={active ? 'currentColor' : 'none'} />
      {active ? 'Following' : 'Follow'}
    </button>
  );
}
