import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../utils/store';

const NAV = [
  { path: '/admin/dashboard', icon: '📊', label: 'Dashboard' },
  { path: '/admin/items', icon: '📦', label: 'Manage Items' },
  { path: '/admin/add', icon: '➕', label: 'Add New Item' },
  { path: '/admin/analytics', icon: '📈', label: 'Analytics' },
];

export default function AdminLayout() {
  const { logout, admin } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex" style={{ background: '#0D0D0D' }}>
      {/* Sidebar */}
      <aside
        className="w-56 flex flex-col border-r py-8 fixed top-0 left-0 h-full z-40 hidden md:flex"
        style={{ background: '#111111', borderColor: 'rgba(201,152,42,0.1)' }}
      >
        <div className="px-6 pb-8 border-b mb-6" style={{ borderColor: 'rgba(201,152,42,0.1)' }}>
          <div className="font-serif text-xl text-amber-500">Sha<em className="text-rose-700">gun</em></div>
          <div className="text-[10px] tracking-[2px] uppercase text-white/30 mt-1">Admin Panel</div>
        </div>

        <nav className="flex-1 px-3">
          {NAV.map(({ path, icon, label }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded text-sm mb-1 transition-all border-l-2 ${
                  isActive
                    ? 'text-amber-400 bg-amber-500/5 border-amber-500'
                    : 'text-white/40 hover:text-white/70 border-transparent'
                }`
              }
            >
              <span>{icon}</span>
              <span className="tracking-wide">{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="px-6 pt-6 border-t" style={{ borderColor: 'rgba(201,152,42,0.1)' }}>
          {admin && (
            <div className="text-[11px] text-white/30 mb-4">
              Logged in as<br />
              <span className="text-white/60">{admin.username}</span>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="text-xs text-red-400/60 hover:text-red-400 transition-colors tracking-widest uppercase"
          >
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 md:ml-56 p-8 overflow-y-auto min-h-screen">
        <Outlet />
      </main>
    </div>
  );
}
