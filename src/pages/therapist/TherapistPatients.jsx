import { useState, useEffect } from 'react';
import { therapistApi, sessionApi } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'sonner';
import { Users, Star, ChevronDown, ChevronUp, Plus, X, Loader2 } from 'lucide-react';

function SessionForm({ patient, therapistId, onSaved }) {
  const [open, setOpen] = useState(false);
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
      toast.success('Session saved');
      setOpen(false);
      setRating(5);
      setNotes('');
      onSaved();
    } catch {
      toast.error('Failed to save session');
    } finally {
      setSaving(false);
    }
  };

  if (!open) {
    return (
      <button onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400 rounded-lg hover:bg-teal-100 transition-colors">
        <Plus className="w-3.5 h-3.5" />New Session
      </button>
    );
  }

  return (
    <div className="mt-3 p-4 bg-teal-50 dark:bg-teal-900/10 border border-teal-200 dark:border-teal-800 rounded-xl space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-teal-800 dark:text-teal-300">New Session for {patient.name}</span>
        <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600"><X className="w-4 h-4" /></button>
      </div>
      <input type="datetime-local" value={sessionDate} onChange={e => setSessionDate(e.target.value)}
        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
      <div>
        <div className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">Rating: <strong className="text-teal-600">{rating}/10</strong></div>
        <div className="flex gap-1">
          {Array.from({ length: 10 }, (_, i) => i + 1).map(n => (
            <button key={n} type="button" onClick={() => setRating(n)}
              className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${n <= rating
                ? n <= 3 ? 'bg-red-500 text-white' : n <= 6 ? 'bg-amber-500 text-white' : 'bg-teal-500 text-white'
                : 'bg-white dark:bg-gray-600 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-500'}`}>{n}</button>
          ))}
        </div>
      </div>
      <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2} placeholder="Session notes..."
        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none" />
      <button onClick={handleSave} disabled={saving}
        className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors disabled:opacity-60">
        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Star className="w-4 h-4" />}Save Session
      </button>
    </div>
  );
}

export default function TherapistPatients() {
  const { user } = useAuth();
  const [patients, setPatients] = useState([]);
  const [sessionsMap, setSessionsMap] = useState({});
  const [expandedPatient, setExpandedPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const therapistId = parseInt(user?.id || '0');

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [patientsData, sessionsData] = await Promise.all([
        therapistApi.getPatients(therapistId),
        therapistApi.getSessions(therapistId),
      ]);
      setPatients(patientsData);
      const map = {};
      for (const s of sessionsData) {
        if (!map[s.patient_id]) map[s.patient_id] = [];
        map[s.patient_id].push(s);
      }
      setSessionsMap(map);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    (p.gender || '').toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-teal-600" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">My Patients</h2>
          <span className="px-2.5 py-0.5 bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rounded-full text-xs font-medium">{patients.length}</span>
        </div>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search patients..."
          className="px-3 py-1.5 text-sm rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500" />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-12 text-center">
          <Users className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p className="text-gray-400">No patients assigned to you yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(p => {
            const pSessions = sessionsMap[p.id] || [];
            const latestRating = pSessions[0]?.rating;
            const isExpanded = expandedPatient === p.id;

            return (
              <div key={p.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="p-4 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 font-bold">
                    {p.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 dark:text-white">{p.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{p.gender} - Age {p.age || 'N/A'} - {p.contact_number || 'No contact'}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    {latestRating !== undefined && latestRating !== null && (
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                        latestRating <= 3 ? 'bg-red-100 dark:bg-red-900/30 text-red-600'
                          : latestRating <= 6 ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600'
                          : 'bg-teal-100 dark:bg-teal-900/30 text-teal-600'}`}>
                        Last: {latestRating}/10
                      </span>
                    )}
                    <span className="text-xs text-gray-400">{pSessions.length} sessions</span>
                    <button onClick={() => setExpandedPatient(isExpanded ? null : p.id)}
                      className="p-1.5 text-gray-400 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-900/20 rounded-lg transition-colors">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="px-4 pb-4 border-t border-gray-50 dark:border-gray-700 pt-3">
                    <SessionForm patient={p} therapistId={therapistId} onSaved={loadData} />
                    {pSessions.length > 0 && (
                      <div className="mt-3">
                        <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">Session History</div>
                        <div className="space-y-2 max-h-48 overflow-y-auto">
                          {pSessions.map(s => (
                            <div key={s.id} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                              <span className={`shrink-0 px-2 py-0.5 rounded-md text-xs font-bold ${
                                (s.rating || 0) <= 3 ? 'bg-red-100 text-red-600'
                                  : (s.rating || 0) <= 6 ? 'bg-amber-100 text-amber-600'
                                  : 'bg-teal-100 text-teal-600'}`}>{s.rating}/10</span>
                              <div className="min-w-0">
                                <div className="text-xs text-gray-500 dark:text-gray-400">{new Date(s.session_date).toLocaleString()}</div>
                                {s.notes && <div className="text-sm text-gray-700 dark:text-gray-300 mt-0.5">{s.notes}</div>}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
