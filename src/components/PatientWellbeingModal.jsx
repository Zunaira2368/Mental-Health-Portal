import { useState, useEffect } from 'react';
import { wellbeingApi } from '../lib/api';
import { X, Heart, Brain, TrendingUp, FileText } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

export default function PatientWellbeingModal({ patient, onClose }) {
  const [wellbeingRecords, setWellbeingRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [patient.id]);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await wellbeingApi.getAll({ patient_id: patient.id });
      setWellbeingRecords((data || []).sort((a, b) => new Date(a.recorded_date).getTime() - new Date(b.recorded_date).getTime()).slice(-30));
    } catch {
      // No data
    }
    setLoading(false);
  };

  const chartData = wellbeingRecords.map(w => ({
    date: new Date(w.recorded_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    mood: w.mood_level,
    stress: w.stress_level,
  }));

  const avgMood = wellbeingRecords.length > 0
    ? (wellbeingRecords.reduce((sum, w) => sum + w.mood_level, 0) / wellbeingRecords.length).toFixed(1)
    : '-';
  const avgStress = wellbeingRecords.length > 0
    ? (wellbeingRecords.reduce((sum, w) => sum + w.stress_level, 0) / wellbeingRecords.length).toFixed(1)
    : '-';

  const latest = wellbeingRecords.length > 0 ? wellbeingRecords[wellbeingRecords.length - 1] : null;

  const getMoodColor = (level) => {
    if (level <= 2) return 'text-red-500 bg-red-100 dark:bg-red-900/30';
    if (level <= 4) return 'text-orange-500 bg-orange-100 dark:bg-orange-900/30';
    if (level <= 6) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30';
    if (level <= 8) return 'text-teal-500 bg-teal-100 dark:bg-teal-900/30';
    return 'text-green-500 bg-green-100 dark:bg-green-900/30';
  };

  const getStressColor = (level) => {
    if (level <= 2) return 'text-green-500 bg-green-100 dark:bg-green-900/30';
    if (level <= 4) return 'text-teal-500 bg-teal-100 dark:bg-teal-900/30';
    if (level <= 6) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30';
    if (level <= 8) return 'text-orange-500 bg-orange-100 dark:bg-orange-900/30';
    return 'text-red-500 bg-red-100 dark:bg-red-900/30';
  };

  const getTrend = (type) => {
    if (wellbeingRecords.length < 2) return null;
    const recent = wellbeingRecords.slice(-7);
    const older = wellbeingRecords.slice(-14, -7);
    if (older.length === 0) return null;

    const recentAvg = recent.reduce((sum, w) => sum + (type === 'mood' ? w.mood_level : w.stress_level), 0) / recent.length;
    const olderAvg = older.reduce((sum, w) => sum + (type === 'mood' ? w.mood_level : w.stress_level), 0) / older.length;
    const diff = recentAvg - olderAvg;

    if (type === 'mood') {
      return diff > 0.5 ? 'improving' : diff < -0.5 ? 'declining' : 'stable';
    } else {
      return diff > 0.5 ? 'increasing' : diff < -0.5 ? 'decreasing' : 'stable';
    }
  };

  const moodTrend = getTrend('mood');
  const stressTrend = getTrend('stress');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-gray-100 dark:border-gray-700">
        <div className="sticky top-0 bg-white dark:bg-gray-800 p-6 border-b border-gray-100 dark:border-gray-700 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 text-xl font-bold">
                {patient.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{patient.name}</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">Well-being Tracking</p>
              </div>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {loading ? (
            <div className="flex items-center justify-center h-40">
              <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <>
              {/* Current Status */}
              {latest && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-2">
                      <Heart className="w-4 h-4 text-rose-400" />
                      <span className="text-xs font-medium">Current Mood</span>
                    </div>
                    <div className={`text-2xl font-bold px-3 py-1 rounded-lg inline-block ${getMoodColor(latest.mood_level)}`}>
                      {latest.mood_level}/10
                    </div>
                    {moodTrend && (
                      <span className={`ml-2 text-xs ${moodTrend === 'improving' ? 'text-green-500' : moodTrend === 'declining' ? 'text-red-500' : 'text-gray-400'}`}>
                        {moodTrend === 'improving' ? 'Improving' : moodTrend === 'declining' ? 'Declining' : 'Stable'}
                      </span>
                    )}
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-2">
                      <Brain className="w-4 h-4 text-purple-400" />
                      <span className="text-xs font-medium">Current Stress</span>
                    </div>
                    <div className={`text-2xl font-bold px-3 py-1 rounded-lg inline-block ${getStressColor(latest.stress_level)}`}>
                      {latest.stress_level}/10
                    </div>
                    {stressTrend && (
                      <span className={`ml-2 text-xs ${stressTrend === 'decreasing' ? 'text-green-500' : stressTrend === 'increasing' ? 'text-red-500' : 'text-gray-400'}`}>
                        {stressTrend === 'increasing' ? 'Increasing' : stressTrend === 'decreasing' ? 'Decreasing' : 'Stable'}
                      </span>
                    )}
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-2">
                      <TrendingUp className="w-4 h-4 text-teal-400" />
                      <span className="text-xs font-medium">Avg Mood</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{avgMood}</div>
                    <div className="text-xs text-gray-400">last {wellbeingRecords.length} days</div>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-2">
                      <TrendingUp className="w-4 h-4 text-purple-400" />
                      <span className="text-xs font-medium">Avg Stress</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{avgStress}</div>
                    <div className="text-xs text-gray-400">last {wellbeingRecords.length} days</div>
                  </div>
                </div>
              )}

              {/* Progress Chart */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-teal-600" />
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white">Trends Over Time</h3>
                  <span className="text-xs text-gray-400 ml-auto">{wellbeingRecords.length} records</span>
                </div>

                {chartData.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-gray-400 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                    <TrendingUp className="w-12 h-12 mb-3 opacity-30" />
                    <p className="text-sm">No well-being data recorded yet</p>
                    <p className="text-xs mt-1">Patient will start tracking mood and stress levels</p>
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={chartData} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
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

              {/* Daily Records */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="w-5 h-5 text-gray-500" />
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white">Daily Records</h3>
                </div>

                {wellbeingRecords.length === 0 ? (
                  <div className="text-center py-8 text-gray-400">
                    <p className="text-sm">No daily records yet</p>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {[...wellbeingRecords].reverse().map(w => (
                      <div key={w.id} className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                        <div className="text-xs text-gray-500 dark:text-gray-400 w-24 shrink-0">
                          {new Date(w.recorded_date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1.5">
                            <Heart className="w-3.5 h-3.5 text-rose-400" />
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded ${getMoodColor(w.mood_level)}`}>
                              {w.mood_level}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Brain className="w-3.5 h-3.5 text-purple-400" />
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded ${getStressColor(w.stress_level)}`}>
                              {w.stress_level}
                            </span>
                          </div>
                        </div>
                        {w.notes && (
                          <div className="flex-1 text-sm text-gray-600 dark:text-gray-300 border-l border-gray-200 dark:border-gray-600 pl-4">
                            {w.notes}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
