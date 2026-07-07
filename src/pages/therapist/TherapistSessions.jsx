import { useState, useEffect } from 'react';
import { therapistApi } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import { ClipboardList } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function TherapistSessions() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  const therapistId = parseInt(user?.id || '0');

  useEffect(() => {
    therapistApi.getSessions(therapistId)
      .then(data => {
        setSessions(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const chartData = sessions
    .slice()
    .reverse()
    .slice(-10)
    .map(s => ({
      date: new Date(s.session_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      rating: s.rating,
      patient: s.patient?.name || s.patient_name || 'Unknown',
    }));

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-2">
        <ClipboardList className="w-5 h-5 text-teal-600" />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">All Sessions</h2>
        <span className="px-2.5 py-0.5 bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rounded-full text-xs font-medium">{sessions.length}</span>
      </div>

      {chartData.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Recent Session Ratings</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 10]} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(val, _name, props) => [`${val}/10`, props.payload.patient]} />
              <Bar dataKey="rating" fill="#0d9488" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
        {sessions.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <ClipboardList className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No sessions recorded yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
                  {['Patient', 'Date', 'Rating', 'Notes'].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-semibold text-gray-600 dark:text-gray-400 text-xs uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-700/50">
                {sessions.map(s => (
                  <tr key={s.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 text-xs font-semibold">
                          {s.patient?.name?.charAt(0) || s.patient_name?.charAt(0) || 'U'}
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white">{s.patient?.name || s.patient_name || 'Unknown'}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400 text-xs">{new Date(s.session_date).toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold ${
                        (s.rating || 0) <= 3 ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                          : (s.rating || 0) <= 6 ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
                          : 'bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400'
                      }`}>{s.rating}/10</span>
                    </td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400 max-w-xs truncate">{s.notes || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
