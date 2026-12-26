import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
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

const CreditsPage = lazy(() => import('../pages/CreditsPage'));
const InfoPage = lazy(() => import('../pages/InfoPage'));
const INFO = ['about', 'privacy', 'terms', 'corrections'] as const;

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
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
          <Route path="/credits"                   element={<Suspense fallback={<div className="container" aria-busy="true" />}><CreditsPage /></Suspense>} />
          {INFO.map(p => <Route key={p} path={`/${p}`} element={<Suspense fallback={<div className="container" aria-busy="true" />}><InfoPage page={p} /></Suspense>} />)}
          <Route path="*"                          element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
