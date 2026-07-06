import { useState, useEffect } from 'react';
import { wellbeingApi } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import { Heart, Brain, FileText, Loader2, CheckCircle } from 'lucide-react';

export default function DailyWellbeingCard({ onSaved }) {
  const { user } = useAuth();
  const [moodLevel, setMoodLevel] = useState(5);
  const [stressLevel, setStressLevel] = useState(5);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [todayRecord, setTodayRecord] = useState(null);
  const [hasSubmittedToday, setHasSubmittedToday] = useState(false);

  const patientId = parseInt(user?.id || '0');

  useEffect(() => {
    fetchTodayRecord();
  }, []);

  const fetchTodayRecord = async () => {
    setFetching(true);
    try {
      const data = await wellbeingApi.getToday(patientId);
      if (data) {
        setTodayRecord(data);
        setMoodLevel(data.mood_level);
        setStressLevel(data.stress_level);
        setNotes(data.notes || '');
        setHasSubmittedToday(true);
      }
    } catch {
      // No record for today
    }
    setFetching(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await wellbeingApi.create({
        patient_id: patientId,
        mood_level: moodLevel,
        stress_level: stressLevel,
        notes: notes || undefined,
      });

      if (!todayRecord) {
        setHasSubmittedToday(true);
      }
      toast.success(todayRecord ? 'Daily well-being updated!' : 'Daily well-being recorded!');
      onSaved?.();
      fetchTodayRecord();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setLoading(false);
    }
  };

  const getMoodLabel = (level) => {
    if (level <= 2) return 'Very Low';
    if (level <= 4) return 'Low';
    if (level <= 6) return 'Neutral';
    if (level <= 8) return 'Good';
    return 'Excellent';
  };

  const getStressLabel = (level) => {
    if (level <= 2) return 'Very Low';
    if (level <= 4) return 'Low';
    if (level <= 6) return 'Moderate';
    if (level <= 8) return 'High';
    return 'Very High';
  };

  const getMoodColor = (level) => {
    if (level <= 2) return 'text-red-500';
    if (level <= 4) return 'text-orange-500';
    if (level <= 6) return 'text-yellow-500';
    if (level <= 8) return 'text-teal-500';
    return 'text-green-500';
  };

  const getStressColor = (level) => {
    if (level <= 2) return 'text-green-500';
    if (level <= 4) return 'text-teal-500';
    if (level <= 6) return 'text-yellow-500';
    if (level <= 8) return 'text-orange-500';
    return 'text-red-500';
  };

  if (fetching) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
        <div className="flex items-center justify-center h-40">
          <Loader2 className="w-8 h-8 animate-spin text-teal-500" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
      <div className="flex items-center gap-2 mb-5">
        <Heart className="w-5 h-5 text-rose-500" />
        <h2 className="text-base font-semibold text-gray-900 dark:text-white">Daily Well-being Tracker</h2>
        {hasSubmittedToday && (
          <span className="ml-auto flex items-center gap-1 text-xs text-green-500">
            <CheckCircle className="w-4 h-4" /> Recorded today
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Mood Level */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-4 h-4 text-rose-400" />
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Mood Level
            </label>
            <span className={`ml-auto text-sm font-bold ${getMoodColor(moodLevel)}`}>
              {moodLevel}/10 - {getMoodLabel(moodLevel)}
            </span>
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {Array.from({ length: 10 }, (_, i) => i + 1).map(n => (
              <button
                key={n}
                type="button"
                onClick={() => setMoodLevel(n)}
                className={`w-9 h-9 rounded-xl text-sm font-semibold transition-all ${
                  n === moodLevel
                    ? n <= 2 ? 'bg-red-500 text-white ring-2 ring-red-300'
                      : n <= 4 ? 'bg-orange-500 text-white ring-2 ring-orange-300'
                      : n <= 6 ? 'bg-yellow-500 text-white ring-2 ring-yellow-300'
                      : n <= 8 ? 'bg-teal-500 text-white ring-2 ring-teal-300'
                      : 'bg-green-500 text-white ring-2 ring-green-300'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-1.5">
            1 = Very low mood, 10 = Excellent mood
          </p>
        </div>

        {/* Stress Level */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-4 h-4 text-purple-400" />
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Stress Level
            </label>
            <span className={`ml-auto text-sm font-bold ${getStressColor(stressLevel)}`}>
              {stressLevel}/10 - {getStressLabel(stressLevel)}
            </span>
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {Array.from({ length: 10 }, (_, i) => i + 1).map(n => (
              <button
                key={n}
                type="button"
                onClick={() => setStressLevel(n)}
                className={`w-9 h-9 rounded-xl text-sm font-semibold transition-all ${
                  n === stressLevel
                    ? n <= 2 ? 'bg-green-500 text-white ring-2 ring-green-300'
                      : n <= 4 ? 'bg-teal-500 text-white ring-2 ring-teal-300'
                      : n <= 6 ? 'bg-yellow-500 text-white ring-2 ring-yellow-300'
                      : n <= 8 ? 'bg-orange-500 text-white ring-2 ring-orange-300'
                      : 'bg-red-500 text-white ring-2 ring-red-300'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-1.5">
            1 = Very low stress, 10 = Extremely high stress
          </p>
        </div>

        {/* Daily Notes */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-gray-400" />
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Daily Notes
            </label>
          </div>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            rows={4}
            placeholder="How are you feeling today? Any concerns, symptoms, or significant events to share with your therapist..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none transition-all"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <CheckCircle className="w-5 h-5" />
          )}
          {loading ? 'Saving...' : todayRecord ? 'Update Entry' : 'Save Entry'}
        </button>
      </form>
    </div>
  );
}
