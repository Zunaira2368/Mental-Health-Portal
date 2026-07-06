import { Bell, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function TopBar({ title }) {
  const { user } = useAuth();

  return (
    <div className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center px-6 gap-4 shrink-0">
      <div className="flex-1">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h1>
      </div>

      <div className="hidden md:flex items-center bg-gray-50 dark:bg-gray-700 rounded-xl px-3 py-2 gap-2 w-56">
        <Search className="w-4 h-4 text-gray-400" />
        <input
          placeholder="Search..."
          className="bg-transparent text-sm text-gray-600 dark:text-gray-300 outline-none w-full placeholder-gray-400"
        />
      </div>

      <button className="relative p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors">
        <Bell className="w-5 h-5" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-teal-500 rounded-full" />
      </button>

      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <div className="text-sm font-medium text-gray-900 dark:text-white">{user?.name}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user?.role}</div>
        </div>
        <div className="w-9 h-9 rounded-full bg-teal-600 flex items-center justify-center text-white font-semibold text-sm">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
      </div>
    </div>
  );
}
