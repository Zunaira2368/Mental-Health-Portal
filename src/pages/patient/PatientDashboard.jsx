import { useState, useEffect, useRef } from 'react';
import { patientApi } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'sonner';
import { Camera, TrendingUp, Phone, Mail, GraduationCap, Calendar } from 'lucide-react';
import {
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ReferenceLine, Area, AreaChart, Line, LineChart, Legend
} from 'recharts';
import SetPassword from '../../components/SetPassword';
import DailyWellbeingCard from '../../components/DailyWellbeingCard';

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    const val = payload[0].value;
    return (
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-3 shadow-lg">
        <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
        <p className={`text-lg font-bold ${val <= 3 ? 'text-red-500' : val <= 6 ? 'text-amber-500' : 'text-teal-500'}`}>
          {val}/10
        </p>
        <p className="text-xs text-gray-400 mt-0.5">
          {val <= 3 ? 'Needs attention' : val <= 6 ? 'Moderate' : 'Doing well'}
        </p>
      </div>
    );
  }
  return null;
}

export default function PatientDashboard() {
  const { user, clearMustChangePassword } = useAuth();
  const [therapist, setTherapist] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [wellbeingRecords, setWellbeingRecords] = useState([]);
  const [profileImage, setProfileImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showSetPassword, setShowSetPassword] = useState(false);
  const fileRef = useRef(null);

  const patient = user?.data;
  const patientId = parseInt(user?.id || '0');

  useEffect(() => {
    if (user?.mustChangePassword) {
      setShowSetPassword(true);
    }
    setProfileImage(patient?.profile_image || null);
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const dashboardData = await patientApi.getDashboard(patientId);
      setTherapist(dashboardData.therapist);
      setSessions(dashboardData.recent_sessions);
      setWellbeingRecords(dashboardData.wellbeing_trend);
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
        await patientApi.update(patientId, { profile_image: dataUrl });
        setProfileImage(dataUrl);
        toast.success('Profile photo updated');
      } catch {
        toast.error('Failed to update profile photo');
      }
    };
    reader.readAsDataURL(file);
  };

  const chartData = sessions.map(s => ({
    date: new Date(s.session_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    rating: s.rating,
    notes: s.notes,
  }));

  const wellbeingChartData = wellbeingRecords.map(w => ({
    date: new Date(w.recorded_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    mood: w.mood_level,
    stress: w.stress_level,
  }));

  const handleChangePassword = async (newPassword) => {
    await patientApi.update(patientId, { password: newPassword });
    clearMustChangePassword();
    setShowSetPassword(false);
  };

  const latestRating = sessions.length > 0 ? sessions[sessions.length - 1].rating : null;
  const avgRating = sessions.length > 0 ? (sessions.reduce((sum, s) => sum + (s.rating || 0), 0) / sessions.length).toFixed(1) : null;
  const trend = sessions.length >= 2
    ? (sessions[sessions.length - 1].rating || 0) - (sessions[sessions.length - 2].rating || 0)
    : null;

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
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Patient</p>
          </div>
          <div className="mt-5 space-y-3">
            {[
              { label: 'Email', value: user?.email },
              { label: 'Phone', value: patient?.contact_number || '-' },
              { label: 'Gender', value: patient?.gender || '-' },
              { label: 'Age', value: patient?.age ? `${patient.age} years` : '-' },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">{label}</span>
                <span className="font-medium text-gray-900 dark:text-white">{value}</span>
              </div>
            ))}
          </div>

          {patient?.appointment_time ? (
            <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 text-xs font-medium mb-1">
                <Calendar className="w-3.5 h-3.5" />Next Appointment
              </div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                {new Date(String(patient.appointment_time)).toLocaleString()}
              </div>
            </div>
          ) : null}
        </div>

        {/* Therapist Info */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">My Therapist</h2>
            {therapist ? (
              <div className="flex gap-5">
                <div className="w-16 h-16 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 text-2xl font-bold shrink-0">
                  {therapist.profile_image ? (
                    <img src={therapist.profile_image} alt="" className="w-full h-full rounded-xl object-cover" />
                  ) : therapist.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{therapist.name}</h3>
                  <p className="text-sm text-blue-600 dark:text-blue-400">{therapist.qualification}</p>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <a href={`tel:${therapist.contact_number}`} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-teal-600 transition-colors">
                      <Phone className="w-4 h-4 text-teal-500 shrink-0" />
                      <span className="truncate">{therapist.contact_number || '-'}</span>
                    </a>
                    <a href={`mailto:${therapist.email}`} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-teal-600 transition-colors">
                      <Mail className="w-4 h-4 text-teal-500 shrink-0" />
                      <span className="truncate">{therapist.email}</span>
                    </a>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <GraduationCap className="w-4 h-4 text-teal-500 shrink-0" />
                      <span className="truncate">{therapist.qualification}</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 text-gray-400">
                <p>No therapist assigned yet. Please contact the center admin.</p>
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-4 text-center">
              <div className={`text-2xl font-bold ${latestRating === null ? 'text-gray-400' : (latestRating || 0) <= 3 ? 'text-red-500' : (latestRating || 0) <= 6 ? 'text-amber-500' : 'text-teal-500'}`}>
                {latestRating !== null ? `${latestRating}/10` : '-'}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Latest Rating</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-4 text-center">
              <div className="text-2xl font-bold text-blue-500">{avgRating || '-'}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Average Rating</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-4 text-center">
              {trend !== null ? (
                <div className={`text-2xl font-bold ${trend > 0 ? 'text-teal-500' : trend < 0 ? 'text-red-500' : 'text-gray-500'}`}>
                  {trend > 0 ? `+${trend}` : trend}
                </div>
              ) : <div className="text-2xl font-bold text-gray-400">-</div>}
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Trend</div>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Well-being Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DailyWellbeingCard onSaved={loadData} />

        {/* Wellbeing Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-teal-600" />
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">My Well-being Trends</h2>
            <span className="text-xs text-gray-400 ml-auto">{wellbeingRecords.length} days tracked</span>
          </div>

          {wellbeingChartData.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <TrendingUp className="w-12 h-12 mb-3 opacity-30" />
              <p className="text-sm">No well-being data yet</p>
              <p className="text-xs mt-1">Start tracking your mood and stress to see trends</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={wellbeingChartData} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 10]} tick={{ fontSize: 11 }} ticks={[0, 2, 4, 6, 8, 10]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px'
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="mood" stroke="#f43f5e" strokeWidth={2} dot={{ r: 4 }} name="Mood" />
                <Line type="monotone" dataKey="stress" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 4 }} name="Stress" />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Progress Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-5 h-5 text-teal-600" />
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">Mental Health Progress</h2>
          <span className="text-xs text-gray-400 ml-auto">{sessions.length} sessions recorded</span>
        </div>

        {chartData.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <TrendingUp className="w-12 h-12 mb-3 opacity-30" />
            <p className="text-sm">No session data yet</p>
            <p className="text-xs mt-1">Your therapist will record sessions to track your progress</p>
          </div>
        ) : (
          <>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={chartData} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="ratingGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 10]} tick={{ fontSize: 11 }} ticks={[0, 2, 4, 6, 8, 10]} />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine y={7} stroke="#0d9488" strokeDasharray="4 4" strokeOpacity={0.5} label={{ value: 'Good', position: 'right', fontSize: 10, fill: '#0d9488' }} />
                <ReferenceLine y={4} stroke="#f59e0b" strokeDasharray="4 4" strokeOpacity={0.5} label={{ value: 'Moderate', position: 'right', fontSize: 10, fill: '#f59e0b' }} />
                <Area type="monotone" dataKey="rating" stroke="#0d9488" strokeWidth={2.5} fill="url(#ratingGradient)" dot={{ fill: '#0d9488', r: 5 }} activeDot={{ r: 7 }} name="Rating" />
              </AreaChart>
            </ResponsiveContainer>

            {/* Session History */}
            <div className="mt-4 space-y-2 max-h-48 overflow-y-auto">
              <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">Session History</div>
              {[...sessions].reverse().map(s => (
                <div key={s.id} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <span className={`shrink-0 px-2 py-0.5 rounded-md text-xs font-bold ${
                    (s.rating || 0) <= 3 ? 'bg-red-100 text-red-600' : (s.rating || 0) <= 6 ? 'bg-amber-100 text-amber-600' : 'bg-teal-100 text-teal-600'}`}>
                    {s.rating}/10
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs text-gray-500 dark:text-gray-400">{new Date(s.session_date).toLocaleString()}</div>
                    {s.notes && <div className="text-sm text-gray-700 dark:text-gray-300 mt-0.5">{s.notes}</div>}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {showSetPassword && (
        <SetPassword onSubmit={handleChangePassword} />
      )}
    </div>
  );
}
