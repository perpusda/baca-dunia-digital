
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, Home, User, Settings, Search, Star, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface NavigationProps {
  userRole?: 'user' | 'admin';
}

export const Navigation = ({ userRole = 'user' }: NavigationProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const userNavItems = [
    { to: '/', icon: Home, label: 'Beranda' },
    { to: '/books', icon: BookOpen, label: 'Koleksi Buku' },
    { to: '/search', icon: Search, label: 'Pencarian' },
    { to: '/account', icon: User, label: 'Akun Saya' },
  ];

  const adminNavItems = [
    { to: '/admin', icon: Settings, label: 'Dashboard' },
    { to: '/admin/books', icon: BookOpen, label: 'Kelola Buku' },
    { to: '/admin/users', icon: User, label: 'Kelola User' },
    { to: '/admin/reports', icon: Star, label: 'Laporan' },
  ];

  const navItems = userRole === 'admin' ? adminNavItems : userNavItems;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <nav className="bg-card/80 backdrop-blur-lg border-b border-border/50 sticky top-0 z-50 custom-shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <NavLink to="/" className="flex items-center space-x-3 group">
              <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                  Baca Kita
                </span>
                <span className="text-xs text-muted-foreground/80 font-medium">
                  Blora Membaca, Blora Bercahaya
                </span>
              </div>
            </NavLink>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'nav-item flex items-center space-x-2 text-sm font-medium transition-all duration-200',
                      isActive
                        ? 'active text-primary'
                        : 'text-muted-foreground hover:text-foreground'
                    )
                  }
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleMobileMenu}
                className="p-2"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="modal-overlay" onClick={toggleMobileMenu}>
            <div 
              className="fixed inset-y-0 right-0 w-64 bg-card custom-shadow animate-slide-up"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <BookOpen className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-lg">Baca Kita</span>
                      <span className="text-xs text-muted-foreground/80">
                        Blora Membaca, Blora Bercahaya
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleMobileMenu}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
                
                <nav className="space-y-2">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={toggleMobileMenu}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-medium transition-all duration-200',
                          isActive
                            ? 'bg-primary/10 text-primary'
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                        )
                      }
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </NavLink>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
