import { ChevronLeft, ChevronRight } from 'lucide-react';
import { fmtDate } from './format';
import s from './match.module.css';

interface Props {
  value: string;              // '' = all dates
  days: string[];             // dates that have fixtures, ascending
  today: string;
  onChange: (value: string) => void;
}

/** Steps between dates that actually have fixtures; any date can also be typed. */
export default function DatePicker({ value, days, today, onChange }: Props) {
  const from = value || today;
  const prev = [...days].reverse().find(d => d < from);
  const next = days.find(d => d > from);
  return (
    <div className={s.dates} role="group" aria-label="Date">
      <button type="button" className="btn btn--sm" disabled={!prev} onClick={() => prev && onChange(prev)}
        aria-label={prev ? `Previous match day, ${fmtDate(prev)}` : 'No earlier match day'}>
        <ChevronLeft size={14} aria-hidden />
      </button>
      <input type="date" className="input num" aria-label="Choose date" value={value}
        onChange={e => onChange(e.target.value)} />
      <button type="button" className="btn btn--sm" disabled={!next} onClick={() => next && onChange(next)}
        aria-label={next ? `Next match day, ${fmtDate(next)}` : 'No later match day'}>
        <ChevronRight size={14} aria-hidden />
      </button>
      {value && <button type="button" className="btn btn--sm" onClick={() => onChange('')}>All dates</button>}
    </div>
  );
}
