import { memo } from 'react'
import { OUTCOME_COLORS, type OutcomeDistributionProps } from '../types/types'

const OutcomeDistribution = memo(({ byOutcome, total }: OutcomeDistributionProps) => (
  <div>
    <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Outcome distribution</h2>
    <div className="flex gap-6">
      <div className="w-24 h-24 rounded-full border-[10px] border-emerald-500 flex items-center justify-center shrink-0">
        <div className="text-center">
          <p className="text-base font-bold text-gray-900 dark:text-white">{(total / 1000).toFixed(0)}k</p>
          <p className="text-[10px] text-gray-400">patients</p>
        </div>
      </div>
      <div className="flex-1 space-y-2.5">
        {Object.entries(byOutcome).map(([outcome, count]: [string, number]) => (
          <div key={outcome} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className={`w-2.5 h-2.5 rounded-full ${OUTCOME_COLORS[outcome] ?? 'bg-gray-400'}`} />
              <span className="text-gray-600 dark:text-gray-300">{outcome}</span>
            </div>
            <span className="font-medium text-gray-900 dark:text-white">
              {Math.round((count / total) * 100)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
))

export default OutcomeDistribution