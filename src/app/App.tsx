import { useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import HomePage from '../pages/HomePage';
import SportsPage from '../pages/SportsPage';
import SportDetailPage from '../pages/SportDetailPage';
import AthletesPage from '../pages/AthletesPage';
import AthleteDetailPage from '../pages/AthleteDetailPage';
import TeamsPage from '../pages/TeamsPage';
import TeamDetailPage from '../pages/TeamDetailPage';
import CompetitionsPage from '../pages/CompetitionsPage';
import CompetitionDetailPage from '../pages/CompetitionDetailPage';
import CountriesPage from '../pages/CountriesPage';
import CountryDetailPage from '../pages/CountryDetailPage';
import RankingsPage from '../pages/RankingsPage';
import RecordsPage from '../pages/RecordsPage';
import SearchPage from '../pages/SearchPage';
import MatchesPage from '../pages/MatchesPage';
import MatchDetailPage from '../pages/MatchDetailPage';
import FavoritesPage from '../pages/FavoritesPage';
import ComparePage from '../pages/ComparePage';
import CalendarPage from '../pages/CalendarPage';
import NotFoundPage from '../pages/NotFoundPage';

export default function App() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.revealed = '';
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -16px 0px' }
    );

    const observe = () =>
      document.querySelectorAll('[data-reveal]:not([data-revealed])')
        .forEach(el => io.observe(el));

    observe();
    const mo = new MutationObserver(observe);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);

  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/"                          element={<HomePage />} />
          <Route path="/sports"                    element={<SportsPage />} />
          <Route path="/sports/:id"                element={<SportDetailPage />} />
          <Route path="/athletes"                  element={<AthletesPage />} />
          <Route path="/athletes/:id"              element={<AthleteDetailPage />} />
          <Route path="/teams"                     element={<TeamsPage />} />
          <Route path="/teams/:id"                 element={<TeamDetailPage />} />
          <Route path="/competitions"              element={<CompetitionsPage />} />
          <Route path="/competitions/:id"          element={<CompetitionDetailPage />} />
          <Route path="/countries"                 element={<CountriesPage />} />
          <Route path="/countries/:id"             element={<CountryDetailPage />} />
          <Route path="/rankings"                  element={<RankingsPage />} />
          <Route path="/records"                   element={<RecordsPage />} />
          <Route path="/matches"                   element={<MatchesPage />} />
          <Route path="/matches/:id"               element={<MatchDetailPage />} />
          <Route path="/favorites"                 element={<FavoritesPage />} />
          <Route path="/compare"                   element={<ComparePage />} />
          <Route path="/calendar"                  element={<CalendarPage />} />
          <Route path="/search"                    element={<SearchPage />} />
          <Route path="*"                          element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
