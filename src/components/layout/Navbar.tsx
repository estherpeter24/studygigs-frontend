import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  Menu,
  X,
  Bell,
  MessageSquare,
  User,
  LogOut,
  Settings,
  LayoutDashboard,
  Sun,
  Moon,
  ChevronDown,
  Briefcase,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useTheme } from '../../hooks/useTheme';
import CurrencySelector from '../currency/CurrencySelector';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const { user, isAuthenticated, logout } = useAuthStore();
  const { resolvedTheme, toggleTheme } = useTheme();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setIsProfileOpen(false);
    };

    if (isProfileOpen) {
      document.addEventListener('click', handleClickOutside);
    }
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isProfileOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/gigs?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsProfileOpen(false);
  };

  const isHomePage = location.pathname === '/';

  return (
    <nav
      className={`navbar py-3 transition-all duration-500 ${
        isScrolled || !isHomePage
          ? 'navbar-scrolled'
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[var(--gradient-start)] via-[var(--gradient-mid)] to-[var(--gradient-end)] flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-end)] blur-lg opacity-40 group-hover:opacity-60 transition-opacity" />
            </div>
            <span className="text-xl font-bold hidden sm:block">
              <span className="gradient-text">Study</span>
              <span className="text-foreground">Gigs</span>
            </span>
          </Link>

          {/* Center Navigation - Desktop */}
          <div className="hidden lg:flex items-center gap-1">
            <Link to="/gigs" className="nav-link">
              Browse Gigs
            </Link>
            <Link to="/tasks" className="nav-link">
              Find Tasks
            </Link>
            <Link to="/register?role=tutor" className="nav-link">
              Become a Tutor
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            {/* Search Button - Desktop */}
            <button
              onClick={() => navigate('/gigs')}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 hover:bg-muted text-muted-foreground text-sm transition-all duration-300 hover:scale-105"
            >
              <Search className="w-4 h-4" />
              <span>Search...</span>
              <kbd className="hidden lg:inline-flex h-5 items-center gap-1 rounded bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                ⌘K
              </kbd>
            </button>

            {/* Currency Selector */}
            <CurrencySelector />

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl hover:bg-muted transition-all duration-300 hover:scale-105"
              aria-label="Toggle theme"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="w-5 h-5 text-amber-500" />
              ) : (
                <Moon className="w-5 h-5 text-indigo-500" />
              )}
            </button>

            {isAuthenticated && user ? (
              <>
                {/* Notifications */}
                <button className="relative p-2.5 rounded-xl hover:bg-muted transition-all duration-300 hover:scale-105">
                  <Bell className="w-5 h-5 text-foreground" />
                  <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-[10px] font-bold text-white flex items-center justify-center">
                    3
                  </span>
                </button>

                {/* Messages */}
                <Link
                  to="/messages"
                  className="relative p-2.5 rounded-xl hover:bg-muted transition-all duration-300 hover:scale-105"
                >
                  <MessageSquare className="w-5 h-5 text-foreground" />
                  <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-[10px] font-bold text-white flex items-center justify-center">
                    2
                  </span>
                </Link>

                {/* Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsProfileOpen(!isProfileOpen);
                    }}
                    className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-muted transition-all duration-300"
                  >
                    <div className="avatar avatar-md avatar-ring">
                      {user.avatar ? (
                        <img
                          src={user.avatar}
                          alt={user.firstName}
                          className="w-full h-full object-cover rounded-full"
                        />
                      ) : (
                        <span>
                          {user.firstName[0]}
                          {user.lastName[0]}
                        </span>
                      )}
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-muted-foreground hidden sm:block transition-transform duration-300 ${
                        isProfileOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  <div
                    className={`absolute right-0 mt-2 w-64 rounded-2xl bg-card border border-border shadow-xl transition-all duration-300 overflow-hidden ${
                      isProfileOpen
                        ? 'opacity-100 translate-y-0 visible'
                        : 'opacity-0 -translate-y-2 invisible'
                    }`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="p-4 bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-mid)]">
                      <p className="font-bold text-white">
                        {user.firstName} {user.lastName}
                      </p>
                      <p className="text-sm text-white/70">{user.email}</p>
                    </div>

                    <div className="p-2">
                      <Link
                        to="/dashboard"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-foreground hover:bg-muted transition-colors"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <LayoutDashboard className="w-4 h-4 text-muted-foreground" />
                        Dashboard
                      </Link>

                      <Link
                        to={`/profile/${user.id}`}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-foreground hover:bg-muted transition-colors"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <User className="w-4 h-4 text-muted-foreground" />
                        Profile
                      </Link>

                      {user.role === 'tutor' && (
                        <Link
                          to="/gigs/create"
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-foreground hover:bg-muted transition-colors"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <Briefcase className="w-4 h-4 text-muted-foreground" />
                          Create Gig
                        </Link>
                      )}

                      <Link
                        to="/orders"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-foreground hover:bg-muted transition-colors"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <BookOpen className="w-4 h-4 text-muted-foreground" />
                        Orders
                      </Link>

                      <Link
                        to="/settings"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-foreground hover:bg-muted transition-colors"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <Settings className="w-4 h-4 text-muted-foreground" />
                        Settings
                      </Link>

                      <div className="my-2 border-t border-border" />

                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors w-full"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Auth Buttons */}
                <Link to="/login" className="hidden sm:inline-flex btn btn-ghost">
                  Log In
                </Link>
                <Link to="/register" className="btn btn-primary">
                  Get Started
                </Link>
              </>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2.5 rounded-xl hover:bg-muted transition-all duration-300 lg:hidden"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-foreground" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ${
            isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="py-4 space-y-2">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search for tutors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-border bg-card text-foreground focus:outline-none focus:border-[var(--gradient-start)] transition-colors"
                />
              </div>
            </form>

            {/* Mobile Links */}
            <Link
              to="/gigs"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-foreground hover:bg-muted transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              <Briefcase className="w-5 h-5 text-muted-foreground" />
              Browse Gigs
            </Link>
            <Link
              to="/tasks"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-foreground hover:bg-muted transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              <BookOpen className="w-5 h-5 text-muted-foreground" />
              Find Tasks
            </Link>
            <Link
              to="/register?role=tutor"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-foreground hover:bg-muted transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              <User className="w-5 h-5 text-muted-foreground" />
              Become a Tutor
            </Link>

            {!isAuthenticated && (
              <>
                <div className="my-4 border-t border-border" />
                <div className="flex gap-3">
                  <Link
                    to="/login"
                    className="flex-1 btn btn-outline text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Log In
                  </Link>
                  <Link
                    to="/register"
                    className="flex-1 btn btn-primary text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
