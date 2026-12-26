import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useMedia, type MediaItem } from '../../data/media';
import Photo from '../ui/Photo';
import { type MatchData, UNVERIFIED, byDateDesc, eventTitle, fmtDate, isFinished, sportName, titleCase } from '../match/format';
import type { Athlete, Record as SportRecord } from '../../data/loader';
import styles from './Spotlight.module.css';

const DURATION = 7000;

interface Slide {
  id: string; tab: string; kicker: string; title: string; text: string;
  to: string; cta: string; photo?: MediaItem; alt: string; illustrative?: boolean;
  figure?: { value: string; unit: string };
  facts: [string, string][];
}

/** Stable for a whole day, different the next, so returning visitors see new faces. */
function dailyOrder<T extends { id: string }>(list: T[]): T[] {
  const day = Math.floor(Date.now() / 86_400_000);
  const score = (id: string) => [...`${day}${id}`].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0;
  return [...list].sort((a, b) => score(a.id) - score(b.id));
}

interface Props {
  athletes: Athlete[] | null; matches: MatchData[] | null;
  records: SportRecord[] | null; next?: MatchData;
}

function useSlides({ athletes, matches, records, next }: Props): Slide[] {
  const people = useMedia('athletes');
  const sports = useMedia('sports');

  return useMemo(() => {
    const seen = new Set<string>();
    const stars: Slide[] = dailyOrder((athletes ?? []).filter(a => people[a.id] && a.bio))
      .filter(a => !seen.has(a.sportId) && !!seen.add(a.sportId))
      .slice(0, 4)
      .map(a => ({
        id: a.id, tab: a.name, kicker: `Player in focus · ${sportName(a.sportId)}`, title: a.name, text: a.bio!,
        to: `/athletes/${a.id}`, cta: 'View profile', photo: people[a.id], alt: a.name,
        facts: [['Country', titleCase(a.countryId)], ['Role', a.role], ['Status', titleCase(a.status)]],
      }));

    const extras: Slide[] = [];
    const result = (matches ?? []).filter(m => isFinished(m) && !UNVERIFIED.has(m.id) && m.result?.summary).sort(byDateDesc)[0];
    if (result) extras.push({
      id: result.id, tab: 'Latest result', kicker: `Latest result · ${sportName(result.sportId)}`,
      title: eventTitle(result), text: result.result!.summary!, to: `/matches/${result.id}`, cta: 'Match report',
      photo: sports[result.sportId], alt: sportName(result.sportId), illustrative: true,
      facts: [['Round', result.matchType], ['Date', fmtDate(result.date)]],
    });

    const record = dailyOrder((records ?? []).filter(r => r.holder.athleteId && people[r.holder.athleteId]))[0];
    if (record) extras.push({
      id: record.id, tab: 'Record book', kicker: `Record book · ${sportName(record.sportId)}`,
      title: record.holder.name, text: record.title, to: '/records', cta: 'All records',
      photo: people[record.holder.athleteId!], alt: record.holder.name,
      figure: { value: record.value.toLocaleString('en-GB'), unit: record.unit }, facts: [['Context', record.context]],
    });

    if (next) extras.push({
      id: next.id, tab: 'Coming up', kicker: `Coming up · ${sportName(next.sportId)}`,
      title: eventTitle(next), text: `${next.matchType}, scheduled for ${fmtDate(next.date, true)}.`,
      to: `/matches/${next.id}`, cta: 'Fixture details',
      photo: sports[next.sportId], alt: sportName(next.sportId), illustrative: true,
      facts: [['Date', fmtDate(next.date)]],
    });

    // player, story, player, story ...
    return stars.flatMap((s, i) => (extras[i] ? [s, extras[i]] : [s]));
  }, [athletes, matches, records, next, people, sports]);
}

export default function Spotlight(props: Props) {
  const slides = useSlides(props);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [held, setHeld] = useState(false);
  const touchX = useRef<number | null>(null);
  const tabs = useRef<HTMLDivElement>(null);

  const count = slides.length;
  const active = count ? index % count : 0;
  const running = !paused && !held && count > 1;
  const go = (i: number) => setIndex((i + count) % count);

  // Keep the current tab visible without scrolling the page itself.
  useEffect(() => {
    const row = tabs.current;
    const tab = row?.children[active] as HTMLElement | undefined;
    if (row && tab) row.scrollTo({ left: tab.offsetLeft - row.offsetLeft - 8, behavior: 'smooth' });
  }, [active]);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setIndex(i => (i + 1) % count), DURATION);
    return () => clearTimeout(timer);
  }, [running, active, count]);

  if (!count) return <div className={`skeleton ${styles.loading}`} aria-hidden />;

  return (
    <section
      className={styles.root} aria-roledescription="carousel" aria-label="Spotlight"
      onPointerEnter={e => { if (e.pointerType === 'mouse') setHeld(true); }}
      onPointerLeave={() => setHeld(false)}
      onFocus={e => { if (e.target.matches(':focus-visible')) setHeld(true); }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false); }}
      onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        const dx = e.changedTouches[0].clientX - (touchX.current ?? e.changedTouches[0].clientX);
        if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
      }}
    >
      <div className={styles.stage}>
        {slides.map((s, i) => (
          <article key={s.id} className={styles.slide} data-active={i === active || undefined}
            inert={i !== active} aria-label={`${i + 1} of ${count}`}>
            <div className={styles.copy}>
              <p className={styles.kicker}>{s.kicker}</p>
              <h2 className={styles.title}><Link to={s.to}>{s.title}</Link></h2>
              {s.figure && <p className={styles.figure}>{s.figure.value}<span>{s.figure.unit}</span></p>}
              <p className={styles.text}>{s.text}</p>
              <dl className={styles.facts}>
                {s.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <Link to={s.to} className={`btn btn--primary ${styles.cta}`}>{s.cta}<ChevronRight size={15} aria-hidden /></Link>
            </div>
            <figure className={styles.media}>
              {/* Only the visible and neighbouring photos are fetched. */}
              {((i - active + count) % count < 2 || (index > 0 && (i + 1) % count === active)) &&
                <Photo item={s.photo} alt={s.alt} eager={i === 0} />}
              {s.photo && (
                <figcaption>
                  <Link to="/credits">{s.illustrative ? 'Illustrative photo' : 'Photo'}: {s.photo.author}, {s.photo.license}</Link>
                </figcaption>
              )}
            </figure>
          </article>
        ))}
      </div>

      <div className={styles.bar}>
        <div className={styles.tabs} ref={tabs}>
          {slides.map((s, i) => (
            <button key={s.id} type="button" className={styles.tab} aria-current={i === active || undefined} onClick={() => go(i)}>
              <span className={styles.track}>
                {i === active && (
                  <span key={String(running)} className={styles.progress} data-running={running || undefined}
                    style={{ '--duration': `${DURATION}ms` } as CSSProperties} />
                )}
              </span>
              <span className={styles.tabName}>{s.tab}</span>
              <span className={styles.tabKind}>{s.kicker.split(' · ')[1]}</span>
            </button>
          ))}
        </div>
        <div className={styles.controls}>
          <button type="button" onClick={() => go(active - 1)} aria-label="Previous story"><ChevronLeft size={16} aria-hidden /></button>
          <button type="button" onClick={() => setPaused(p => !p)} aria-label={paused ? 'Start rotation' : 'Pause rotation'}>
            {paused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
          </button>
          <button type="button" onClick={() => go(active + 1)} aria-label="Next story"><ChevronRight size={16} aria-hidden /></button>
        </div>
      </div>
    </section>
  );
}
