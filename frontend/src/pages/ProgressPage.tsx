import React, { useEffect, useState } from 'react';
import {
  TrendingUp, Calendar, Sparkles, ArrowRight, Info,
  CheckCircle2, RefreshCw, BarChart3, ShieldAlert
} from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ComparisonSlider } from '../components/skin/ComparisonSlider';
import { MedicalDisclaimer } from '../components/common/MedicalDisclaimer';
import { skinService, aiService } from '../services';
import { SkinObservation, AIProgressReport } from '../types';

interface ProgressPageProps {
  onNavigate: (page: string) => void;
}

export const ProgressPage: React.FC<ProgressPageProps> = ({ onNavigate }) => {
  const [history, setHistory] = useState<SkinObservation[]>([]);
  const [progressReport, setProgressReport] = useState<AIProgressReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [generatingReport, setGeneratingReport] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const [h, rep] = await Promise.all([
          skinService.getObservationHistory().catch(() => []),
          aiService.getProgressReport().catch(() => null),
        ]);
        if (h) setHistory(h);
        if (rep) setProgressReport(rep);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleGenerateReport = async () => {
    setGeneratingReport(true);
    try {
      const res = await aiService.getProgressReport();
      setProgressReport(res);
    } catch (err) {
      console.error(err);
    } finally {
      setGeneratingReport(false);
    }
  };

  // Build chart timeline data
  const chartData = history.map((obs, idx) => {
    const chars = obs.characteristics || [];
    const dry = chars.find(c => c.name === 'dryness');
    const red = chars.find(c => c.name === 'redness');
    const blem = chars.find(c => c.name === 'blemishes');

    const scoreDry = dry ? (dry.grade === 'prominent' ? 85 : dry.grade === 'moderate' ? 55 : 25) : 50;
    const scoreRed = red ? (red.grade === 'prominent' ? 85 : red.grade === 'moderate' ? 55 : 25) : 50;
    const scoreBlem = blem ? (blem.grade === 'prominent' ? 85 : blem.grade === 'moderate' ? 55 : 25) : 50;

    return {
      date: `Week ${idx === 0 ? '1 (Base)' : idx === 1 ? '2' : '4'}`,
      'Apparent Dryness': scoreDry,
      'Visible Redness': scoreRed,
      'Visible Blemishes': scoreBlem,
      quality: obs.quality_score
    };
  });

  const firstObs = history[0];
  const latestObs = history[history.length - 1];

  return (
    <div className="space-y-8 animate-in fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="sage">Longitudinal Tracking</Badge>
            <span className="text-xs text-stone-500">Non-Diagnostic Observations</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-stone-900">
            Progress Analytics & Visual Delta
          </h1>
          <p className="text-xs md:text-sm text-stone-500 mt-0.5">
            Compare visual shifts across multiple observation milestones over time.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={handleGenerateReport}
          loading={generatingReport}
          icon={<Sparkles className="w-4 h-4" />}
        >
          Re-generate AI Progress Report
        </Button>
      </div>

      {/* Before / After Comparison Slider */}
      {firstObs && latestObs && history.length >= 2 ? (
        <Card className="p-6 md:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-skin-100">
            <div>
              <h3 className="font-semibold text-stone-900 text-lg flex items-center gap-2">
                <Calendar className="w-5 h-5 text-skin-700" />
                Visual Baseline vs Latest Observation
              </h3>
              <span className="text-xs text-stone-500">
                August 1 (Baseline) vs August 17 (Week 4 Current)
              </span>
            </div>
            <Badge variant="outline">Interactive Comparison Slider</Badge>
          </div>

          <ComparisonSlider
            beforeImage={firstObs.image_url}
            beforeDate="Aug 01"
            beforeQuality={firstObs.quality_score}
            afterImage={latestObs.image_url}
            afterDate="Aug 17"
            afterQuality={latestObs.quality_score}
          />
        </Card>
      ) : null}

      {/* Multi-Week Trend Chart */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-skin-100">
          <div>
            <h3 className="font-semibold text-stone-900 text-base flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              Observable Intensity Trends Over Time
            </h3>
            <span className="text-xs text-stone-500">
              Lower intensity scores reflect calmer, more hydrated visible appearance.
            </span>
          </div>
          <Badge variant="sage">3 Observation Points</Badge>
        </div>

        <div className="h-64 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F5EFEB" />
              <XAxis dataKey="date" stroke="#8C684E" fontSize={12} />
              <YAxis domain={[0, 100]} stroke="#8C684E" fontSize={12} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1C1917', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Line type="monotone" dataKey="Apparent Dryness" stroke="#A98467" strokeWidth={2.5} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="Visible Redness" stroke="#C67571" strokeWidth={2.5} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="Visible Blemishes" stroke="#5F8264" strokeWidth={2.5} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* AI Progress Report */}
      {progressReport && (
        <Card className="p-6 md:p-8 space-y-6 bg-gradient-to-br from-skin-50 to-white border-skin-200">
          <div className="flex items-center justify-between pb-4 border-b border-skin-200">
            <div>
              <Badge variant="sage" className="mb-1">Longitudinal AI Analysis</Badge>
              <h3 className="font-display text-xl font-bold text-stone-900">
                AI Progress & Correlation Summary
              </h3>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
            {progressReport.summary}
          </p>

          {/* Trends breakdown table */}
          {progressReport.trends && progressReport.trends.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {progressReport.trends.map((t, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-white border border-skin-100 shadow-sm space-y-1">
                  <span className="font-semibold text-stone-900 block">{t.metric}</span>
                  <div className="flex justify-between text-stone-500">
                    <span>Baseline: {t.baseline}</span>
                    <span className="text-emerald-600 font-semibold">{t.change}</span>
                  </div>
                  <div className="text-[11px] text-stone-700 font-medium">
                    Current: {t.current}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Key Observations */}
          <div className="space-y-2 pt-2">
            <h4 className="font-semibold text-stone-900 text-xs uppercase tracking-wider">
              Key Observable Highlights:
            </h4>
            <ul className="space-y-1.5 text-xs text-stone-600">
              {progressReport.key_observations.map((k, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{k}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Caveats & Disclaimers */}
          <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs text-amber-900 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <strong className="block font-semibold">Lighting & Optics Caveat:</strong>
              <p>{progressReport.lighting_caveat}</p>
            </div>
          </div>
        </Card>
      )}

      <MedicalDisclaimer />
    </div>
  );
};
