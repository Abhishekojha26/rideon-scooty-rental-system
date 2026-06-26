import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, Bike, Menu, X, LogOut, User } from 'lucide-react';
import { useState } from 'react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Bike className="h-8 w-8 text-orange-600" />
              <span className="text-xl font-bold text-gray-900 dark:text-white">ScootyRent</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-500">Home</Link>
            <Link to="/scooties" className="text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-500">Scooties</Link>
            {user && <Link to="/bookings" className="text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-500">Bookings</Link>}
            {user && <Link to="/profile" className="text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-500">Profile</Link>}
            {user?.role === 'admin' && <Link to="/admin" className="text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-500">Admin</Link>}
            <Link to="/contact" className="text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-500">Contact</Link>

            <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
              {isDark ? <Sun className="h-5 w-5 text-yellow-500" /> : <Moon className="h-5 w-5 text-gray-700" />}
            </button>

            {user ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{user.name}</span>
                </div>
                <button onClick={handleLogout} className="flex items-center space-x-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link to="/login" className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700">Login</Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button onClick={toggleTheme} className="p-2">
              {isDark ? <Sun className="h-5 w-5 text-yellow-500" /> : <Moon className="h-5 w-5 text-gray-700" />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-800">
          <div className="px-4 py-3 space-y-3">
            <Link to="/" className="block text-gray-700 dark:text-gray-300" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/scooties" className="block text-gray-700 dark:text-gray-300" onClick={() => setIsOpen(false)}>Scooties</Link>
            {user && <Link to="/bookings" className="block text-gray-700 dark:text-gray-300" onClick={() => setIsOpen(false)}>Bookings</Link>}
            {user && <Link to="/profile" className="block text-gray-700 dark:text-gray-300" onClick={() => setIsOpen(false)}>Profile</Link>}
            {user?.role === 'admin' && <Link to="/admin" className="block text-gray-700 dark:text-gray-300" onClick={() => setIsOpen(false)}>Admin</Link>}
            <Link to="/contact" className="block text-gray-700 dark:text-gray-300" onClick={() => setIsOpen(false)}>Contact</Link>
            {user ? (
              <button onClick={() => { handleLogout(); setIsOpen(false); }} className="w-full text-left text-red-600">Logout</button>
            ) : (
              <Link to="/login" className="block text-orange-600" onClick={() => setIsOpen(false)}>Login</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
