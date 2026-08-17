import React from 'react';
import {
  Sparkles, Camera, ShieldCheck, Layers, FileSearch,
  TrendingUp, ArrowRight, CheckCircle2, Lock, BookOpen, User
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { MedicalDisclaimer } from '../components/common/MedicalDisclaimer';
import { authService } from '../services';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const handleDemoLogin = async () => {
    try {
      await authService.login('pranathi@example.com', 'password123');
      onNavigate('dashboard');
    } catch (e) {
      onNavigate('login');
    }
  };

  return (
    <div className="space-y-24 py-10">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 pt-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-skin-100/80 border border-skin-200 text-xs font-semibold text-skin-800 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-skin-600" />
          <span>Multimodal Generative AI Skincare Digital Twin</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-900 tracking-tight max-w-4xl mx-auto leading-[1.15]">
          Understand Your Skin. <br />
          <span className="text-skin-700 italic">Build Your SkinTwin.</span>
        </h1>

        <p className="text-lg sm:text-xl text-stone-600 max-w-2xl mx-auto font-light leading-relaxed">
          A personalized AI skincare companion that brings together skin observations, your existing routine, product ingredients, trusted skincare knowledge, and progress over time.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Button
            size="lg"
            variant="primary"
            onClick={() => onNavigate('register')}
            icon={<Sparkles className="w-5 h-5" />}
          >
            Create Your SkinTwin
          </Button>

          <Button
            size="lg"
            variant="secondary"
            onClick={handleDemoLogin}
            icon={<User className="w-5 h-5" />}
          >
            Instant Demo (Pranathi)
          </Button>

          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              const el = document.getElementById('how-it-works');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore How It Works
          </Button>
        </div>

        {/* Live Digital Twin Preview Card */}
        <div className="pt-8 max-w-4xl mx-auto">
          <Card className="p-6 md:p-8 bg-gradient-to-b from-white to-skin-50/40 border-skin-200 shadow-xl text-left">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-skin-200/60">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="sage">Digital Twin Active</Badge>
                  <span className="text-xs text-stone-400">ID: ST-2026-PRANATHI</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-stone-900">
                  Pranathi's SkinTwin Overview
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Combination Profile • 3 Longitudinal Observations • 5 Tracked Shelf Products
                </p>
              </div>

              <Button
                variant="primary"
                size="sm"
                onClick={handleDemoLogin}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Open Digital Twin
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              <div className="p-4 rounded-xl bg-white border border-skin-100 shadow-sm">
                <span className="text-xs text-stone-500 font-medium block mb-1">Visible Surface Moisture</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-stone-900">Balanced / Hydrated</span>
                  <span className="text-xs text-emerald-600 font-semibold">+24% vs baseline</span>
                </div>
                <div className="w-full bg-skin-100 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div className="bg-emerald-500 h-full w-4/5 rounded-full" />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-skin-100 shadow-sm">
                <span className="text-xs text-stone-500 font-medium block mb-1">Redness & Tone Calmness</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-stone-900">Low / Calm Tone</span>
                  <span className="text-xs text-emerald-600 font-semibold">Calmed</span>
                </div>
                <div className="w-full bg-skin-100 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div className="bg-skin-600 h-full w-3/4 rounded-full" />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-skin-100 shadow-sm">
                <span className="text-xs text-stone-500 font-medium block mb-1">AI Safety & Synergy</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-stone-900">100% Validated</span>
                  <span className="text-xs text-emerald-600 font-semibold">0 Conflicts</span>
                </div>
                <div className="w-full bg-skin-100 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div className="bg-sage-600 h-full w-full rounded-full" />
                </div>
              </div>
            </div>
          </Card>
        </div>

        <MedicalDisclaimer className="max-w-3xl mx-auto text-left" />
      </section>

      {/* How SkinTwin Works */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <Badge variant="outline">Multimodal Architecture</Badge>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">
            How SkinTwin AI Works
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto text-sm sm:text-base">
            From computer vision to grounded RAG intelligence and safety validation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card hoverEffect className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-skin-100 text-skin-800 flex items-center justify-center font-bold">
              01
            </div>
            <h4 className="font-semibold text-stone-900 text-lg">Image Quality & Vision</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Standardized 5-point quality check ensures lighting, blur, and framing are optimal before observing non-diagnostic visible characteristics.
            </p>
          </Card>

          <Card hoverEffect className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-sage-100 text-sage-800 flex items-center justify-center font-bold">
              02
            </div>
            <h4 className="font-semibold text-stone-900 text-lg">Personalized Twin</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Combines skin observations, reported sensitivities, existing skincare shelf products, and climate preferences into a unified profile.
            </p>
          </Card>

          <Card hoverEffect className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-skin-200 text-skin-900 flex items-center justify-center font-bold">
              03
            </div>
            <h4 className="font-semibold text-stone-900 text-lg">RAG Knowledge Retrieval</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Queries curated dermatological knowledge vector store in ChromaDB for grounded ingredient monographs and layering rules.
            </p>
          </Card>

          <Card hoverEffect className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              04
            </div>
            <h4 className="font-semibold text-stone-900 text-lg">Safety Engine Validation</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Deterministic rule checks (SAFETY-001 to SAFETY-008) inspect active clashes, sensitivities, and sanitize all diagnostic claims.
            </p>
          </Card>
        </div>
      </section>

      {/* Core Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <Badge variant="sage">Complete Feature Suite</Badge>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">
            Intelligent Skincare Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card hoverEffect className="p-6 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-skin-100 text-skin-800 flex items-center justify-center">
              <Camera className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-stone-900 text-lg">AI Skin Image Analysis</h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Standardized capture checks evaluate resolution, blur, and lighting, detecting observable characteristics like apparent dryness and redness.
            </p>
          </Card>

          <Card hoverEffect className="p-6 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-sage-100 text-sage-800 flex items-center justify-center">
              <FileSearch className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-stone-900 text-lg">OCR Label & Ingredient Analyzer</h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Scan skincare bottle labels or paste INCI lists to automatically extract ingredients, explain functional roles, and flag sensitivities.
            </p>
          </Card>

          <Card hoverEffect className="p-6 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-skin-200 text-skin-900 flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-stone-900 text-lg">Routine Optimization</h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              AI reviews your Morning and Evening routine, eliminating active ingredient clashes and scheduling treatments on alternate nights.
            </p>
          </Card>

          <Card hoverEffect className="p-6 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-stone-900 text-lg">Longitudinal Progress</h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Interactive split comparison sliders and trend charts track visible characteristic shifts across weeks with lighting-variance caveats.
            </p>
          </Card>

          <Card hoverEffect className="p-6 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rosewood-100 text-rosewood-800 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-stone-900 text-lg">Deterministic Safety Engine</h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Independent safety validator with rule IDs verifying sensitivity conflicts, photosensitizing active SPF requirements, and claim integrity.
            </p>
          </Card>

          <Card hoverEffect className="p-6 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-stone-100 text-stone-800 flex items-center justify-center">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-stone-900 text-lg">Privacy & Data Control</h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Complete data ownership: export all digital twin records in one click, delete observation images, or permanently erase your profile.
            </p>
          </Card>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="p-8 md:p-12 text-center bg-gradient-to-br from-skin-800 to-stone-900 text-white shadow-2xl space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Ready to Build Your SkinTwin?
          </h2>
          <p className="text-skin-200 max-w-xl mx-auto text-sm sm:text-base font-light">
            Start tracking your visible skin characteristics, streamline your daily routine, and explore grounded skincare intelligence.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button
              size="lg"
              variant="secondary"
              onClick={() => onNavigate('register')}
              icon={<Sparkles className="w-5 h-5 text-skin-800" />}
            >
              Get Started Free
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-white border-skin-400 hover:bg-white/10"
              onClick={handleDemoLogin}
            >
              Demo Profile (Pranathi)
            </Button>
          </div>
        </Card>
      </section>
    </div>
  );
};
