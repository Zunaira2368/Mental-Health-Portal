import { useState, useEffect, useRef } from 'react';
import { therapistApi, sessionApi } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'sonner';
import { Camera, Star, ClipboardList, Users, Plus, X, Loader2, Heart } from 'lucide-react';
import SetPassword from '../../components/SetPassword';
import PatientWellbeingModal from '../../components/PatientWellbeingModal';

function SessionModal({ patient, therapistId, onClose, onSaved }) {
  const [rating, setRating] = useState(5);
  const [notes, setNotes] = useState('');
  const [sessionDate, setSessionDate] = useState(new Date().toISOString().slice(0, 16));
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await sessionApi.create({
        patient_id: patient.id,
        therapist_id: therapistId,
        rating,
        notes: notes || undefined,
        session_date: sessionDate,
      });
      toast.success('Session recorded successfully');
      onSaved();
      onClose();
    } catch {
      toast.error('Failed to save session');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md border border-gray-100 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Record Session</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{patient.name}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Session Date</label>
            <input type="datetime-local" value={sessionDate} onChange={e => setSessionDate(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Mental Health Rating: <span className="text-teal-600 dark:text-teal-400 font-bold">{rating}/10</span>
            </label>
            <div className="flex gap-1.5 flex-wrap">
              {Array.from({ length: 10 }, (_, i) => i + 1).map(n => (
                <button key={n} type="button" onClick={() => setRating(n)}
                  className={`w-9 h-9 rounded-xl text-sm font-semibold transition-all ${
                    n <= rating
                      ? n <= 3 ? 'bg-red-500 text-white'
                        : n <= 6 ? 'bg-amber-500 text-white'
                        : 'bg-teal-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}>
                  {n}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-1.5">
              {rating <= 3 ? 'Critical - needs immediate attention' : rating <= 6 ? 'Moderate - progress being made' : 'Good - patient improving well'}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Session Notes</label>
            <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={4}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
              placeholder="Enter session observations, progress, and recommendations..." />
          </div>
        </div>

        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="flex-1 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 rounded-xl transition-colors">
            Cancel
          </button>
          <button onClick={handleSave} disabled={saving}
            className="flex-1 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-colors flex items-center justify-center gap-2">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Star className="w-4 h-4" />}
            {saving ? 'Saving...' : 'Save Session'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function TherapistDashboard() {
  const { user, clearMustChangePassword } = useAuth();
  const [patients, setPatients] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [sessionPatient, setSessionPatient] = useState(null);
  const [wellbeingPatient, setWellbeingPatient] = useState(null);
  const [profileImage, setProfileImage] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [showSetPassword, setShowSetPassword] = useState(false);
  const fileRef = useRef(null);

  const therapist = user?.data;
  const therapistId = parseInt(user?.id || '0');

  useEffect(() => {
    setProfileImage(therapist?.profile_image || null);
    loadData();
    if (user?.mustChangePassword) {
      setShowSetPassword(true);
    }
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [patientsData, sessionsData] = await Promise.all([
        therapistApi.getPatients(therapistId),
        therapistApi.getSessions(therapistId),
      ]);
      setPatients(patientsData);
      setSessions(sessionsData);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const dataUrl = ev.target?.result;
      try {
        await therapistApi.update(therapistId, { profile_image: dataUrl });
        setProfileImage(dataUrl);
        toast.success('Profile photo updated');
      } catch {
        toast.error('Failed to update profile photo');
      }
    };
    reader.readAsDataURL(file);
  };

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    (p.gender || '').toLowerCase().includes(search.toLowerCase())
  );

  const handleChangePassword = async (newPassword) => {
    await therapistApi.update(therapistId, { password: newPassword });
    clearMustChangePassword();
    setShowSetPassword(false);
  };

  const avgRating = sessions.length > 0
    ? (sessions.reduce((sum, s) => sum + (s.rating || 0), 0) / sessions.length).toFixed(1)
    : '-';

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">My Profile</h2>
          <div className="flex flex-col items-center">
            <div className="relative mb-4">
              <div className="w-24 h-24 rounded-2xl overflow-hidden bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center">
                {profileImage ? (
                  <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-3xl font-bold text-teal-600">{user?.name?.charAt(0)}</span>
                )}
              </div>
              <button onClick={() => fileRef.current?.click()}
                className="absolute -bottom-2 -right-2 w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center text-white shadow-md hover:bg-teal-700 transition-colors">
                <Camera className="w-4 h-4" />
              </button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{user?.name}</h3>
            <p className="text-sm text-teal-600 dark:text-teal-400 mt-0.5">{therapist?.specialization || 'N/A'}</p>
          </div>
          <div className="mt-5 space-y-3">
            {[
              { label: 'Email', value: user?.email },
              { label: 'Phone', value: therapist?.contact_number || '-' },
              { label: 'Gender', value: therapist?.gender || '-' },
              { label: 'Age', value: therapist?.age ? `${therapist.age} years` : '-' },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">{label}</span>
                <span className="font-medium text-gray-900 dark:text-white">{value}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-teal-50 dark:bg-teal-900/20 rounded-xl">
              <div className="text-xl font-bold text-teal-600">{patients.length}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Patients</div>
            </div>
            <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <div className="text-xl font-bold text-blue-600">{sessions.length}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Sessions</div>
            </div>
            <div className="text-center p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
              <div className="text-xl font-bold text-amber-600">{avgRating}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Avg Rating</div>
            </div>
          </div>
        </div>

        {/* Patients Table */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-teal-600" />
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">My Patients</h2>
            </div>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search patients..."
              className="px-3 py-1.5 text-sm rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
          {filteredPatients.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <Users className="w-12 h-12 mb-3 opacity-30" />
              <p>No patients assigned yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-700">
                    {['Patient', 'Age', 'Gender', 'Appointment', 'Actions'].map(h => (
                      <th key={h} className="text-left pb-3 pr-4 font-semibold text-gray-600 dark:text-gray-400 text-xs uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-700/50">
                  {filteredPatients.map(p => (
                    <tr key={p.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 font-semibold text-xs">
                            {p.name.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900 dark:text-white">{p.name}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-gray-600 dark:text-gray-400">{p.age || '-'}</td>
                      <td className="py-3 pr-4 text-gray-600 dark:text-gray-400">{p.gender || '-'}</td>
                      <td className="py-3 pr-4 text-gray-600 dark:text-gray-400 text-xs">
                        {p.appointment_time ? new Date(p.appointment_time).toLocaleString() : '-'}
                      </td>
                      <td className="py-3">
                        <div className="flex gap-2">
                          <button onClick={() => setWellbeingPatient(p)}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 rounded-lg hover:bg-rose-100 dark:hover:bg-rose-900/40 transition-colors">
                            <Heart className="w-3.5 h-3.5" />Wellbeing
                          </button>
                          <button onClick={() => setSessionPatient(p)}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400 rounded-lg hover:bg-teal-100 dark:hover:bg-teal-900/40 transition-colors">
                            <Plus className="w-3.5 h-3.5" />Session
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Recent Sessions */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
        <div className="flex items-center gap-2 mb-4">
          <ClipboardList className="w-5 h-5 text-teal-600" />
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">Recent Sessions</h2>
        </div>
        {sessions.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-6">No sessions recorded yet. Start a session with a patient above.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700">
                  {['Patient', 'Date', 'Rating', 'Notes'].map(h => (
                    <th key={h} className="text-left pb-3 pr-4 font-semibold text-gray-600 dark:text-gray-400 text-xs uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-700/50">
                {sessions.slice(0, 10).map(s => (
                  <tr key={s.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="py-3 pr-4 font-medium text-gray-900 dark:text-white">
                      {s.patient?.name || s.patient_name || 'Unknown'}
                    </td>
                    <td className="py-3 pr-4 text-gray-600 dark:text-gray-400 text-xs">
                      {new Date(s.session_date).toLocaleString()}
                    </td>
                    <td className="py-3 pr-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold ${
                        (s.rating || 0) <= 3 ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                          : (s.rating || 0) <= 6 ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
                          : 'bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400'
                      }`}>
                        {s.rating}/10
                      </span>
                    </td>
                    <td className="py-3 text-gray-600 dark:text-gray-400 max-w-xs truncate">{s.notes || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {sessionPatient && (
        <SessionModal
          patient={sessionPatient}
          therapistId={therapistId}
          onClose={() => setSessionPatient(null)}
          onSaved={loadData}
        />
      )}

      {wellbeingPatient && (
        <PatientWellbeingModal
          patient={wellbeingPatient}
          onClose={() => setWellbeingPatient(null)}
        />
      )}

      {showSetPassword && (
        <SetPassword onSubmit={handleChangePassword} />
      )}
    </div>
  );
}
