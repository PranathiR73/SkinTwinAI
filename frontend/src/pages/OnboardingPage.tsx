import React, { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, Check, ShieldCheck, Sun, Droplets, AlertTriangle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { skinService } from '../services';

interface OnboardingPageProps {
  onNavigate: (page: string) => void;
}

export const OnboardingPage: React.FC<OnboardingPageProps> = ({ onNavigate }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form states
  const [skinType, setSkinType] = useState<'dry' | 'oily' | 'combination' | 'normal' | 'sensitive'>('combination');
  const [concerns, setConcerns] = useState<string[]>(['apparent dryness', 'visible redness']);
  const [climate, setClimate] = useState('temperate');
  const [sunExposure, setSunExposure] = useState('moderate');
  const [makeupFreq, setMakeupFreq] = useState('occasional');
  const [sensitivities, setSensitivities] = useState<string[]>(['Synthetic Fragrance']);
  const [complexity, setComplexity] = useState<'minimal' | 'balanced' | 'comprehensive'>('balanced');
  const [fragranceFree, setFragranceFree] = useState(true);

  const toggleConcern = (item: string) => {
    setConcerns(prev => prev.includes(item) ? prev.filter(c => c !== item) : [...prev, item]);
  };

  const toggleSensitivity = (item: string) => {
    setSensitivities(prev => prev.includes(item) ? prev.filter(s => s !== item) : [...prev, item]);
  };

  const handleFinish = async () => {
    setLoading(true);
    try {
      await skinService.updateProfile({
        skin_information: {
          skin_type: skinType,
          primary_concerns: concerns,
          climate,
          sun_exposure_level: sunExposure,
          makeup_frequency: makeupFreq,
        },
        preferences: {
          routine_complexity: complexity,
          explanation_style: 'detailed',
          fragrance_free_only: fragranceFree,
          vegan_only: false,
        },
        sensitivities,
      });
      onNavigate('dashboard');
    } catch (err) {
      console.error(err);
      onNavigate('dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 space-y-6">
      <div className="text-center space-y-2">
        <Badge variant="sage">Digital Twin Calibration</Badge>
        <h1 className="font-display text-3xl font-bold text-stone-900">
          Personalize Your SkinTwin
        </h1>
        <p className="text-xs sm:text-sm text-stone-500">
          Step {step} of 4 • Help AI tailor routine intelligence to your unique skin context
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-skin-100 h-1.5 rounded-full overflow-hidden max-w-xs mx-auto mt-4">
          <div
            className="bg-skin-600 h-full transition-all duration-300 rounded-full"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      <Card className="p-6 md:p-8 space-y-6">
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <h3 className="font-semibold text-stone-900 text-lg mb-1">
                What is your primary skin type?
              </h3>
              <p className="text-xs text-stone-500">How does your skin typically feel a few hours after washing?</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { id: 'combination', label: 'Combination', desc: 'Oily T-zone, normal cheeks' },
                { id: 'dry', label: 'Dry', desc: 'Feels tight or flaky' },
                { id: 'oily', label: 'Oily', desc: 'Excess shine throughout' },
                { id: 'normal', label: 'Balanced', desc: 'Even and comfortable' },
                { id: 'sensitive', label: 'Sensitive', desc: 'Easily flushed or reactive' },
              ].map((t) => (
                <div
                  key={t.id}
                  onClick={() => setSkinType(t.id as any)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                    skinType === t.id
                      ? 'border-skin-600 bg-skin-50/80 shadow-sm ring-1 ring-skin-600'
                      : 'border-stone-200 hover:border-skin-300 hover:bg-stone-50'
                  }`}
                >
                  <span className="font-semibold text-xs sm:text-sm block text-stone-900">{t.label}</span>
                  <span className="text-[11px] text-stone-500 block mt-0.5">{t.desc}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <h4 className="font-semibold text-stone-900 text-sm mb-2">Visible Skin Focus Areas:</h4>
              <div className="flex flex-wrap gap-2">
                {[
                  'apparent dryness', 'visible redness', 'mild blemishes',
                  'texture unevenness', 'pore congestion', 'dullness / radiance'
                ].map((concern) => (
                  <button
                    key={concern}
                    type="button"
                    onClick={() => toggleConcern(concern)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                      concerns.includes(concern)
                        ? 'bg-skin-700 text-white border-skin-700'
                        : 'bg-white text-stone-700 border-stone-200 hover:border-skin-300'
                    }`}
                  >
                    {concerns.includes(concern) && '✓ '}
                    {concern}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <h3 className="font-semibold text-stone-900 text-lg mb-1">
                Environment & Lifestyle Factors
              </h3>
              <p className="text-xs text-stone-500">External factors influence skin barrier hydration and UV exposure.</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-700">Dominant Local Climate</label>
                <select
                  value={climate}
                  onChange={(e) => setClimate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-sm"
                >
                  <option value="temperate">Temperate / Moderate</option>
                  <option value="arid_dry">Dry / Arid (Low Humidity)</option>
                  <option value="humid_tropical">Humid / Tropical</option>
                  <option value="cold_windy">Cold / Harsh Winter</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-700">Daily Sun & UV Exposure</label>
                <select
                  value={sunExposure}
                  onChange={(e) => setSunExposure(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-sm"
                >
                  <option value="low">Mostly Indoors (Low)</option>
                  <option value="moderate">Moderate (1-2 hrs commute/outdoors)</option>
                  <option value="high">High Outdoor Activity (3+ hrs)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-700">Makeup / Sunscreen Frequency</label>
                <select
                  value={makeupFreq}
                  onChange={(e) => setMakeupFreq(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-sm"
                >
                  <option value="daily">Daily Wear (Requires PM double cleansing)</option>
                  <option value="occasional">Occasional (2-3 times/week)</option>
                  <option value="rare">Rarely or None</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <h3 className="font-semibold text-stone-900 text-lg mb-1">
                Reported Sensitivities & Allergens
              </h3>
              <p className="text-xs text-stone-500">
                SkinTwin's Safety Engine (SAFETY-001) will cross-check all routine steps and product labels against these items.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                'Synthetic Fragrance',
                'High-Strength Essential Oils',
                'Salicylates / Aspirin derivatives',
                'Niacinamide (High concentrations)',
                'Sulfates (SLS / SLES)',
                'Drying Alcohol (Alcohol Denat)',
                'Chemical UV Filters (Oxybenzone/Avobenzone)'
              ].map((sens) => (
                <div
                  key={sens}
                  onClick={() => toggleSensitivity(sens)}
                  className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between text-xs transition-all ${
                    sensitivities.includes(sens)
                      ? 'border-rose-300 bg-rose-50/60 text-rose-900 font-medium'
                      : 'border-stone-200 hover:border-stone-300 text-stone-700 bg-white'
                  }`}
                >
                  <span>{sens}</span>
                  {sensitivities.includes(sens) && <AlertTriangle className="w-4 h-4 text-rose-500" />}
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <h3 className="font-semibold text-stone-900 text-lg mb-1">
                Routine Complexity & AI Preferences
              </h3>
              <p className="text-xs text-stone-500">How would you like SkinTwin AI to structure your routines?</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'minimal', label: 'Minimalist (2-3 steps)', desc: 'Cleanser, Moisturizer, Sunscreen' },
                { id: 'balanced', label: 'Balanced (3-4 steps)', desc: 'Cleanser, Targeted Serum, Cream, SPF' },
                { id: 'comprehensive', label: 'Comprehensive (5+ steps)', desc: 'Toner, Actives, Essences, Creams, SPF' }
              ].map((c) => (
                <div
                  key={c.id}
                  onClick={() => setComplexity(c.id as any)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                    complexity === c.id
                      ? 'border-skin-600 bg-skin-50/80 shadow-sm ring-1 ring-skin-600'
                      : 'border-stone-200 hover:border-skin-300 hover:bg-stone-50'
                  }`}
                >
                  <span className="font-semibold text-xs sm:text-sm block text-stone-900">{c.label}</span>
                  <span className="text-[11px] text-stone-500 block mt-0.5">{c.desc}</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-sage-50/70 border border-sage-200/80 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5 text-sage-900">
                <ShieldCheck className="w-4 h-4 text-sage-700" />
                <span>Enforce 100% Fragrance-Free recommendations</span>
              </div>
              <input
                type="checkbox"
                checked={fragranceFree}
                onChange={(e) => setFragranceFree(e.target.checked)}
                className="w-4 h-4 rounded text-skin-600 focus:ring-skin-500 cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-skin-100">
          {step > 1 ? (
            <Button
              variant="outline"
              size="md"
              onClick={() => setStep(step - 1)}
              icon={<ArrowLeft className="w-4 h-4" />}
            >
              Back
            </Button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <Button
              variant="primary"
              size="md"
              onClick={() => setStep(step + 1)}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Next Step
            </Button>
          ) : (
            <Button
              variant="primary"
              size="lg"
              onClick={handleFinish}
              loading={loading}
              icon={<Sparkles className="w-4 h-4" />}
            >
              Complete Calibration
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};
