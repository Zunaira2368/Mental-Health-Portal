import { useState, useEffect } from 'react';
import { patientApi, therapistApi } from '../../lib/api';
import { toast } from 'sonner';
import ConfirmDialog from '../../components/ConfirmDialog';
import { Pencil, Trash2, Search, ChevronLeft, ChevronRight, X, Loader2, Users, UserCheck } from 'lucide-react';

function PatientEditModal({ patient, therapists, onSave, onClose }) {
  const [form, setForm] = useState({
    name: patient.name,
    age: patient.age?.toString() || '',
    contact_number: patient.contact_number || '',
    gender: patient.gender || '',
    therapist_id: patient.therapist_id || 0,
    appointment_time: patient.appointment_time ? patient.appointment_time.slice(0, 16) : '',
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await onSave({
      name: form.name,
      age: form.age ? parseInt(form.age) : null,
      contact_number: form.contact_number || null,
      gender: form.gender || null,
      therapist_id: form.therapist_id || null,
      appointment_time: form.appointment_time || null,
    });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md border border-gray-100 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Edit Patient</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-4">
          {[
            { label: 'Full Name', field: 'name', type: 'text' },
            { label: 'Age', field: 'age', type: 'number' },
            { label: 'Contact Number', field: 'contact_number', type: 'text' },
          ].map(({ label, field, type }) => (
            <div key={field}>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
              <input
                type={type}
                value={form[field]}
                onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Gender</label>
            <select value={form.gender} onChange={e => setForm(f => ({ ...f, gender: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option value="">Select</option>
              <option>Male</option><option>Female</option><option>Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Assign Therapist</label>
            <select value={form.therapist_id || ''} onChange={e => setForm(f => ({ ...f, therapist_id: parseInt(e.target.value) || 0 }))}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option value="">None</option>
              {therapists.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Appointment Time</label>
            <input type="datetime-local" value={form.appointment_time}
              onChange={e => setForm(f => ({ ...f, appointment_time: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="flex-1 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 rounded-xl transition-colors">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="flex-1 py-2 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-colors flex items-center justify-center gap-2">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}Save
          </button>
        </div>
      </div>
    </div>
  );
}

function TherapistEditModal({ therapist, onSave, onClose }) {
  const [form, setForm] = useState({
    name: therapist.name, age: therapist.age?.toString() || '',
    contact_number: therapist.contact_number || '', gender: therapist.gender || '', qualification: therapist.qualification || '',
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await onSave({ name: form.name, age: form.age ? parseInt(form.age) : null, contact_number: form.contact_number || null, gender: form.gender || null, qualification: form.qualification || null });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md border border-gray-100 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Edit Therapist</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
        </div>
        <div className="space-y-4">
          {[{ label: 'Full Name', field: 'name', type: 'text' }, { label: 'Age', field: 'age', type: 'number' }, { label: 'Contact Number', field: 'contact_number', type: 'text' }, { label: 'Qualification', field: 'qualification', type: 'text' }].map(({ label, field, type }) => (
            <div key={field}>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
              <input type={type} value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Gender</label>
            <select value={form.gender} onChange={e => setForm(f => ({ ...f, gender: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option value="">Select</option><option>Male</option><option>Female</option><option>Other</option>
            </select>
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="flex-1 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 rounded-xl transition-colors">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="flex-1 py-2 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-colors flex items-center justify-center gap-2">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}Save
          </button>
        </div>
      </div>
    </div>
  );
}

const PAGE_SIZE = 8;

export default function UsersPage() {
  const [tab, setTab] = useState('patients');
  const [patients, setPatients] = useState([]);
  const [therapists, setTherapists] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [editPatient, setEditPatient] = useState(null);
  const [editTherapist, setEditTherapist] = useState(null);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [patientsData, therapistsData] = await Promise.all([
        patientApi.getAll(),
        therapistApi.getAll(),
      ]);

      // Get therapist info for each patient
      const patientsWithTherapist = await Promise.all(
        patientsData.map(async (p) => {
          if (p.therapist_id) {
            try {
              const therapist = await therapistApi.getById(p.therapist_id);
              return { ...p, therapist };
            } catch {
              return p;
            }
          }
          return p;
        })
      );

      const therapistsWithCount = therapistsData.map(t => ({
        ...t,
        patientCount: patientsData.filter(p => p.therapist_id === t.id).length,
      }));

      setPatients(patientsWithTherapist);
      setTherapists(therapistsWithCount);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePatient = async () => {
    if (!deleteTarget) return;
    try {
      await patientApi.delete(deleteTarget.id);
      toast.success('Patient deleted');
      setDeleteTarget(null);
      loadData();
    } catch {
      toast.error('Failed to delete patient');
    }
  };

  const handleDeleteTherapist = async () => {
    if (!deleteTarget) return;
    try {
      await therapistApi.delete(deleteTarget.id);
      toast.success('Therapist deleted');
      setDeleteTarget(null);
      loadData();
    } catch {
      toast.error('Failed to delete therapist');
    }
  };

  const handleSavePatient = async (updated) => {
    if (!editPatient) return;
    try {
      await patientApi.update(editPatient.id, updated);
      toast.success('Patient updated');
      setEditPatient(null);
      loadData();
    } catch {
      toast.error('Failed to update patient');
    }
  };

  const handleSaveTherapist = async (updated) => {
    if (!editTherapist) return;
    try {
      await therapistApi.update(editTherapist.id, updated);
      toast.success('Therapist updated');
      setEditTherapist(null);
      loadData();
    } catch {
      toast.error('Failed to update therapist');
    }
  };

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.email.toLowerCase().includes(search.toLowerCase()) ||
    (p.contact_number || '').includes(search)
  );

  const filteredTherapists = therapists.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.email.toLowerCase().includes(search.toLowerCase()) ||
    (t.contact_number || '').includes(search)
  );

  const currentData = tab === 'patients' ? filteredPatients : filteredTherapists;
  const totalPages = Math.ceil(currentData.length / PAGE_SIZE);
  const paginatedPatients = filteredPatients.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const paginatedTherapists = filteredTherapists.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleTabChange = (t) => { setTab(t); setPage(1); setSearch(''); };

  return (
    <div className="p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden bg-white dark:bg-gray-800 w-fit">
          <button onClick={() => handleTabChange('patients')}
            className={`flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-colors ${tab === 'patients' ? 'bg-teal-600 text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
            <Users className="w-4 h-4" />Patients ({patients.length})
          </button>
          <button onClick={() => handleTabChange('therapists')}
            className={`flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-colors ${tab === 'therapists' ? 'bg-teal-600 text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
            <UserCheck className="w-4 h-4" />Therapists ({therapists.length})
          </button>
        </div>
        <div className="flex items-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 gap-2">
          <Search className="w-4 h-4 text-gray-400" />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder={`Search ${tab}...`}
            className="bg-transparent text-sm text-gray-600 dark:text-gray-300 outline-none w-48 placeholder-gray-400" />
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : tab === 'patients' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
                  {['Name', 'Email', 'Contact', 'Assigned Therapist', 'Appointment', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-semibold text-gray-600 dark:text-gray-400 text-xs uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-700/50">
                {paginatedPatients.length === 0 ? (
                  <tr><td colSpan={6} className="text-center py-12 text-gray-400">No patients found</td></tr>
                ) : paginatedPatients.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 font-semibold text-xs">
                          {p.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{p.name}</div>
                          <div className="text-xs text-gray-400">{p.gender} {p.age ? `- ${p.age}yr` : ''}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{p.email}</td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{p.contact_number || '-'}</td>
                    <td className="px-4 py-3">
                      {p.therapist ? (
                        <span className="inline-flex items-center px-2.5 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg text-xs font-medium">
                          {p.therapist.name}
                        </span>
                      ) : <span className="text-gray-400 text-xs">Unassigned</span>}
                    </td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400 text-xs">
                      {p.appointment_time ? new Date(p.appointment_time).toLocaleString() : '-'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => setEditPatient(p)} className="p-1.5 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => setDeleteTarget({ id: p.id, type: 'patients', name: p.name })}
                          className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
                  {['Name', 'Email', 'Contact', 'Qualification', 'Patients', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-semibold text-gray-600 dark:text-gray-400 text-xs uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-700/50">
                {paginatedTherapists.length === 0 ? (
                  <tr><td colSpan={6} className="text-center py-12 text-gray-400">No therapists found</td></tr>
                ) : paginatedTherapists.map(t => (
                  <tr key={t.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 font-semibold text-xs">
                          {t.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{t.name}</div>
                          <div className="text-xs text-gray-400">{t.gender} {t.age ? `- ${t.age}yr` : ''}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{t.email}</td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{t.contact_number || '-'}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2.5 py-1 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg text-xs font-medium">
                        {t.qualification || 'N/A'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2.5 py-1 bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-lg text-xs font-medium">
                        {t.patientCount} patient{t.patientCount !== 1 ? 's' : ''}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => setEditTherapist(t)} className="p-1.5 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => setDeleteTarget({ id: t.id, type: 'therapists', name: t.name })}
                          className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100 dark:border-gray-700">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Page {page} of {totalPages} ({currentData.length} total)
            </span>
            <div className="flex gap-2">
              <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
                className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-40 transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}
                className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-40 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        title={`Delete ${deleteTarget?.type === 'patients' ? 'Patient' : 'Therapist'}`}
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        onConfirm={deleteTarget?.type === 'patients' ? handleDeletePatient : handleDeleteTherapist}
        onCancel={() => setDeleteTarget(null)}
      />
      {editPatient && (
        <PatientEditModal
          patient={editPatient}
          therapists={therapists}
          onSave={handleSavePatient}
          onClose={() => setEditPatient(null)}
        />
      )}
      {editTherapist && (
        <TherapistEditModal
          therapist={editTherapist}
          onSave={handleSaveTherapist}
          onClose={() => setEditTherapist(null)}
        />
      )}
    </div>
  );
}
