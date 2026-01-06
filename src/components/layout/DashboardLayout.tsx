import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  ClipboardList,
  ShoppingBag,
  MessageSquare,
  Settings,
  User,
  LogOut,
  Menu,
  X,
  Bell,
  ChevronRight,
  Wallet,
  Sun,
  Moon,
  BookOpen,
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useTheme } from '../../hooks/useTheme';
import { useCurrency } from '../../hooks/useCurrency';
import CurrencySelector from '../currency/CurrencySelector';

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const { resolvedTheme, toggleTheme } = useTheme();
  const { formatPrice } = useCurrency();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    ...(user?.role === 'tutor'
      ? [{ name: 'My Gigs', href: '/gigs/my', icon: Briefcase }]
      : []),
    ...(user?.role === 'student'
      ? [{ name: 'My Tasks', href: '/tasks/my', icon: ClipboardList }]
      : []),
    { name: 'Orders', href: '/orders', icon: ShoppingBag },
    { name: 'Messages', href: '/messages', icon: MessageSquare },
    { name: 'Earnings', href: '/earnings', icon: Wallet },
    { name: 'Profile', href: `/profile/${user?.id}`, icon: User },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  const isActive = (href: string) => location.pathname === href;

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 glass-navbar">
        <div className="flex items-center justify-between h-16 px-4">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 rounded-lg hover:bg-muted"
          >
            <Menu className="w-6 h-6" />
          </button>

          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold gradient-text">StudyGigs</span>
          </Link>

          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-lg hover:bg-muted">
              <Bell className="w-5 h-5" />
              <span className="notification-dot">3</span>
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-72 bg-card border-r border-border transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between h-20 px-6 border-b border-border">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">StudyGigs</span>
            </Link>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="p-2 rounded-lg hover:bg-muted lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-muted">
              <div className="avatar avatar-lg avatar-online">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.firstName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span>
                    {user?.firstName[0]}
                    {user?.lastName[0]}
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground truncate">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-sm text-muted-foreground capitalize">
                  {user?.role}
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-2 mt-4">
              <div className="p-3 rounded-xl bg-primary/10 text-center">
                <p className="text-lg font-bold text-primary">
                  {formatPrice(1250)}
                </p>
                <p className="text-xs text-muted-foreground">Balance</p>
              </div>
              <div className="p-3 rounded-xl bg-success/10 text-center">
                <p className="text-lg font-bold text-success">24</p>
                <p className="text-xs text-muted-foreground">Orders</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 overflow-y-auto">
            <ul className="space-y-1">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    onClick={() => setIsSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      isActive(item.href)
                        ? 'bg-primary text-white shadow-lg shadow-primary/25'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                    {isActive(item.href) && (
                      <ChevronRight className="w-4 h-4 ml-auto" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Action Buttons */}
            <div className="mt-6 pt-6 border-t border-border space-y-2">
              {user?.role === 'tutor' ? (
                <Link
                  to="/gigs/create"
                  className="btn btn-primary w-full"
                  onClick={() => setIsSidebarOpen(false)}
                >
                  <Briefcase className="w-4 h-4" />
                  Create Gig
                </Link>
              ) : (
                <Link
                  to="/tasks/post"
                  className="btn btn-secondary w-full"
                  onClick={() => setIsSidebarOpen(false)}
                >
                  <ClipboardList className="w-4 h-4" />
                  Post Task
                </Link>
              )}
            </div>
          </nav>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-border space-y-3">
            {/* Currency & Theme */}
            <div className="flex items-center gap-2">
              <CurrencySelector />
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-muted"
              >
                {resolvedTheme === 'dark' ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Logout */}
            <button
              onClick={() => {
                logout();
                setIsSidebarOpen(false);
              }}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-error hover:bg-error/10 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-72 min-h-screen pt-16 lg:pt-0">
        <div className="p-4 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
