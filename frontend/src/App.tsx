import { Navigate, Route, Routes } from 'react-router-dom';
import { TabLayout } from './layouts/TabLayout';
import { ChatPage } from './pages/ChatPage';
import { DisclosureDetailPage } from './pages/DisclosureDetailPage';
import { HomePage } from './pages/HomePage';
import { MorePage } from './pages/MorePage';
import { NewsPage } from './pages/NewsPage';
import { StockDetailPage } from './pages/StockDetailPage';
import { WatchlistPage } from './pages/WatchlistPage';

export function App() {
  return (
    <Routes>
      <Route element={<TabLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/watchlist" element={<WatchlistPage />} />
        <Route path="/more" element={<MorePage />} />
      </Route>
      <Route path="/stocks/:stockCode" element={<StockDetailPage />} />
      <Route path="/disclosures/:rceptNo" element={<DisclosureDetailPage />} />
      <Route path="/chat" element={<ChatPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
