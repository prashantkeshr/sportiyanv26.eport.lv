// Shared helpers for the one-off demo/reference dataset seed.
export const SRC = {
  icc: { label: 'ICC', url: 'https://www.icc-cricket.com' },
  cricinfo: { label: 'ESPNcricinfo', url: 'https://www.espncricinfo.com' },
  fifa: { label: 'FIFA', url: 'https://www.fifa.com' },
  uefa: { label: 'UEFA', url: 'https://www.uefa.com' },
  olympedia: { label: 'Olympedia', url: 'https://www.olympedia.org' },
  olympics: { label: 'Olympics.com', url: 'https://olympics.com' },
  paralympic: { label: 'International Paralympic Committee', url: 'https://www.paralympic.org' },
  wa: { label: 'World Athletics', url: 'https://worldathletics.org' },
  bwf: { label: 'BWF', url: 'https://bwfbadminton.com' },
  atp: { label: 'ATP Tour', url: 'https://www.atptour.com' },
  wta: { label: 'WTA', url: 'https://www.wtatennis.com' },
  itf: { label: 'ITF', url: 'https://www.itftennis.com' },
  wimbledon: { label: 'Wimbledon', url: 'https://www.wimbledon.com' },
  nba: { label: 'NBA', url: 'https://www.nba.com' },
  fiba: { label: 'FIBA', url: 'https://www.fiba.basketball' },
  f1: { label: 'Formula 1', url: 'https://www.formula1.com' },
  fia: { label: 'FIA', url: 'https://www.fia.com' },
  fide: { label: 'FIDE', url: 'https://www.fide.com' },
  fih: { label: 'FIH', url: 'https://www.fih.hockey' },
  ipl: { label: 'IPL', url: 'https://www.iplt20.com' },
  bcci: { label: 'BCCI', url: 'https://www.bcci.tv' },
  pkl: { label: 'Pro Kabaddi League', url: 'https://www.prokabaddi.com' },
  isl: { label: 'Indian Super League', url: 'https://www.indiansuperleague.com' },
  pl: { label: 'Premier League', url: 'https://www.premierleague.com' },
  worldrugby: { label: 'World Rugby', url: 'https://www.world.rugby' },
  uww: { label: 'United World Wrestling', url: 'https://uww.org' },
  ioc: { label: 'International Olympic Committee', url: 'https://olympics.com/ioc' },
  commonwealth: { label: 'Commonwealth Sport', url: 'https://thecgf.com' },
  ocaasia: { label: 'Olympic Council of Asia', url: 'https://www.ocasia.org' },
  panam: { label: 'Panam Sports', url: 'https://www.panamsports.org' },
  fig: { label: 'FIG', url: 'https://www.gymnastics.sport' },
  worldaquatics: { label: 'World Aquatics', url: 'https://www.worldaquatics.com' },
  curated: { label: 'Sportiya editorial reference (compiled from public record; pending source verification)' },
};

export const src = (...k) => k.map((x) => SRC[x]).filter(Boolean);

export function slug(s) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
