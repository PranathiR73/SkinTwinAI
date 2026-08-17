import React from 'react';
import { Sparkles, Shield, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full border-t border-skin-200/80 bg-skin-50/50 py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-skin-700 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-display font-bold text-stone-900">SkinTwin AI</span>
            <span className="text-xs text-stone-500">| Multimodal Skincare Digital Twin</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-stone-600">
            <button onClick={() => onNavigate?.('safety')} className="hover:text-stone-900 transition-colors">
              Safety Engine
            </button>
            <button onClick={() => onNavigate?.('privacy')} className="hover:text-stone-900 transition-colors">
              Privacy & Data Rights
            </button>
            <button onClick={() => onNavigate?.('ai-assistant')} className="hover:text-stone-900 transition-colors">
              RAG Knowledge Base
            </button>
          </div>

          <div className="text-xs text-stone-500 text-center md:text-right">
            <span>Academic Final-Year Engineering Project</span>
            <span className="block mt-0.5 text-stone-400">Strictly Non-Diagnostic Medical Scope</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
