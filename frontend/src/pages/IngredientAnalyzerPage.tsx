import React, { useState, useRef } from 'react';
import {
  FileSearch, Upload, Sparkles, AlertCircle, CheckCircle2,
  ShieldCheck, ArrowRight, MessageSquareText, HelpCircle, BookOpen
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { MedicalDisclaimer } from '../components/common/MedicalDisclaimer';
import { ingredientService } from '../services';
import { IngredientExtractResponse, IngredientDetail } from '../types';

interface IngredientAnalyzerPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const IngredientAnalyzerPage: React.FC<IngredientAnalyzerPageProps> = ({ onNavigate }) => {
  const [rawText, setRawText] = useState(
    'Water, Niacinamide, Glycerin, Sodium Hyaluronate, Ceramide NP, Centella Asiatica Extract, Salicylic Acid, Panthenol, Squalane.'
  );
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<IngredientExtractResponse | null>(null);
  const [error, setError] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError('');
    }
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setError('');
    const formData = new FormData();
    if (selectedFile) {
      formData.append('file', selectedFile);
    }
    if (rawText.trim()) {
      formData.append('raw_text', rawText.trim());
    }

    try {
      const res = await ingredientService.extractIngredients(formData);
      setResult(res);
    } catch (err: any) {
      setError(err.message || 'Ingredient extraction failed.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleAskAIAboutIngredient = (ingName: string) => {
    // Navigate to AI Assistant with query prefilled
    onNavigate('ai-assistant', { initialQuery: `Explain the general role and routine considerations for ${ingName}.` });
  };

  return (
    <div className="space-y-8 animate-in fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Badge variant="sage">OCR & Formulation Intelligence</Badge>
          <span className="text-xs text-stone-500">Curated Skincare INCI Knowledge</span>
        </div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-stone-900">
          Ingredient & Label Analyzer
        </h1>
        <p className="text-xs md:text-sm text-stone-500 mt-0.5">
          Scan cosmetic bottle labels or paste ingredient lists to evaluate roles, routine compatibility, and sensitivity flags.
        </p>
      </div>

      {/* Input Section */}
      <Card className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Option A: Upload Label */}
          <div className="space-y-3">
            <h4 className="font-semibold text-stone-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5 text-skin-700" />
              Method 1: Scan Product Label (OCR)
            </h4>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />

            {previewUrl ? (
              <div className="relative aspect-video rounded-xl overflow-hidden border border-skin-200 shadow-sm">
                <img src={previewUrl} alt="Label Preview" className="w-full h-full object-cover" />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-2 right-2 px-2.5 py-1 bg-stone-900/80 text-white text-[11px] rounded-lg font-medium"
                >
                  Change Image
                </button>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-skin-300 hover:border-skin-500 rounded-2xl p-6 text-center cursor-pointer bg-skin-50/40 hover:bg-skin-50 transition-all space-y-2"
              >
                <div className="w-10 h-10 rounded-xl bg-skin-100 text-skin-800 mx-auto flex items-center justify-center">
                  <Upload className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-stone-800 block">
                  Upload Product Label Photo
                </span>
                <span className="text-[11px] text-stone-400 block">
                  PNG, JPG • High contrast text
                </span>
              </div>
            )}
          </div>

          {/* Option B: Paste Text */}
          <div className="space-y-3">
            <h4 className="font-semibold text-stone-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <FileSearch className="w-3.5 h-3.5 text-skin-700" />
              Method 2: Paste Ingredients Text
            </h4>
            <textarea
              rows={5}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Paste comma-separated ingredient list here..."
              className="w-full p-3 rounded-xl border border-stone-200 text-xs leading-relaxed bg-white focus:outline-none focus:ring-2 focus:ring-skin-400/50"
            />
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="pt-2 flex justify-center">
          <Button
            variant="primary"
            size="lg"
            onClick={handleAnalyze}
            loading={analyzing}
            icon={<Sparkles className="w-5 h-5" />}
          >
            Extract & Analyze Ingredients
          </Button>
        </div>
      </Card>

      {/* Analysis Results View */}
      {result && (
        <div className="space-y-6 animate-in fade-in">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-stone-900 text-lg">
              Analysis Results ({result.detected_count} Ingredients Identified)
            </h3>
            <Badge variant="sage">Grounded INCI Knowledge</Badge>
          </div>

          <div className="space-y-4">
            {result.detailed_analysis.map((detail, idx) => (
              <Card key={idx} className="p-5 space-y-3 bg-white hover:border-skin-300 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-skin-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-skin-100 text-skin-800 font-bold text-xs flex items-center justify-center">
                      0{idx + 1}
                    </div>
                    <h4 className="font-semibold text-stone-900 text-base">{detail.name}</h4>
                  </div>

                  <div className="flex items-center gap-2">
                    {detail.source_grounded ? (
                      <Badge variant="success" className="text-[10px]">
                        ✓ Grounded Monograph
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-[10px]">
                        Standard Excipient
                      </Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleAskAIAboutIngredient(detail.name)}
                      icon={<MessageSquareText className="w-3.5 h-3.5" />}
                      className="text-xs"
                    >
                      Ask AI
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-skin-50/60 border border-skin-100 space-y-1">
                    <span className="font-semibold text-stone-700 block">General Role:</span>
                    <p className="text-stone-600 leading-relaxed">{detail.general_role}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-skin-50/60 border border-skin-100 space-y-1">
                    <span className="font-semibold text-stone-700 block">Routine Relevance:</span>
                    <p className="text-stone-600 leading-relaxed">{detail.routine_relevance}</p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-rose-50/50 border border-rose-100 text-xs space-y-1">
                  <span className="font-semibold text-rose-900 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-rose-600" />
                    Sensitivity & Compatibility Considerations:
                  </span>
                  <p className="text-rose-800 leading-relaxed">{detail.sensitivity_considerations}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      <MedicalDisclaimer />
    </div>
  );
};
