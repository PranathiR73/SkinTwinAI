import React, { useEffect, useState } from 'react';
import {
  Layers, Sun, Moon, Plus, Trash2, ArrowUp, ArrowDown,
  Sparkles, Check, Package, Edit2, ShieldAlert
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { MedicalDisclaimer } from '../components/common/MedicalDisclaimer';
import { routineService, productService } from '../services';
import { Routine, RoutineStep, Product } from '../types';

interface RoutinePageProps {
  onNavigate: (page: string) => void;
}

export const RoutinePage: React.FC<RoutinePageProps> = ({ onNavigate }) => {
  const [routine, setRoutine] = useState<Routine | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<'morning' | 'night'>('morning');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Add/Edit Step Modal
  const [stepModalOpen, setStepModalOpen] = useState(false);
  const [stepName, setStepName] = useState('');
  const [selectedProductId, setSelectedProductId] = useState('');
  const [stepCategory, setStepCategory] = useState('Cleanser');
  const [stepInstructions, setStepInstructions] = useState('');
  const [stepFrequency, setStepFrequency] = useState('daily');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  useEffect(() => {
    async function loadRoutine() {
      try {
        const [r, p] = await Promise.all([
          routineService.getRoutine().catch(() => null),
          productService.getProducts().catch(() => []),
        ]);
        if (r) setRoutine(r);
        if (p) setProducts(p);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadRoutine();
  }, []);

  const handleSaveRoutine = async (updatedMorning: RoutineStep[], updatedNight: RoutineStep[]) => {
    setSaving(true);
    try {
      const res = await routineService.saveRoutine({
        morning: updatedMorning,
        night: updatedNight,
      });
      setRoutine(res);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const moveStep = (index: number, direction: 'up' | 'down') => {
    if (!routine) return;
    const currentList = activeTab === 'morning' ? [...routine.morning] : [...routine.night];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= currentList.length) return;

    const temp = currentList[index];
    currentList[index] = currentList[targetIndex];
    currentList[targetIndex] = temp;

    // re-number steps
    currentList.forEach((s, idx) => s.step_number = idx + 1);

    if (activeTab === 'morning') {
      handleSaveRoutine(currentList, routine.night);
    } else {
      handleSaveRoutine(routine.morning, currentList);
    }
  };

  const deleteStep = (index: number) => {
    if (!routine) return;
    const currentList = activeTab === 'morning' ? [...routine.morning] : [...routine.night];
    currentList.splice(index, 1);
    currentList.forEach((s, idx) => s.step_number = idx + 1);

    if (activeTab === 'morning') {
      handleSaveRoutine(currentList, routine.night);
    } else {
      handleSaveRoutine(routine.morning, currentList);
    }
  };

  const openAddStepModal = () => {
    setEditingIndex(null);
    setStepName('');
    setSelectedProductId('');
    setStepCategory(activeTab === 'morning' ? 'Cleanser' : 'Cleanser');
    setStepInstructions('');
    setStepFrequency('daily');
    setStepModalOpen(true);
  };

  const handleSaveStepModal = () => {
    if (!routine || !stepName.trim()) return;
    const currentList = activeTab === 'morning' ? [...routine.morning] : [...routine.night];

    const prod = products.find(p => p.id === selectedProductId);

    const newStep: RoutineStep = {
      step_number: editingIndex !== null ? editingIndex + 1 : currentList.length + 1,
      step_name: stepName.trim(),
      product_id: selectedProductId || undefined,
      product_name: prod ? `${prod.name} (${prod.brand})` : stepName.trim(),
      category: stepCategory,
      instructions: stepInstructions,
      frequency: stepFrequency,
    };

    if (editingIndex !== null) {
      currentList[editingIndex] = newStep;
    } else {
      currentList.push(newStep);
    }

    currentList.forEach((s, idx) => s.step_number = idx + 1);

    if (activeTab === 'morning') {
      handleSaveRoutine(currentList, routine.night);
    } else {
      handleSaveRoutine(routine.morning, currentList);
    }
    setStepModalOpen(false);
  };

  const stepsToDisplay = activeTab === 'morning' ? (routine?.morning || []) : (routine?.night || []);

  return (
    <div className="space-y-8 animate-in fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="sage">Routine Architecture</Badge>
            <span className="text-xs text-stone-500">AM / PM Synchronization</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-stone-900">
            Daily Skincare Routine
          </h1>
          <p className="text-xs md:text-sm text-stone-500 mt-0.5">
            Organize daily steps, assign shelf products, and maintain optimal layering order.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="primary"
            size="sm"
            onClick={() => onNavigate('routine-review')}
            icon={<Sparkles className="w-4 h-4" />}
          >
            AI Routine Review
          </Button>
        </div>
      </div>

      {/* AM / PM Tabs */}
      <div className="flex items-center justify-between border-b border-skin-200">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('morning')}
            className={`pb-3 px-4 text-sm font-semibold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
              activeTab === 'morning'
                ? 'border-skin-700 text-stone-900'
                : 'border-transparent text-stone-400 hover:text-stone-700'
            }`}
          >
            <Sun className="w-4 h-4 text-amber-500" />
            <span>Morning Routine ({routine?.morning?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab('night')}
            className={`pb-3 px-4 text-sm font-semibold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
              activeTab === 'night'
                ? 'border-skin-700 text-stone-900'
                : 'border-transparent text-stone-400 hover:text-stone-700'
            }`}
          >
            <Moon className="w-4 h-4 text-indigo-500" />
            <span>Night Routine ({routine?.night?.length || 0})</span>
          </button>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={openAddStepModal}
          icon={<Plus className="w-3.5 h-3.5" />}
        >
          Add Step
        </Button>
      </div>

      {/* Routine Steps List */}
      <div className="space-y-3">
        {stepsToDisplay.length > 0 ? (
          stepsToDisplay.map((step, idx) => (
            <Card
              key={idx}
              className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white hover:border-skin-300 transition-all"
            >
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-skin-100 text-skin-800 flex items-center justify-center font-bold text-sm shrink-0">
                  0{step.step_number}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-stone-900 text-sm">{step.step_name}</h4>
                    <Badge variant="outline" className="text-[10px]">
                      {step.category || 'Step'}
                    </Badge>
                    {step.frequency && (
                      <span className="text-[11px] text-stone-400 font-medium capitalize">
                        • {step.frequency.replace('_', ' ')}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-skin-700 font-medium mt-0.5">
                    Product: {step.product_name || 'Generic step'}
                  </p>
                  {step.instructions && (
                    <p className="text-xs text-stone-500 mt-1 italic">
                      "{step.instructions}"
                    </p>
                  )}
                </div>
              </div>

              {/* Step Controls */}
              <div className="flex items-center gap-1.5 self-end sm:self-center">
                <button
                  disabled={idx === 0}
                  onClick={() => moveStep(idx, 'up')}
                  className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-skin-100 disabled:opacity-30 cursor-pointer"
                  title="Move Up"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  disabled={idx === stepsToDisplay.length - 1}
                  onClick={() => moveStep(idx, 'down')}
                  className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-skin-100 disabled:opacity-30 cursor-pointer"
                  title="Move Down"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteStep(idx)}
                  className="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 cursor-pointer ml-1"
                  title="Delete Step"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </Card>
          ))
        ) : (
          <Card className="p-8 text-center space-y-3">
            <p className="text-sm text-stone-400">No steps defined for {activeTab} routine.</p>
            <Button variant="outline" size="sm" onClick={openAddStepModal}>
              Add First {activeTab === 'morning' ? 'Morning' : 'Night'} Step
            </Button>
          </Card>
        )}
      </div>

      {/* Add / Edit Step Modal */}
      <Modal
        isOpen={stepModalOpen}
        onClose={() => setStepModalOpen(false)}
        title={editingIndex !== null ? 'Edit Step' : `Add ${activeTab === 'morning' ? 'Morning' : 'Night'} Step`}
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-stone-700">Step Name / Role</label>
            <input
              type="text"
              required
              value={stepName}
              onChange={(e) => setStepName(e.target.value)}
              placeholder="e.g. Gentle Hydrating Cleanser"
              className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-stone-700">Select Shelf Product (Optional)</label>
            <select
              value={selectedProductId}
              onChange={(e) => {
                setSelectedProductId(e.target.value);
                const p = products.find(prod => prod.id === e.target.value);
                if (p) {
                  setStepName(p.name);
                  setStepCategory(p.category);
                }
              }}
              className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm"
            >
              <option value="">-- No specific shelf product assigned --</option>
              {products.map(p => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.brand}) - {p.category}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-stone-700">Category</label>
              <select
                value={stepCategory}
                onChange={(e) => setStepCategory(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm"
              >
                <option value="Cleanser">Cleanser</option>
                <option value="Toner">Toner</option>
                <option value="Serum">Serum</option>
                <option value="Treatment">Treatment</option>
                <option value="Moisturizer">Moisturizer</option>
                <option value="Sunscreen">Sunscreen</option>
                <option value="Exfoliant">Exfoliant</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-stone-700">Frequency</label>
              <select
                value={stepFrequency}
                onChange={(e) => setStepFrequency(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm"
              >
                <option value="daily">Daily</option>
                <option value="alternate_days">Alternate Days</option>
                <option value="2-3x_week">2-3 times/week</option>
                <option value="weekly">Weekly</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-stone-700">Application Instructions</label>
            <input
              type="text"
              value={stepInstructions}
              onChange={(e) => setStepInstructions(e.target.value)}
              placeholder="e.g. Apply 3-4 drops to damp skin, gently press in"
              className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm"
            />
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-skin-100">
            <Button variant="outline" size="sm" onClick={() => setStepModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleSaveStepModal}>
              Save Step
            </Button>
          </div>
        </div>
      </Modal>

      <MedicalDisclaimer />
    </div>
  );
};
