import { Link } from 'react-router-dom';

type Variant = 'favorites' | 'search' | 'generic';

interface Props {
  variant?: Variant;
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

const DEFAULTS: Record<Variant, { title: string; description: string }> = {
  favorites: {
    title: 'No favorites yet',
    description: 'Use Follow on any sport, athlete, team, competition or country to save it here.',
  },
  search: {
    title: 'No results found',
    description: 'Try a different spelling or browse the sports directory.',
  },
  generic: { title: 'Nothing here yet', description: '' },
};

export default function EmptyState({ variant = 'generic', title, description, ctaLabel, ctaHref }: Props) {
  const text = description ?? DEFAULTS[variant].description;
  return (
    <div className="empty-state" role="status">
      <p className="empty-state__title">{title ?? DEFAULTS[variant].title}</p>
      {text && <p>{text}</p>}
      {ctaLabel && ctaHref && <Link to={ctaHref} className="btn btn--sm">{ctaLabel}</Link>}
    </div>
  );
}
