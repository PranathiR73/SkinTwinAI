import React, { useEffect, useState } from 'react';
import {
  Sparkles, Camera, Plus, FileSearch, MessageSquareText,
  Layers, ArrowRight, CheckCircle2, ShieldAlert, TrendingUp, Sun, Moon
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { CharacteristicsRadar } from '../components/skin/CharacteristicsRadar';
import { MedicalDisclaimer } from '../components/common/MedicalDisclaimer';
import { authService, skinService, routineService, productService, aiService } from '../services';
import { SkinProfile, SkinObservation, Routine, Product, AIRoutineReview } from '../types';

interface DashboardPageProps {
  onNavigate: (page: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const user = authService.getStoredUser();
  const [profile, setProfile] = useState<SkinProfile | null>(null);
  const [latestObs, setLatestObs] = useState<SkinObservation | null>(null);
  const [routine, setRoutine] = useState<Routine | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [aiReview, setAiReview] = useState<AIRoutineReview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [profData, historyData, routineData, prodData] = await Promise.all([
          skinService.getProfile().catch(() => null),
          skinService.getObservationHistory().catch(() => []),
          routineService.getRoutine().catch(() => null),
          productService.getProducts().catch(() => []),
        ]);

        if (profData) setProfile(profData);
        if (historyData && historyData.length > 0) {
          setLatestObs(historyData[historyData.length - 1]);
        }
        if (routineData) setRoutine(routineData);
        if (prodData) setProducts(prodData);

        // Load AI Routine Review
        const review = await aiService.reviewRoutine().catch(() => null);
        if (review) setAiReview(review);
      } catch (err) {
        console.error('Error loading dashboard data:', err);
      } finally {
        setLoading(false);
      }
    }

    loadDashboardData();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in">
      {/* Header & Greeting */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-skin-600">
              Live Digital Skincare Twin
            </span>
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-stone-900">
            Good morning, {user?.name || 'Pranathi'}
          </h1>
          <p className="text-xs md:text-sm text-stone-500 mt-0.5">
            Here is what's happening with your personalized SkinTwin today.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => onNavigate('skin-analysis')}
            icon={<Camera className="w-4 h-4" />}
          >
            Analyze Skin
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate('ingredients')}
            icon={<FileSearch className="w-4 h-4" />}
          >
            Scan Ingredients
          </Button>

          <Button
            variant="sage"
            size="sm"
            onClick={() => onNavigate('ai-assistant')}
            icon={<MessageSquareText className="w-4 h-4" />}
          >
            Ask AI
          </Button>
        </div>
      </div>

      {/* Main Grid: Twin Overview + Routine Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Digital Twin Observation & Radar */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between pb-4 border-b border-skin-100">
              <div>
                <h3 className="font-semibold text-stone-900 text-base flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-skin-600" />
                  Latest SkinTwin State
                </h3>
                <span className="text-xs text-stone-500">
                  Observation Date: {latestObs ? new Date(latestObs.created_at).toLocaleDateString() : 'August 17, 2026'}
                </span>
              </div>
              <Badge variant="sage">
                Quality: {latestObs?.quality_score || 92}%
              </Badge>
            </div>

            {latestObs && latestObs.characteristics ? (
              <div className="pt-4">
                <CharacteristicsRadar characteristics={latestObs.characteristics} />
              </div>
            ) : (
              <div className="py-8 text-center text-stone-400 text-xs">
                No observations yet. Capture your first skin image to establish baseline.
              </div>
            )}
          </Card>

          {/* AI Grounded Insight Banner */}
          <Card className="p-6 bg-gradient-to-r from-skin-50 to-sage-50/40 border-skin-200">
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-skin-700 text-white flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="space-y-2 flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-stone-900 text-sm">
                    SkinTwin AI Routine Review
                  </h4>
                  <Badge variant="outline" className="text-[10px]">
                    Knowledge Grounded (RAG)
                  </Badge>
                </div>
                <p className="text-xs md:text-sm text-stone-700 leading-relaxed">
                  {aiReview?.summary ||
                    "Your current routine contains several treatment-focused products. SkinTwin suggests alternating high-potency actives across different evenings to maintain optimal barrier resilience."}
                </p>
                <div className="pt-1 flex items-center gap-3">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => onNavigate('routine-review')}
                    icon={<ArrowRight className="w-3.5 h-3.5" />}
                  >
                    View Full Review & Optimization
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Col: Active Routine & Shelf Summary */}
        <div className="space-y-6">
          {/* Routine Card */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-skin-100">
              <h3 className="font-semibold text-stone-900 text-sm flex items-center gap-2">
                <Layers className="w-4 h-4 text-skin-600" />
                Active Skincare Routine
              </h3>
              <button
                onClick={() => onNavigate('routine')}
                className="text-xs text-skin-700 font-semibold hover:underline cursor-pointer"
              >
                Edit
              </button>
            </div>

            {/* Morning Steps */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                Morning ({routine?.morning?.length || 4} Steps)
              </span>
              <div className="space-y-1.5">
                {(routine?.morning || []).slice(0, 4).map((s, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-lg bg-skin-50/70 border border-skin-100 text-xs flex items-center justify-between"
                  >
                    <span className="font-medium text-stone-800 truncate mr-2">
                      0{s.step_number} {s.product_name || s.step_name}
                    </span>
                    <Badge variant="outline" className="text-[10px] shrink-0">
                      {s.category || 'Step'}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Night Steps */}
            <div className="space-y-2 pt-2 border-t border-skin-100">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 flex items-center gap-1.5">
                <Moon className="w-3.5 h-3.5 text-indigo-500" />
                Night ({routine?.night?.length || 3} Steps)
              </span>
              <div className="space-y-1.5">
                {(routine?.night || []).slice(0, 3).map((s, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-lg bg-skin-50/70 border border-skin-100 text-xs flex items-center justify-between"
                  >
                    <span className="font-medium text-stone-800 truncate mr-2">
                      0{s.step_number} {s.product_name || s.step_name}
                    </span>
                    <Badge variant="outline" className="text-[10px] shrink-0">
                      {s.category || 'Step'}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Quick Stats & Progress Link */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-stone-900 text-sm flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                Longitudinal Progress
              </h4>
              <button
                onClick={() => onNavigate('progress')}
                className="text-xs text-skin-700 font-semibold hover:underline cursor-pointer"
              >
                Full Analytics
              </button>
            </div>

            <div className="space-y-2 text-xs text-stone-600">
              <div className="flex justify-between py-1 border-b border-skin-100">
                <span>Tracked Observations</span>
                <strong className="text-stone-900">3 Check-ins</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-skin-100">
                <span>Surface Moisture Trend</span>
                <span className="text-emerald-700 font-semibold">Improving (+24%)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-skin-100">
                <span>Tone Redness Trend</span>
                <span className="text-emerald-700 font-semibold">Calming (-18%)</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <MedicalDisclaimer />
    </div>
  );
};
