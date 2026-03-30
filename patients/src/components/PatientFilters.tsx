import { memo } from 'react'
import { CONDITIONS, OUTCOMES, type PatientFilterProps } from '../types/types'


const PatientFilters = memo(({ searchQuery, filterCondition, filterOutcome, onSearch, onCondition, onOutcome }: PatientFilterProps) => (
  <div className="flex flex-wrap gap-3">
    <input
      type="text"
      placeholder="Search by ID or condition..."
      value={searchQuery}
      onChange={e => onSearch(e.target.value)}
      className="flex-1 min-w-[200px] px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
    />
    <select
      value={filterCondition}
      onChange={e => onCondition(e.target.value)}
      className="px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
    >
      <option value="">All conditions</option>
      {CONDITIONS.map(c => <option key={c}>{c}</option>)}
    </select>
    <select
      value={filterOutcome}
      onChange={e => onOutcome(e.target.value)}
      className="px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
    >
      <option value="">All outcomes</option>
      {OUTCOMES.map(o => <option key={o}>{o}</option>)}
    </select>
  </div>
))

export default PatientFilters