import { memo } from 'react';
import { type StatCardProps } from '../types/types';

const StatCard = memo(({ label, value, sub, subColor }: StatCardProps) => (
  <div className="dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 space-y-2">
    <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
    <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
    {sub && (
      <span className={`text-xs px-2 py-0.5 rounded-full ${subColor}`}>{sub}</span>
    )}
  </div>
))

export default StatCard