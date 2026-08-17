import React, { useState } from 'react';
import {
  Lock, Download, Trash2, ShieldAlert, CheckCircle2,
  AlertTriangle, ArrowRight, UserX
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { MedicalDisclaimer } from '../components/common/MedicalDisclaimer';
import { privacyService, authService } from '../services';

interface PrivacyPageProps {
  onNavigate: (page: string) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigate }) => {
  const [exporting, setExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [deleteImagesModal, setDeleteImagesModal] = useState(false);
  const [deleteAccountModal, setDeleteAccountModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handleExportData = async () => {
    setExporting(true);
    try {
      const data = await privacyService.exportData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `SkinTwin_Export_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 4000);
    } catch (err) {
      console.error(err);
    } finally {
      setExporting(false);
    }
  };

  const handleDeleteObservations = async () => {
    setDeleting(true);
    try {
      const res = await privacyService.deleteAllObservations();
      setStatusMessage(res.message);
      setDeleteImagesModal(false);
    } catch (err) {
      console.error(err);
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    try {
      await privacyService.deleteAccount();
      authService.logout();
      onNavigate('landing');
    } catch (err) {
      console.error(err);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Badge variant="sage">Data Rights & Protection</Badge>
          <span className="text-xs text-stone-500">100% User Owned</span>
        </div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-stone-900">
          Privacy & Your Data
        </h1>
        <p className="text-xs md:text-sm text-stone-500 mt-0.5">
          Manage your data retention, export complete digital twin history, or permanently erase records.
        </p>
      </div>

      {statusMessage && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Export Data */}
        <Card className="p-6 space-y-4 flex flex-col justify-between bg-white">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-skin-100 text-skin-800 flex items-center justify-center">
              <Download className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-stone-900 text-base">Export SkinTwin Data</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Download your complete digital twin portfolio as a structured JSON file, including observation logs, routines, products, and AI review histories.
            </p>
          </div>

          <div className="pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportData}
              loading={exporting}
              icon={<Download className="w-4 h-4" />}
            >
              {exportSuccess ? 'Downloaded Export JSON' : 'Export JSON Data'}
            </Button>
          </div>
        </Card>

        {/* Delete Observations */}
        <Card className="p-6 space-y-4 flex flex-col justify-between bg-white border-amber-200">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center">
              <Trash2 className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-stone-900 text-base">Erase Observation Images</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Permanently delete all captured skin photos and visual timeline checkpoints while preserving your basic profile and product shelf.
            </p>
          </div>

          <div className="pt-2">
            <Button
              variant="outline"
              size="sm"
              className="text-amber-800 border-amber-300 hover:bg-amber-50"
              onClick={() => setDeleteImagesModal(true)}
              icon={<Trash2 className="w-4 h-4" />}
            >
              Delete Observation Photos
            </Button>
          </div>
        </Card>
      </div>

      {/* Danger Zone */}
      <Card className="p-6 md:p-8 space-y-4 border-rose-200 bg-rose-50/20">
        <div className="flex items-center gap-2.5 text-rose-900">
          <AlertTriangle className="w-5 h-5 text-rose-600" />
          <h3 className="font-semibold text-base">Permanent Account & Twin Deletion</h3>
        </div>
        <p className="text-xs text-rose-800 leading-relaxed max-w-2xl">
          Permanently erase your entire SkinTwin AI account, physiological profile, product shelf, routines, observation photos, and AI chats. This action is irreversible.
        </p>
        <Button
          variant="danger"
          size="sm"
          onClick={() => setDeleteAccountModal(true)}
          icon={<UserX className="w-4 h-4" />}
        >
          Delete Account & All Data
        </Button>
      </Card>

      {/* Delete Observations Modal */}
      <Modal
        isOpen={deleteImagesModal}
        onClose={() => setDeleteImagesModal(false)}
        title="Confirm Photo Deletion"
      >
        <div className="space-y-4">
          <p className="text-xs text-stone-600 leading-relaxed">
            Are you sure you want to permanently delete all skin observation images and check-in timeline records?
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" size="sm" onClick={() => setDeleteImagesModal(false)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={handleDeleteObservations} loading={deleting}>
              Confirm Delete
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Account Modal */}
      <Modal
        isOpen={deleteAccountModal}
        onClose={() => setDeleteAccountModal(false)}
        title="Permanently Delete SkinTwin Account"
      >
        <div className="space-y-4">
          <p className="text-xs text-rose-800 leading-relaxed font-medium">
            Warning: This will immediately delete your account credentials, skin profile, routine configurations, and observation timeline.
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" size="sm" onClick={() => setDeleteAccountModal(false)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={handleDeleteAccount} loading={deleting}>
              Permanently Delete Everything
            </Button>
          </div>
        </div>
      </Modal>

      <MedicalDisclaimer />
    </div>
  );
};
