import { useEffect, useState } from 'react';
import { therapistApi, patientApi, sessionApi } from '../../lib/api';
import StatCard from '../../components/StatCard';
import { Users, UserCheck, Calendar, Activity, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalPatients: 0, totalTherapists: 0, upcomingAppointments: 0, totalSessions: 0 });
  const [monthlyData, setMonthlyData] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const [patients, therapists, sessions] = await Promise.all([
        patientApi.getAll(),
        therapistApi.getAll(),
        sessionApi.getAll(),
      ]);

      const now = new Date();
      const upcoming = patients.filter(p => p.appointment_time && new Date(p.appointment_time) > now).length;

      setStats({
        totalPatients: patients.length,
        totalTherapists: therapists.length,
        upcomingAppointments: upcoming,
        totalSessions: sessions.length,
      });

      // Build monthly data for chart
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const currentMonth = now.getMonth();
      const chartData = Array.from({ length: 6 }, (_, i) => {
        const monthIdx = (currentMonth - 5 + i + 12) % 12;
        const monthName = months[monthIdx];
        const monthPatients = patients.filter(p => {
          const d = new Date(p.created_at);
          return d.getMonth() === monthIdx;
        }).length;
        const monthSessions = sessions.filter(s => {
          const d = new Date(s.session_date);
          return d.getMonth() === monthIdx;
        }).length;
        return { month: monthName, patients: monthPatients, sessions: monthSessions };
      });
      setMonthlyData(chartData);

      // Recent activity
      const activity = [
        ...patients.slice(-3).map(p => ({ name: p.name, type: 'New Patient', time: new Date(p.created_at).toLocaleDateString() })),
        ...therapists.slice(-2).map(t => ({ name: t.name, type: 'New Therapist', time: new Date(t.created_at).toLocaleDateString() })),
      ].sort((a, b) => b.time.localeCompare(a.time)).slice(0, 5);
      setRecentActivity(activity);
    } catch (error) {
      console.error('Failed to load dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Patients" value={stats.totalPatients} icon={Users} color="teal" trend="Active registrations" />
        <StatCard title="Total Therapists" value={stats.totalTherapists} icon={UserCheck} color="blue" trend="Qualified staff" />
        <StatCard title="Upcoming Sessions" value={stats.upcomingAppointments} icon={Calendar} color="amber" trend="Scheduled appointments" />
        <StatCard title="Total Sessions" value={stats.totalSessions} icon={Activity} color="green" trend="All time sessions" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-teal-600" />
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Patient Registrations (6 months)</h2>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="patients" fill="#0d9488" radius={[4, 4, 0, 0]} name="Patients" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-teal-600" />
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Sessions Over Time</h2>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
              <Tooltip />
              <Line type="monotone" dataKey="sessions" stroke="#0d9488" strokeWidth={2} dot={{ fill: '#0d9488' }} name="Sessions" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h2>
        {recentActivity.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-6">No recent activity. Start by adding patients and therapists.</p>
        ) : (
          <div className="space-y-3">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white ${item.type === 'New Patient' ? 'bg-teal-500' : 'bg-blue-500'}`}>
                  {item.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{item.type}</p>
                </div>
                <span className="text-xs text-gray-400 shrink-0">{item.time}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
