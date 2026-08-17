import React, { useEffect, useState } from 'react';
import {
  Sparkles, CheckCircle2, AlertTriangle, ShieldCheck,
  BookOpen, ArrowRight, RefreshCw, Layers, Check
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { MedicalDisclaimer } from '../components/common/MedicalDisclaimer';
import { aiService, routineService } from '../services';
import { AIRoutineReview, AIRoutineOptimize } from '../types';

interface RoutineReviewPageProps {
  onNavigate: (page: string) => void;
}

export const RoutineReviewPage: React.FC<RoutineReviewPageProps> = ({ onNavigate }) => {
  const [review, setReview] = useState<AIRoutineReview | null>(null);
  const [optimized, setOptimized] = useState<AIRoutineOptimize | null>(null);
  const [loading, setLoading] = useState(true);
  const [optimizing, setOptimizing] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    async function loadReview() {
      try {
        const res = await aiService.reviewRoutine();
        setReview(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadReview();
  }, []);

  const handleOptimize = async () => {
    setOptimizing(true);
    try {
      const res = await aiService.optimizeRoutine();
      setOptimized(res);
    } catch (err) {
      console.error(err);
    } finally {
      setOptimizing(false);
    }
  };

  const handleApplyOptimization = async () => {
    if (!optimized) return;
    try {
      await routineService.saveRoutine({
        morning: optimized.morning_routine,
        night: optimized.night_routine,
      });
      setApplied(true);
      setTimeout(() => {
        onNavigate('routine');
      }, 1000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="sage">Grounded RAG Intelligence</Badge>
            <span className="text-xs text-stone-500">LLM + Safety Engine</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-stone-900">
            AI Routine Review & Synergy
          </h1>
          <p className="text-xs md:text-sm text-stone-500 mt-0.5">
            Holistic assessment of your active layering sequence, safety flags, and barrier health.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={handleOptimize}
          loading={optimizing}
          icon={<Sparkles className="w-4 h-4" />}
        >
          Optimize My Routine
        </Button>
      </div>

      {loading ? (
        <Card className="p-12 text-center space-y-3">
          <div className="w-8 h-8 border-3 border-skin-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-stone-500 font-medium">Retrieving skincare knowledge and validating safety rules...</p>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Executive Summary Card */}
          <Card className="p-6 bg-gradient-to-r from-skin-50 to-white border-skin-200 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-stone-900 text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-skin-700" />
                Executive Routine Assessment
              </h3>
              <Badge variant="sage" className="capitalize">
                Confidence: {review?.confidence || 'High'}
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              {review?.summary}
            </p>
          </Card>

          {/* 4 Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* What Looks Good */}
            <Card className="p-6 space-y-4 border-emerald-100 bg-emerald-50/20">
              <h4 className="font-semibold text-stone-900 text-sm flex items-center gap-2 text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                What Looks Good
              </h4>
              <ul className="space-y-2 text-xs text-stone-700">
                {review?.what_looks_good.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold shrink-0">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Potential Considerations */}
            <Card className="p-6 space-y-4 border-amber-100 bg-amber-50/20">
              <h4 className="font-semibold text-stone-900 text-sm flex items-center gap-2 text-amber-800">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                Potential Considerations
              </h4>
              <ul className="space-y-2 text-xs text-stone-700">
                {review?.potential_considerations.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-600 font-bold shrink-0">!</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Safety & Sensitivities */}
            <Card className="p-6 space-y-4 border-rose-100 bg-rose-50/20">
              <h4 className="font-semibold text-stone-900 text-sm flex items-center gap-2 text-rose-800">
                <ShieldCheck className="w-4 h-4 text-rose-600" />
                Safety Engine Validation
              </h4>
              <ul className="space-y-2 text-xs text-stone-700">
                {review?.safety_notes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-rose-600 font-bold shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Suggested Adjustments */}
            <Card className="p-6 space-y-4 border-skin-100 bg-skin-50/30">
              <h4 className="font-semibold text-stone-900 text-sm flex items-center gap-2 text-skin-900">
                <Layers className="w-4 h-4 text-skin-700" />
                Suggested Conservative Adjustments
              </h4>
              <ul className="space-y-2 text-xs text-stone-700">
                {review?.suggested_adjustments.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-skin-700 font-bold shrink-0">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Grounded Knowledge Sources */}
          <Card className="p-5 bg-stone-50 border-stone-200">
            <h5 className="font-semibold text-stone-800 text-xs flex items-center gap-2 mb-2">
              <BookOpen className="w-3.5 h-3.5 text-stone-600" />
              Retrieved Skincare Knowledge Base References (RAG)
            </h5>
            <div className="flex flex-wrap gap-2">
              {review?.sources.map((src, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md bg-white border border-stone-200 text-[11px] text-stone-600 font-medium"
                >
                  {src}
                </span>
              ))}
            </div>
          </Card>

          {/* Optimization Output (When Triggered) */}
          {optimized && (
            <Card className="p-6 sm:p-8 bg-gradient-to-br from-skin-50 to-white border-2 border-skin-400 space-y-6 shadow-xl animate-in fade-in">
              <div className="flex items-center justify-between pb-4 border-b border-skin-200">
                <div>
                  <Badge variant="sage" className="mb-1">AI Optimized Regimen</Badge>
                  <h3 className="font-display text-xl font-bold text-stone-900">
                    Simplified, High-Synergy Routine
                  </h3>
                </div>

                <Button
                  variant={applied ? 'sage' : 'primary'}
                  size="sm"
                  onClick={handleApplyOptimization}
                  icon={applied ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                >
                  {applied ? 'Applied to Routine!' : 'Apply to My Routine'}
                </Button>
              </div>

              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                {optimized.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* AM */}
                <div className="p-4 rounded-xl bg-white border border-skin-200 space-y-2">
                  <span className="font-bold text-amber-700 uppercase tracking-wider block">Morning Steps:</span>
                  {optimized.morning_routine.map((s) => (
                    <div key={s.step_number} className="p-2 rounded-lg bg-skin-50/60 border border-skin-100 flex items-center justify-between">
                      <span className="font-medium text-stone-800">0{s.step_number} {s.product_name || s.step_name}</span>
                      <Badge variant="outline" className="text-[10px]">{s.category}</Badge>
                    </div>
                  ))}
                </div>

                {/* PM */}
                <div className="p-4 rounded-xl bg-white border border-skin-200 space-y-2">
                  <span className="font-bold text-indigo-700 uppercase tracking-wider block">Night Steps:</span>
                  {optimized.night_routine.map((s) => (
                    <div key={s.step_number} className="p-2 rounded-lg bg-skin-50/60 border border-skin-100 flex items-center justify-between">
                      <span className="font-medium text-stone-800">0{s.step_number} {s.product_name || s.step_name}</span>
                      <Badge variant="outline" className="text-[10px]">{s.category}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )}
        </div>
      )}

      <MedicalDisclaimer />
    </div>
  );
};
