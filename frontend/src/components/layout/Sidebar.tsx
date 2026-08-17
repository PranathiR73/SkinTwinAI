import React from 'react';
import {
  LayoutDashboard, Camera, UserSquare2, Sparkles,
  Layers, Package, FileSearch, MessageSquareText,
  TrendingUp, ShieldCheck, Lock, Settings, LogOut
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { authService } from '../../services';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onNavigate,
  isOpen,
  onClose,
}) => {
  const navGroups = [
    {
      title: 'Digital Twin',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'skin-analysis', label: 'Skin Analysis', icon: Camera, badge: 'AI Vision' },
        { id: 'skintwin', label: 'My SkinTwin', icon: UserSquare2 },
      ]
    },
    {
      title: 'Skincare Intelligence',
      items: [
        { id: 'routine', label: 'Daily Routine', icon: Layers },
        { id: 'routine-review', label: 'AI Routine Review', icon: Sparkles, badge: 'RAG' },
        { id: 'products', label: 'Product Shelf', icon: Package },
        { id: 'ingredients', label: 'Ingredient Analyzer', icon: FileSearch, badge: 'OCR' },
        { id: 'ai-assistant', label: 'AI Assistant', icon: MessageSquareText },
      ]
    },
    {
      title: 'Tracking & Trust',
      items: [
        { id: 'progress', label: 'Progress Tracking', icon: TrendingUp },
        { id: 'safety', label: 'Safety Center', icon: ShieldCheck },
        { id: 'privacy', label: 'Privacy & Data', icon: Lock },
        { id: 'settings', label: 'Settings', icon: Settings },
      ]
    }
  ];

  const handleLogout = () => {
    authService.logout();
    onNavigate('landing');
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          'fixed lg:sticky top-16 left-0 z-40 h-[calc(100vh-4rem)] w-64 glass-panel border-r border-skin-200/80 overflow-y-auto transition-transform duration-200 ease-in-out flex flex-col justify-between p-4',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="space-y-6">
          {navGroups.map((group) => (
            <div key={group.title}>
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-stone-400 px-3 mb-2">
                {group.title}
              </h4>
              <nav className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigate(item.id);
                        onClose();
                      }}
                      className={cn(
                        'w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-all text-left cursor-pointer',
                        isActive
                          ? 'bg-skin-700 text-white shadow-sm'
                          : 'text-stone-700 hover:bg-skin-100/70 hover:text-stone-900'
                      )}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className={cn('w-4 h-4', isActive ? 'text-white' : 'text-stone-500')} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span
                          className={cn(
                            'text-[10px] font-semibold px-1.5 py-0.5 rounded-md',
                            isActive ? 'bg-skin-600 text-white' : 'bg-skin-100 text-skin-800 border border-skin-200'
                          )}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-skin-200/60 mt-6">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-rose-500" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};
