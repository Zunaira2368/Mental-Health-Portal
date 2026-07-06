import { useState, useEffect } from 'react';
import { patientApi, therapistApi, generatePassword } from '../../lib/api';
import { toast } from 'sonner';
import { UserCheck, Loader2, Copy, Check } from 'lucide-react';

export default function AddTherapist() {
  const [patients, setPatients] = useState([]);
  const [patientSearch, setPatientSearch] = useState('');
  const [showPatientDropdown, setShowPatientDropdown] = useState(false);
  const [selectedPatients, setSelectedPatients] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [generatedCreds, setGeneratedCreds] = useState(null);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', age: '', contact_number: '', gender: '', qualification: '',
  });

  useEffect(() => {
    patientApi.getAll().then(setPatients).catch(() => {});
  }, []);

  const filteredPatients = patients.filter(p =>
    (p.name.toLowerCase().includes(patientSearch.toLowerCase()) ||
      p.email.toLowerCase().includes(patientSearch.toLowerCase())) &&
    !selectedPatients.includes(p.id)
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.gender || !form.qualification) {
      toast.error('Name, gender, and qualification are required');
      return;
    }
    if (!form.email) {
      toast.error('Email is required');
      return;
    }

    setSubmitting(true);
    try {
      const genPassword = generatePassword();

      const newTherapist = await therapistApi.create({
        name: form.name,
        email: form.email,
        password: genPassword,
        age: form.age ? parseInt(form.age) : undefined,
        contact_number: form.contact_number || undefined,
        gender: form.gender,
        qualification: form.qualification,
        must_change_password: true,
      });

      // Assign selected patients to this therapist
      if (selectedPatients.length > 0 && newTherapist) {
        for (const patientId of selectedPatients) {
          await patientApi.assignTherapist(patientId, newTherapist.id);
        }
      }

      setGeneratedCreds({ email: form.email, password: genPassword });
      setForm({ name: '', email: '', age: '', contact_number: '', gender: '', qualification: '' });
      setSelectedPatients([]);
      setPatientSearch('');
      toast.success('Therapist added successfully!');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to add therapist');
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

  const removePatient = (id) => setSelectedPatients(p => p.filter(x => x !== id));

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
          <UserCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Add New Therapist</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Register a qualified therapist to the portal</p>
        </div>
      </div>

      {generatedCreds && (
        <div className="mb-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-3">Therapist Login Credentials Generated</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-blue-600 dark:text-blue-400">Email:</span>
              <span className="font-mono text-gray-900 dark:text-white">{generatedCreds.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-600 dark:text-blue-400">Password:</span>
              <span className="font-mono text-gray-900 dark:text-white">{generatedCreds.password}</span>
            </div>
          </div>
          <button
            onClick={copyCreds}
            className="mt-3 flex items-center gap-2 text-xs px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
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
                placeholder="Enter therapist's full name"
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
                placeholder="Enter therapist's email address"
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
                min={21} max={80}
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
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Qualification *</label>
              <input
                value={form.qualification}
                onChange={e => setForm(f => ({ ...f, qualification: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                placeholder="e.g. PhD Clinical Psychology"
                required
              />
            </div>

            <div className="sm:col-span-2 relative">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Assign Patients</label>
              {selectedPatients.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-2">
                  {selectedPatients.map(pid => {
                    const p = patients.find(x => x.id === pid);
                    return p ? (
                      <span key={pid} className="inline-flex items-center gap-1 px-3 py-1 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 rounded-lg text-xs font-medium">
                        {p.name}
                        <button type="button" onClick={() => removePatient(pid)} className="ml-1 hover:text-red-500">x</button>
                      </span>
                    ) : null;
                  })}
                </div>
              )}
              <input
                value={patientSearch}
                onChange={e => { setPatientSearch(e.target.value); setShowPatientDropdown(true); }}
                onFocus={() => setShowPatientDropdown(true)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                placeholder="Search and add patients..."
              />
              {showPatientDropdown && filteredPatients.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl shadow-lg max-h-48 overflow-y-auto">
                  {filteredPatients.map(p => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setSelectedPatients(prev => [...prev, p.id]);
                        setPatientSearch('');
                        setShowPatientDropdown(false);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-colors"
                    >
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{p.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{p.gender} - Age {p.age} - {p.email}</div>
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
            {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <UserCheck className="w-5 h-5" />}
            {submitting ? 'Adding Therapist...' : 'Add Therapist'}
          </button>
        </form>
      </div>
    </div>
  );
}
