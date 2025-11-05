import { Link, useLocation } from 'react-router-dom';
import { Home, Building2, Users, Heart, Plus } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/pg-listings', label: 'PG Listings', icon: Building2 },
    { path: '/find-roommate', label: 'Find Roommate', icon: Users },
    { path: '/favorites', label: 'Favorites', icon: Heart },
  ];

  const addLinks = [
    { path: '/add-pg', label: 'Add PG', icon: Plus, color: 'bg-emerald-500 hover:bg-emerald-600' },
    { path: '/add-roommate', label: 'Add Roommate', icon: Plus, color: 'bg-violet-500 hover:bg-violet-600' },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Building2 className="h-8 w-8 text-sky-600" />
            <span className="text-2xl font-bold text-gray-800">StayMate</span>
          </Link>

          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-sky-500 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
            <div className="h-6 w-px bg-gray-300 mx-2"></div>
            {addLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-colors text-white ${isActive ? link.color : link.color}`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Mobile menu */}
          <div className="md:hidden flex items-center space-x-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`p-2 rounded-lg ${
                    isActive
                      ? 'bg-sky-500 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </Link>
              );
            })}
            {addLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`p-2 rounded-lg text-white ${
                    isActive ? link.color : link.color
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
