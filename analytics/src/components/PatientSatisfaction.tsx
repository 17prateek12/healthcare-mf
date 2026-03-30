import { memo } from 'react'
import Bar from './Bar'
import { type PatientSatisfactionProps, type SatisfactionItem } from '../types/types'

const PatientSatisfaction = memo(({ bySatisfaction, avgSat }: PatientSatisfactionProps) => {
  const maxCount = Math.max(...bySatisfaction.map((s: SatisfactionItem) => s.count))

  return (
    <div className="dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
      <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Patient satisfaction (1–5)</h2>
      <div className="space-y-3">
        {bySatisfaction.map(({ star, count }: SatisfactionItem) => (
          <Bar
            key={star}
            label={`★ ${star}`}
            value={count}
            max={maxCount}
            color="bg-emerald-500"
          />
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center">
        <span className="text-sm text-gray-500 dark:text-gray-400">Average score</span>
        <span className="text-lg font-bold text-gray-900 dark:text-white">{avgSat.toFixed(1)} / 5</span>
      </div>
    </div>
  )
})

export default PatientSatisfaction