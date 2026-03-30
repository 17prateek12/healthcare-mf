import { memo } from 'react'
import BarRow from './BarRow'
import { OUTCOME_COLORS, type OutcomeBreakdownProps } from '../types/types'


const OutcomeBreakdown = memo(({ byOutcome, total }: OutcomeBreakdownProps) => (
  <div className="dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
    <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Outcome breakdown</h2>
    <div className="space-y-3">
      {Object.entries(byOutcome).map(([outcome, count]: [string, number]) => (
        <BarRow
          key={outcome}
          label={outcome}
          value={Math.round((count / total) * 100)}
          max={100}
          color={OUTCOME_COLORS[outcome] ?? 'bg-gray-400'}
          suffix=""
          labelWidth="w-20"
        />
      ))}
    </div>
  </div>
))

export default OutcomeBreakdown