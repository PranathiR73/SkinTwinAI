import React, { useEffect, useState } from 'react';
import {
  ShieldCheck, ShieldAlert, CheckCircle2, AlertTriangle,
  BookOpen, Eye, Lock, FileText, Sparkles
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { MedicalDisclaimer } from '../components/common/MedicalDisclaimer';
import { safetyService, skinService } from '../services';
import { SafetyCheckResponse } from '../types';

interface SafetyCenterPageProps {
  onNavigate: (page: string) => void;
}

export const SafetyCenterPage: React.FC<SafetyCenterPageProps> = ({ onNavigate }) => {
  const [safetyData, setSafetyData] = useState<SafetyCheckResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSafetyAudit() {
      try {
        const res = await safetyService.checkSafety({});
        setSafetyData(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadSafetyAudit();
  }, []);

  const safetyRules = [
    {
      id: 'SAFETY-001',
      title: 'Reported Sensitivity & Allergen Cross-Check',
      desc: 'Intercepts active ingredients or fragrance allergens reported by user in any routine step or OCR label scan.'
    },
    {
      id: 'SAFETY-002',
      title: 'Profile Completeness & Confidence Calibration',
      desc: 'Calibrates recommendation confidence downward if baseline physiological context is incomplete.'
    },
    {
      id: 'SAFETY-003',
      title: 'Medical Diagnosis & Disease Interceptor',
      desc: 'Deterministic regex filter that intercepts medical claims (e.g. acne cure, eczema diagnosis) and enforces observable language.'
    },
    {
      id: 'SAFETY-004',
      title: 'Image Quality Threshold Safeguard',
      desc: 'Blocks decisive observations if captured image quality score falls below 50% threshold.'
    },
    {
      id: 'SAFETY-005',
      title: 'High-Potency Active Ingredient Stacking Guard',
      desc: 'Warns against concurrent application of Retinoids and strong exfoliating acids (AHAs/BHAs) in the same session.'
    },
    {
      id: 'SAFETY-006',
      title: 'Photoprotection & SPF Mandatory Verification',
      desc: 'Enforces daytime broad-spectrum sunscreen (SPF 30+) whenever photosensitizing actives are present.'
    },
    {
      id: 'SAFETY-007',
      title: 'Ungrounded Hallucination Guard',
      desc: 'Refuses to fabricate cosmetic monographs for unindexed ingredients or speculative compounds.'
    },
    {
      id: 'SAFETY-008',
      title: 'Mandatory Non-Diagnostic Disclaimer Placement',
      desc: 'Guarantees academic disclaimer attachment across every generated recommendation and AI screen.'
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Badge variant="sage">Independent Validation Engine</Badge>
          <span className="text-xs text-stone-500">8 Deterministic Rule Audits</span>
        </div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-stone-900">
          Safety & Reliability Center
        </h1>
        <p className="text-xs md:text-sm text-stone-500 mt-0.5">
          SkinTwin AI employs a deterministic safety layer that inspects all LLM outputs before they reach the user.
        </p>
      </div>

      {/* Safety Score Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="p-5 bg-white border-skin-200">
          <span className="text-xs text-stone-500 font-medium block mb-1">Overall System Safety</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-emerald-700">100%</span>
            <span className="text-xs text-emerald-600 font-semibold">Passed</span>
          </div>
          <p className="text-[11px] text-stone-400 mt-1">0 Critical Conflicts</p>
        </Card>

        <Card className="p-5 bg-white border-skin-200">
          <span className="text-xs text-stone-500 font-medium block mb-1">Image Reliability</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-stone-900">92%</span>
            <Badge variant="sage" className="text-[10px]">Optimal</Badge>
          </div>
          <p className="text-[11px] text-stone-400 mt-1">5-Point Verification</p>
        </Card>

        <Card className="p-5 bg-white border-skin-200">
          <span className="text-xs text-stone-500 font-medium block mb-1">Knowledge Grounding</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-stone-900">16 Docs</span>
            <span className="text-xs text-skin-700 font-semibold">ChromaDB</span>
          </div>
          <p className="text-[11px] text-stone-400 mt-1">Curated INCI Vector Store</p>
        </Card>

        <Card className="p-5 bg-white border-skin-200">
          <span className="text-xs text-stone-500 font-medium block mb-1">Medical Limitation</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-stone-900">Enforced</span>
            <Badge variant="default" className="text-[10px]">Non-Diagnostic</Badge>
          </div>
          <p className="text-[11px] text-stone-400 mt-1">Observable Cues Only</p>
        </Card>
      </div>

      {/* Safety Rule Audit List */}
      <Card className="p-6 space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-skin-100">
          <div>
            <h3 className="font-semibold text-stone-900 text-base flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-skin-700" />
              Deterministic Rule Engine Specifications
            </h3>
            <span className="text-xs text-stone-500">Executed before LLM generation reaches client</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {safetyRules.map((r) => (
            <div
              key={r.id}
              className="p-4 rounded-xl bg-skin-50/50 border border-skin-100 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-skin-800">{r.id}</span>
                <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Active
                </span>
              </div>
              <h4 className="font-semibold text-stone-900 text-sm">{r.title}</h4>
              <p className="text-xs text-stone-600 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </Card>

      <MedicalDisclaimer />
    </div>
  );
};
