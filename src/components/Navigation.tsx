
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Book, Home, User, Settings, Search, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavigationProps {
  userRole?: 'user' | 'admin';
}

export const Navigation = ({ userRole = 'user' }: NavigationProps) => {
  const userNavItems = [
    { to: '/', icon: Home, label: 'Beranda' },
    { to: '/books', icon: Book, label: 'Koleksi Buku' },
    { to: '/search', icon: Search, label: 'Pencarian' },
    { to: '/account', icon: User, label: 'Akun Saya' },
  ];

  const adminNavItems = [
    { to: '/admin', icon: Settings, label: 'Dashboard' },
    { to: '/admin/books', icon: Book, label: 'Kelola Buku' },
    { to: '/admin/users', icon: User, label: 'Kelola User' },
    { to: '/admin/reports', icon: Star, label: 'Laporan' },
  ];

  const navItems = userRole === 'admin' ? adminNavItems : userNavItems;

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Book className="h-8 w-8 text-gray-800 mr-2" />
            <span className="text-xl font-bold text-gray-800">PustakaWeb</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-gray-100 text-gray-900'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  )
                }
              >
                <item.icon className="h-4 w-4 mr-2" />
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-gray-600 hover:text-gray-900">
              <Settings className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden border-t border-gray-200">
        <div className="px-2 pt-2 pb-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center px-3 py-2 rounded-md text-base font-medium transition-colors',
                  isActive
                    ? 'bg-gray-100 text-gray-900'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                )
              }
            >
              <item.icon className="h-5 w-5 mr-3" />
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};
