import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';
import { authService } from '../../services';

interface AppLayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  children,
  currentPage,
  onNavigate,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const user = authService.getStoredUser();

  const isPublicPage = ['landing', 'login', 'register'].includes(currentPage);

  if (isPublicPage) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FDFBF7]">
        <Navbar currentPage={currentPage} onNavigate={onNavigate} />
        <main className="flex-1">{children}</main>
        <Footer onNavigate={onNavigate} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7]">
      <Navbar
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        currentPage={currentPage}
        onNavigate={onNavigate}
      />
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar
          currentPage={currentPage}
          onNavigate={onNavigate}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-5xl w-full">
          {children}
        </main>
      </div>
    </div>
  );
};
