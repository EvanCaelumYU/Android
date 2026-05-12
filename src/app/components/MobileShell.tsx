import { Outlet, useNavigate, useLocation } from 'react-router';
import { BottomNavBar } from './BottomNavBar';

export function MobileShell() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#0f2e1f] relative overflow-hidden">
      {/* Background layers */}
      <div className="fixed inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px]" />

      {/* iPhone-style container */}
      <div className="relative max-w-[430px] mx-auto min-h-screen flex flex-col">
        {/* Status bar */}
        <div className="h-14 flex-shrink-0" />

        {/* Page content */}
        <div className="flex-1 overflow-y-auto pb-24">
          <Outlet />
        </div>
      </div>

      {/* Bottom nav */}
      <BottomNavBar
        activeTab={location.pathname}
        onTabChange={(path) => navigate(path)}
      />
    </div>
  );
}
