import React, { useState, useRef } from 'react';
import {
  Camera, Upload, Sparkles, CheckCircle2, ShieldAlert,
  ArrowRight, AlertCircle, RefreshCw, Info, Image as ImageIcon
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { LoadingSteps } from '../components/common/LoadingSteps';
import { QualityCheckerDisplay } from '../components/skin/QualityCheckerDisplay';
import { CharacteristicsRadar } from '../components/skin/CharacteristicsRadar';
import { MedicalDisclaimer } from '../components/common/MedicalDisclaimer';
import { skinService } from '../services';
import { SkinObservation } from '../types';

interface SkinAnalysisPageProps {
  onNavigate: (page: string) => void;
}

const ANALYSIS_STEPS = [
  'Uploading skin observation photo...',
  'Running 5-point standardized quality check...',
  'Analyzing visible characteristics & tone balance...',
  'Updating personalized SkinTwin representation...',
  'Generating non-diagnostic guidance notes...'
];

export const SkinAnalysisPage: React.FC<SkinAnalysisPageProps> = ({ onNavigate }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [observationResult, setObservationResult] = useState<SkinObservation | null>(null);
  const [error, setError] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError('');
      setObservationResult(null);
    }
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setError('');
    setCurrentStepIndex(0);

    const formData = new FormData();
    if (selectedFile) {
      formData.append('file', selectedFile);
    }
    formData.append('notes', notes || 'Observation capture');

    // Simulate multi-stage visual loader progress
    const stepInterval = setInterval(() => {
      setCurrentStepIndex((prev) => (prev < 4 ? prev + 1 : prev));
    }, 450);

    try {
      const result = await skinService.analyzeSkin(formData);
      clearInterval(stepInterval);
      setCurrentStepIndex(4);
      setTimeout(() => {
        setObservationResult(result);
        setAnalyzing(false);
      }, 500);
    } catch (err: any) {
      clearInterval(stepInterval);
      setAnalyzing(false);
      setError(err.message || 'Image analysis failed.');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Badge variant="sage">Computer Vision Observation</Badge>
          <span className="text-xs text-stone-500">Standardized Capture</span>
        </div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-stone-900">
          Skin Observation Analysis
        </h1>
        <p className="text-xs md:text-sm text-stone-500 mt-0.5">
          Upload an image to assess visible characteristics and update your digital twin.
        </p>
      </div>

      {/* Capture Protocol Checklist */}
      <Card className="p-4 bg-skin-50/60 border-skin-200">
        <h4 className="font-semibold text-xs uppercase tracking-wider text-stone-700 mb-2 flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-skin-700" />
          Standardized Capture Protocol for Reliable Tracking:
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-stone-600">
          <span className="flex items-center gap-1.5">✓ Use consistent ambient lighting</span>
          <span className="flex items-center gap-1.5">✓ Maintain similar camera distance</span>
          <span className="flex items-center gap-1.5">✓ Keep neutral facial angle</span>
          <span className="flex items-center gap-1.5">✓ Avoid beauty filters or retouching</span>
          <span className="flex items-center gap-1.5">✓ Ensure face is clearly framed</span>
          <span className="flex items-center gap-1.5">✓ Clean lens before capture</span>
        </div>
      </Card>

      {/* Main Upload / Analysis Flow */}
      {!observationResult && !analyzing && (
        <Card className="p-8 text-center space-y-6">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />

          {previewUrl ? (
            <div className="space-y-4 max-w-sm mx-auto">
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden shadow-card border-2 border-skin-300">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex justify-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Choose Different Photo
                </Button>
              </div>
            </div>
          ) : (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-skin-300 hover:border-skin-500 rounded-3xl p-10 cursor-pointer bg-skin-50/40 hover:bg-skin-50 transition-all space-y-4 group"
            >
              <div className="w-16 h-16 rounded-3xl bg-skin-100 group-hover:bg-skin-200 text-skin-800 mx-auto flex items-center justify-center transition-transform group-hover:scale-110">
                <Camera className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-semibold text-stone-900 text-base">
                  Click to Upload or Capture Skin Photo
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  Supports JPEG, PNG, WebP up to 10MB • Clear facial framing recommended
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2 text-left">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="max-w-md mx-auto space-y-3 text-left">
            <label className="text-xs font-semibold text-stone-700">Observation Notes (Optional)</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Week 4 check-in, feeling slight cheek tightness"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs bg-white"
            />
          </div>

          <div className="pt-2">
            <Button
              variant="primary"
              size="lg"
              onClick={handleAnalyze}
              icon={<Sparkles className="w-5 h-5" />}
            >
              {previewUrl ? 'Begin AI Skin Analysis' : 'Run Sample Skin Analysis Demo'}
            </Button>
          </div>
        </Card>
      )}

      {/* Stage Loading Animation */}
      {analyzing && (
        <Card className="p-8 text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-skin-100 text-skin-700 mx-auto flex items-center justify-center animate-subtle-glow">
            <Sparkles className="w-7 h-7" />
          </div>
          <h3 className="font-display text-xl font-bold text-stone-900">
            Analyzing Observable Characteristics
          </h3>
          <LoadingSteps steps={ANALYSIS_STEPS} currentStepIndex={currentStepIndex} />
        </Card>
      )}

      {/* Results View */}
      {observationResult && (
        <div className="space-y-6 animate-in fade-in">
          <QualityCheckerDisplay
            quality={{
              quality_score: observationResult.quality_score,
              resolution_ok: observationResult.quality_details.resolution_ok,
              lighting_ok: observationResult.quality_details.lighting_ok,
              blur_ok: observationResult.quality_details.blur_ok,
              face_visible: observationResult.quality_details.face_visible,
              can_analyze: true,
              feedback: "Standardized image quality verified. Visible characteristics mapped successfully."
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 space-y-4">
              <h3 className="font-semibold text-stone-900 text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-skin-600" />
                Visible Characteristics Radar
              </h3>
              <CharacteristicsRadar characteristics={observationResult.characteristics} />
            </Card>

            <Card className="p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="font-semibold text-stone-900 text-sm">
                  Observation Summary & Guidance
                </h3>
                <div className="space-y-3">
                  {observationResult.characteristics.map((c) => (
                    <div key={c.name} className="p-3 rounded-xl bg-skin-50/70 border border-skin-100 text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-stone-900 capitalize">{c.name}: {c.observation}</span>
                        <Badge variant="outline" className="text-[10px]">{Math.round(c.confidence * 100)}% Conf</Badge>
                      </div>
                      <p className="text-stone-600">{c.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-skin-100 flex flex-wrap items-center justify-between gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setObservationResult(null);
                    setPreviewUrl(null);
                  }}
                  icon={<RefreshCw className="w-3.5 h-3.5" />}
                >
                  Analyze Another Photo
                </Button>

                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => onNavigate('dashboard')}
                  icon={<ArrowRight className="w-3.5 h-3.5" />}
                >
                  Return to Dashboard
                </Button>
              </div>
            </Card>
          </div>
        </div>
      )}

      <MedicalDisclaimer />
    </div>
  );
};
