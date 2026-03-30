import { memo } from 'react';
import { type StatCardProps } from '../types/types';

const StatCard = memo(({ label, value }: StatCardProps) => (
  <div className="dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
    <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
  </div>
))

export default StatCard