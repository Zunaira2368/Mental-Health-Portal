import { useState, useEffect } from 'react';
import { therapistApi, patientApi, generatePassword } from '../../lib/api';
import { toast } from 'sonner';
import { UserPlus, Loader2, Copy, Check } from 'lucide-react';

export default function AddPatient() {
  const [therapists, setTherapists] = useState([]);
  const [therapistSearch, setTherapistSearch] = useState('');
  const [showTherapistDropdown, setShowTherapistDropdown] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [generatedCreds, setGeneratedCreds] = useState(null);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', age: '', contact_number: '', gender: '',
    therapist_id: 0, appointment_time: '',
  });

  useEffect(() => {
    therapistApi.getAll().then(setTherapists).catch(() => {});
  }, []);

  const therapistList = Array.isArray(therapists) ? therapists : [];
  const searchText = String(therapistSearch || '').toLowerCase();

  const filteredTherapists = therapistList.filter((t) => {
    const name = String(t?.name || '').toLowerCase();
    const email = String(t?.email || '').toLowerCase();
    return name.includes(searchText) || email.includes(searchText);
  });

  const selectedTherapist = therapistList.find((t) => String(t?.id) === String(form.therapist_id));
  const therapistInputValue = selectedTherapist?.name || therapistSearch || '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.gender) {
      toast.error('Name and gender are required');
      return;
    }
    if (!form.email) {
      toast.error('Email is required');
      return;
    }

    setSubmitting(true);
    try {
      const genPassword = generatePassword();

      const therapistId = form.therapist_id && String(form.therapist_id).trim() !== '0' && String(form.therapist_id).trim() !== ''
        ? Number(form.therapist_id)
        : undefined;

      await patientApi.create({
        name: form.name.trim(),
        email: form.email.trim(),
        password: genPassword,
        age: form.age ? parseInt(form.age, 10) : undefined,
        contact_number: form.contact_number?.trim() || undefined,
        gender: form.gender,
        therapist_id: therapistId,
        appointment_time: form.appointment_time || undefined,
        must_change_password: true,
      });

      setGeneratedCreds({ email: form.email, password: genPassword });
      setForm({ name: '', email: '', age: '', contact_number: '', gender: '', therapist_id: 0, appointment_time: '' });
      setTherapistSearch('');
      toast.success('Patient added successfully!');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to add patient');
    } finally {
      setSubmitting(false);
    }
  };

  const copyCreds = () => {
    if (!generatedCreds) return;
    navigator.clipboard.writeText(`Email: ${generatedCreds.email}\nPassword: ${generatedCreds.password}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success('Credentials copied!');
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/30 rounded-xl flex items-center justify-center">
          <UserPlus className="w-5 h-5 text-teal-600 dark:text-teal-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Add New Patient</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Fill in the details to register a patient</p>
        </div>
      </div>

      {/* Generated Credentials */}
      {generatedCreds && (
        <div className="mb-6 bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-800 rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-teal-800 dark:text-teal-300 mb-3">Patient Login Credentials Generated</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-teal-600 dark:text-teal-400">Email:</span>
              <span className="font-mono text-gray-900 dark:text-white">{generatedCreds.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-teal-600 dark:text-teal-400">Password:</span>
              <span className="font-mono text-gray-900 dark:text-white">{generatedCreds.password}</span>
            </div>
          </div>
          <button
            onClick={copyCreds}
            className="mt-3 flex items-center gap-2 text-xs px-3 py-1.5 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied!' : 'Copy Credentials'}
          </button>
        </div>
      )}

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Full Name *</label>
              <input
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                placeholder="Enter patient's full name"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email *</label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                placeholder="Enter patient's email address"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Age</label>
              <input
                type="number"
                value={form.age}
                onChange={e => setForm(f => ({ ...f, age: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                placeholder="Age"
                min={1} max={120}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Contact Number</label>
              <input
                value={form.contact_number}
                onChange={e => setForm(f => ({ ...f, contact_number: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                placeholder="+1 (555) 000-0000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Gender *</label>
              <select
                value={form.gender}
                onChange={e => setForm(f => ({ ...f, gender: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                required
              >
                <option value="">Select gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Appointment Time</label>
              <input
                type="datetime-local"
                value={form.appointment_time}
                onChange={e => setForm(f => ({ ...f, appointment_time: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
              />
            </div>

            <div className="sm:col-span-2 relative">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Assign Therapist</label>
              <input
                value={therapistInputValue}
                onChange={(e) => {
                  setTherapistSearch(e.target.value);
                  setForm((f) => ({ ...f, therapist_id: 0 }));
                  setShowTherapistDropdown(true);
                }}
                onFocus={() => setShowTherapistDropdown(true)}
                onBlur={() => setTimeout(() => setShowTherapistDropdown(false), 120)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                placeholder="Search therapist..."
              />
              {showTherapistDropdown && filteredTherapists.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl shadow-lg max-h-48 overflow-y-auto">
                  {filteredTherapists.map((t) => (
                    <button
                      key={t?.id ?? `${t?.name || 'therapist'}-${Math.random()}`}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setForm((f) => ({ ...f, therapist_id: String(t?.id ?? '') }));
                        setTherapistSearch(String(t?.name || ''));
                        setShowTherapistDropdown(false);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-colors"
                    >
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{t?.name || 'Unnamed therapist'}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{t?.qualification || t?.specialization || 'Therapist'} - {t?.email || 'No email'}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
          >
            {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <UserPlus className="w-5 h-5" />}
            {submitting ? 'Adding Patient...' : 'Add Patient'}
          </button>
        </form>
      </div>
    </div>
  );
}
