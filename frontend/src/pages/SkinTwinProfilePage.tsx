import React, { useEffect, useState } from 'react';
import {
  UserSquare2, Sparkles, Edit3, ShieldCheck, Sun,
  Droplets, Layers, Package, Calendar, Check, AlertTriangle
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { MedicalDisclaimer } from '../components/common/MedicalDisclaimer';
import { skinService, productService, routineService } from '../services';
import { SkinProfile, SkinObservation, Product, Routine } from '../types';

interface SkinTwinProfilePageProps {
  onNavigate: (page: string) => void;
}

export const SkinTwinProfilePage: React.FC<SkinTwinProfilePageProps> = ({ onNavigate }) => {
  const [profile, setProfile] = useState<SkinProfile | null>(null);
  const [history, setHistory] = useState<SkinObservation[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [routine, setRoutine] = useState<Routine | null>(null);
  const [loading, setLoading] = useState(true);

  // Edit Modal State
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editSkinType, setEditSkinType] = useState('combination');
  const [editClimate, setEditClimate] = useState('temperate');
  const [editSensitivities, setEditSensitivities] = useState<string[]>([]);
  const [newSensInput, setNewSensInput] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const [p, h, prods, rout] = await Promise.all([
          skinService.getProfile().catch(() => null),
          skinService.getObservationHistory().catch(() => []),
          productService.getProducts().catch(() => []),
          routineService.getRoutine().catch(() => null),
        ]);
        if (p) {
          setProfile(p);
          setEditSkinType(p.skin_information.skin_type);
          setEditClimate(p.skin_information.climate);
          setEditSensitivities(p.sensitivities || []);
        }
        if (h) setHistory(h);
        if (prods) setProducts(prods);
        if (rout) setRoutine(rout);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleSaveProfile = async () => {
    if (!profile) return;
    try {
      const updated = await skinService.updateProfile({
        skin_information: {
          ...profile.skin_information,
          skin_type: editSkinType as any,
          climate: editClimate,
        },
        sensitivities: editSensitivities,
      });
      setProfile(updated);
      setEditModalOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  const addSensitivity = () => {
    if (newSensInput.trim() && !editSensitivities.includes(newSensInput.trim())) {
      setEditSensitivities([...editSensitivities, newSensInput.trim()]);
      setNewSensInput('');
    }
  };

  const removeSensitivity = (item: string) => {
    setEditSensitivities(editSensitivities.filter(s => s !== item));
  };

  return (
    <div className="space-y-8 animate-in fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="sage">Personalized Representation</Badge>
            <span className="text-xs text-stone-500">ID: ST-TWIN-ACTIVE</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-stone-900">
            My SkinTwin Profile
          </h1>
          <p className="text-xs md:text-sm text-stone-500 mt-0.5">
            Your dynamic digital representation integrating skin observations, sensitivities, and routine context.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setEditModalOpen(true)}
          icon={<Edit3 className="w-4 h-4" />}
        >
          Edit Attributes
        </Button>
      </div>

      {/* Main Grid: Twin Status & Attributes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Core Profile Card */}
        <Card className="p-6 space-y-4 md:col-span-2">
          <div className="flex items-center justify-between pb-3 border-b border-skin-100">
            <h3 className="font-semibold text-stone-900 text-sm flex items-center gap-2">
              <UserSquare2 className="w-4 h-4 text-skin-700" />
              Physiological Baseline & Environment
            </h3>
            <Badge variant="default" className="capitalize">
              {profile?.skin_information.skin_type || 'Combination'} Type
            </Badge>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-3 rounded-xl bg-skin-50/70 border border-skin-100">
              <span className="text-stone-500 block mb-0.5">Primary Skin Type</span>
              <strong className="text-stone-900 capitalize text-sm block">
                {profile?.skin_information.skin_type || 'Combination'}
              </strong>
            </div>

            <div className="p-3 rounded-xl bg-skin-50/70 border border-skin-100">
              <span className="text-stone-500 block mb-0.5">Local Climate</span>
              <strong className="text-stone-900 capitalize text-sm block">
                {profile?.skin_information.climate || 'Temperate'}
              </strong>
            </div>

            <div className="p-3 rounded-xl bg-skin-50/70 border border-skin-100">
              <span className="text-stone-500 block mb-0.5">Sun / UV Exposure</span>
              <strong className="text-stone-900 capitalize text-sm block">
                {profile?.skin_information.sun_exposure_level || 'Moderate'}
              </strong>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <span className="text-xs font-semibold text-stone-700 block">Primary Visible Focus Areas:</span>
            <div className="flex flex-wrap gap-2">
              {(profile?.skin_information.primary_concerns || ['apparent dryness', 'visible redness']).map((c) => (
                <Badge key={c} variant="outline" className="capitalize text-xs">
                  {c}
                </Badge>
              ))}
            </div>
          </div>
        </Card>

        {/* Sensitivities Card */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-skin-100">
            <h3 className="font-semibold text-stone-900 text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-rose-600" />
              Reported Sensitivities
            </h3>
            <span className="text-xs font-semibold text-rose-700">SAFETY-001</span>
          </div>

          <div className="space-y-2">
            {profile?.sensitivities && profile.sensitivities.length > 0 ? (
              profile.sensitivities.map((s) => (
                <div
                  key={s}
                  className="p-2.5 rounded-xl bg-rose-50/70 border border-rose-200 text-xs text-rose-900 flex items-center justify-between font-medium"
                >
                  <span>{s}</span>
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                </div>
              ))
            ) : (
              <p className="text-xs text-stone-400 italic">No sensitivities registered.</p>
            )}
          </div>

          <p className="text-[11px] text-stone-500 leading-relaxed pt-2 border-t border-skin-100">
            SkinTwin automatically intercepts and flags products containing these ingredients in your routine.
          </p>
        </Card>
      </div>

      {/* Observation Timeline */}
      <Card className="p-6 space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-skin-100">
          <div>
            <h3 className="font-semibold text-stone-900 text-base flex items-center gap-2">
              <Calendar className="w-4 h-4 text-skin-600" />
              Longitudinal Observation History
            </h3>
            <span className="text-xs text-stone-500">{history.length} Saved Timeline Observations</span>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={() => onNavigate('skin-analysis')}
            icon={<Sparkles className="w-3.5 h-3.5" />}
          >
            Add New Check-in
          </Button>
        </div>

        <div className="space-y-4">
          {history.map((obs, idx) => (
            <div
              key={obs.id}
              className="p-4 rounded-xl bg-skin-50/50 border border-skin-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-skin-200 overflow-hidden shrink-0 border border-skin-300">
                  <img
                    src={obs.image_url.startsWith('http') ? obs.image_url : `http://localhost:8000${obs.image_url}`}
                    alt="Capture"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-stone-900 text-sm">
                      Check-in #{history.length - idx}
                    </span>
                    <Badge variant="sage" className="text-[10px]">
                      Quality: {obs.quality_score}%
                    </Badge>
                  </div>
                  <span className="text-xs text-stone-500 block mt-0.5">
                    {new Date(obs.created_at).toLocaleDateString(undefined, {
                      year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                    })} • {obs.notes || 'Routine check-in'}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 text-xs">
                {obs.characteristics.slice(0, 3).map((c) => (
                  <span
                    key={c.name}
                    className="px-2.5 py-1 rounded-lg bg-white border border-skin-200 text-stone-700 capitalize font-medium text-[11px]"
                  >
                    {c.name}: {c.observation}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Edit Profile Modal */}
      <Modal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Edit SkinTwin Attributes"
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-stone-700">Primary Skin Type</label>
            <select
              value={editSkinType}
              onChange={(e) => setEditSkinType(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
            >
              <option value="combination">Combination</option>
              <option value="dry">Dry</option>
              <option value="oily">Oily</option>
              <option value="normal">Normal</option>
              <option value="sensitive">Sensitive</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-stone-700">Climate Environment</label>
            <select
              value={editClimate}
              onChange={(e) => setEditClimate(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
            >
              <option value="temperate">Temperate</option>
              <option value="arid_dry">Dry / Arid</option>
              <option value="humid_tropical">Humid / Tropical</option>
              <option value="cold_windy">Cold / Harsh Winter</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-stone-700">Reported Sensitivities</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newSensInput}
                onChange={(e) => setNewSensInput(e.target.value)}
                placeholder="e.g. Salicylic Acid, Fragrance"
                className="flex-1 px-3 py-2 rounded-xl border border-stone-200 text-xs"
              />
              <Button variant="secondary" size="sm" onClick={addSensitivity}>
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {editSensitivities.map((s) => (
                <span
                  key={s}
                  className="px-2 py-1 rounded-lg bg-rose-50 text-rose-800 text-xs border border-rose-200 flex items-center gap-1.5"
                >
                  {s}
                  <button onClick={() => removeSensitivity(s)} className="text-rose-500 hover:text-rose-800">×</button>
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-skin-100">
            <Button variant="outline" size="sm" onClick={() => setEditModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleSaveProfile}>
              Save Attributes
            </Button>
          </div>
        </div>
      </Modal>

      <MedicalDisclaimer />
    </div>
  );
};
