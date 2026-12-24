import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { BottomNav, type BottomNavTab } from '@stock-insight/specs/ui';

function resolveActiveTab(pathname: string): BottomNavTab {
  if (pathname.startsWith('/news')) return 'news';
  if (pathname.startsWith('/watchlist')) return 'watchlist';
  if (pathname.startsWith('/more')) return 'more';
  return 'home';
}

const TAB_ROUTES: Readonly<Record<BottomNavTab, string>> = {
  home: '/',
  news: '/news',
  watchlist: '/watchlist',
  more: '/more',
};

export function TabLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const activeTab = resolveActiveTab(pathname);

  return (
    <div className="min-h-dvh bg-bg text-ink">
      <Outlet />
      <BottomNav
        activeTab={activeTab}
        position="fixed"
        symbolLabel="젤리 AI 챗봇 열기"
        onTabChange={(tab) => navigate(TAB_ROUTES[tab])}
        onSymbolClick={() => navigate('/chat')}
      />
    </div>
  );
}
