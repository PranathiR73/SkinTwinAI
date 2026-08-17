import React, { useState, useEffect } from 'react';
import {
  Settings, User, Mail, Bell, Moon, Sun, Lock,
  Shield, Check, LogOut, Sparkles
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { MedicalDisclaimer } from '../components/common/MedicalDisclaimer';
import { authService, skinService } from '../services';
import { SkinProfile } from '../types';

interface SettingsPageProps {
  onNavigate: (page: string) => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ onNavigate }) => {
  const user = authService.getStoredUser();
  const [profile, setProfile] = useState<SkinProfile | null>(null);
  const [name, setName] = useState(user?.name || 'Pranathi');
  const [email, setEmail] = useState(user?.email || 'pranathi@example.com');
  const [style, setStyle] = useState('detailed');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function loadProf() {
      try {
        const p = await skinService.getProfile();
        setProfile(p);
        if (p.preferences?.explanation_style) {
          setStyle(p.preferences.explanation_style);
        }
      } catch (err) {
        console.error(err);
      }
    }
    loadProf();
  }, []);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    try {
      await skinService.updateProfile({
        preferences: {
          ...profile.preferences,
          explanation_style: style as any,
        }
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSignOut = () => {
    authService.logout();
    onNavigate('landing');
  };

  return (
    <div className="space-y-8 animate-in fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Badge variant="sage">Account & Preferences</Badge>
        </div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-stone-900">
          User Settings
        </h1>
        <p className="text-xs md:text-sm text-stone-500 mt-0.5">
          Configure profile details, AI explanation styles, and preferences.
        </p>
      </div>

      {saved && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Preferences updated successfully.</span>
        </div>
      )}

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* Account Info */}
        <Card className="p-6 space-y-4 bg-white">
          <h3 className="font-semibold text-stone-900 text-base flex items-center gap-2">
            <User className="w-4 h-4 text-skin-700" />
            Account Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-stone-700">Display Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-stone-700">Email Address</label>
              <input
                type="email"
                disabled
                value={email}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm bg-stone-50 text-stone-500 cursor-not-allowed"
              />
            </div>
          </div>
        </Card>

        {/* AI Preferences */}
        <Card className="p-6 space-y-4 bg-white">
          <h3 className="font-semibold text-stone-900 text-base flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-skin-700" />
            AI Explanation & Tone Style
          </h3>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-stone-700">Explanation Depth</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'concise', label: 'Concise', desc: 'Brief bullet points' },
                { id: 'detailed', label: 'Detailed (Recommended)', desc: 'Balanced rationale with usage tips' },
                { id: 'scientific', label: 'Scientific / Monograph', desc: 'Cellular mechanisms and INCI details' },
              ].map((item) => (
                <div
                  key={item.id}
                  onClick={() => setStyle(item.id)}
                  className={`p-3 rounded-xl border cursor-pointer text-xs transition-all ${
                    style === item.id
                      ? 'border-skin-600 bg-skin-50/80 ring-1 ring-skin-600 font-medium'
                      : 'border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <span className="font-semibold block text-stone-900">{item.label}</span>
                  <span className="text-[11px] text-stone-500 block mt-0.5">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="flex items-center justify-between pt-2">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={handleSignOut}
            icon={<LogOut className="w-4 h-4" />}
          >
            Sign Out
          </Button>

          <Button
            type="submit"
            variant="primary"
            size="md"
            icon={<Check className="w-4 h-4" />}
          >
            Save Preferences
          </Button>
        </div>
      </form>

      <MedicalDisclaimer />
    </div>
  );
};
