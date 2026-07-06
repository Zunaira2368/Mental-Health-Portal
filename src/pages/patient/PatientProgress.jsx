import { useState, useEffect } from 'react';
import { patientApi } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, ReferenceLine
} from 'recharts';

export default function PatientProgress() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  const patientId = parseInt(user?.id || '0');

  useEffect(() => {
    patientApi.getSessions(patientId)
      .then(data => {
        setSessions(data.sort((a, b) => new Date(a.session_date).getTime() - new Date(b.session_date).getTime()));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>;

  const chartData = sessions.map(s => ({
    date: new Date(s.session_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    rating: s.rating,
  }));

  const avg = sessions.length > 0 ? sessions.reduce((s, x) => s + (x.rating || 0), 0) / sessions.length : 0;
  const max = sessions.length > 0 ? Math.max(...sessions.map(s => s.rating || 0)) : 0;
  const min = sessions.length > 0 ? Math.min(...sessions.map(s => s.rating || 0)) : 0;
  const trend = sessions.length >= 2 ? (sessions[sessions.length - 1].rating || 0) - (sessions[0].rating || 0) : 0;

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
        <TrendingUp className="w-6 h-6 text-teal-600" />Mental Health Progress
      </h2>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Sessions', value: sessions.length, color: 'teal' },
          { label: 'Average Rating', value: avg.toFixed(1), color: 'blue' },
          { label: 'Best Session', value: max > 0 ? `${max}/10` : '-', color: 'green' },
          { label: 'Lowest Session', value: min > 0 ? `${min}/10` : '-', color: 'amber' },
        ].map(({ label, value, color }) => (
          <div key={label} className={`bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-4`}>
            <div className={`text-2xl font-bold text-${color}-600 dark:text-${color}-400`}>{value}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Trend Banner */}
      {sessions.length >= 2 && (
        <div className={`rounded-2xl p-4 flex items-center gap-3 ${
          trend > 0 ? 'bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-800'
            : trend < 0 ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
            : 'bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-700'
        }`}>
          {trend > 0 ? <TrendingUp className="w-6 h-6 text-teal-600" /> : trend < 0 ? <TrendingDown className="w-6 h-6 text-red-500" /> : <Minus className="w-6 h-6 text-gray-500" />}
          <div>
            <div className={`font-semibold ${trend > 0 ? 'text-teal-700 dark:text-teal-300' : trend < 0 ? 'text-red-700 dark:text-red-300' : 'text-gray-700 dark:text-gray-300'}`}>
              {trend > 0 ? `Improved by ${trend} points since first session` : trend < 0 ? `Decreased by ${Math.abs(trend)} points since first session` : 'No change since first session'}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {trend > 0 ? 'Great progress! Keep up the good work.' : trend < 0 ? 'Your therapist will help you improve.' : 'Continue your current treatment plan.'}
            </div>
          </div>
        </div>
      )}

      {sessions.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-16 text-center">
          <TrendingUp className="w-16 h-16 mx-auto mb-4 text-gray-200" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Session Data Yet</h3>
          <p className="text-gray-400 text-sm">Your therapist will record sessions after each appointment, and your progress will appear here.</p>
        </div>
      ) : (
        <>
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Rating Timeline</h3>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 10]} tick={{ fontSize: 11 }} ticks={[0, 2, 4, 6, 8, 10]} />
                <Tooltip formatter={(val) => [`${val}/10`, 'Rating']} />
                <ReferenceLine y={7} stroke="#0d9488" strokeDasharray="4 4" strokeOpacity={0.5} />
                <ReferenceLine y={4} stroke="#f59e0b" strokeDasharray="4 4" strokeOpacity={0.5} />
                <Line type="monotone" dataKey="rating" stroke="#0d9488" strokeWidth={2.5} dot={{ fill: '#0d9488', r: 5 }} activeDot={{ r: 7 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Session Ratings</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 10]} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(val) => [`${val}/10`, 'Rating']} />
                <Bar dataKey="rating" radius={[4, 4, 0, 0]}
                  fill="#0d9488"
                  label={{ position: 'top', fontSize: 10, fill: '#6b7280' }} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}
