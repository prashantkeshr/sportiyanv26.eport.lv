import { useFavorites, FavoriteItem } from '../hooks/useFavorites';
import fbs from './FavoriteButton.module.css';

interface Props {
  item: FavoriteItem;
}

export default function FavoriteButton({ item }: Props) {
  const { isFavorited, toggle } = useFavorites();
  const active = isFavorited(item.id, item.type);
  return (
    <button
      className={`${fbs.btn} ${active ? fbs.active : ''}`}
      onClick={() => toggle(item)}
      aria-label={active ? `Remove ${item.label} from favorites` : `Add ${item.label} to favorites`}
      title={active ? 'Remove from favorites' : 'Add to favorites'}
    >
      {active ? '★' : '☆'}
    </button>
  );
}
