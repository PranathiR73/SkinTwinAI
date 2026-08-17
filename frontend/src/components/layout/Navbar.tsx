import React from 'react';
import { Sparkles, User, LogOut, Menu, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/Button';
import { authService } from '../../services';

interface NavbarProps {
  onToggleSidebar?: () => void;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar, currentPage, onNavigate }) => {
  const user = authService.getStoredUser();

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-skin-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {user && (
            <button
              onClick={onToggleSidebar}
              className="lg:hidden p-2 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-skin-100 transition-colors"
              aria-label="Toggle navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          
          <div
            onClick={() => onNavigate(user ? 'dashboard' : 'landing')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-skin-500 to-skin-700 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-display font-bold text-lg text-stone-900 tracking-tight block leading-none">
                SkinTwin<span className="text-skin-600 ml-0.5">AI</span>
              </span>
              <span className="text-[10px] uppercase font-semibold text-skin-600 tracking-widest block mt-0.5">
                Digital Skincare Twin
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <div 
                onClick={() => onNavigate('skintwin')}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-skin-100/80 border border-skin-200 text-xs font-medium text-skin-900 cursor-pointer hover:bg-skin-200/80 transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Twin Active: {user.name}</span>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigate('settings')}
                icon={<User className="w-4 h-4" />}
                className="hidden md:inline-flex"
              >
                Profile
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('login')}
              >
                Sign In
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => onNavigate('register')}
              >
                Create SkinTwin
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
