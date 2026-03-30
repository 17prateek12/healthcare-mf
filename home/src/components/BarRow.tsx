import { memo } from 'react'
import { type BarRowProps } from '../types/types'

const BarRow = memo(({ label, value, max, color, suffix = '', labelWidth = 'w-28' }: BarRowProps) => (
  <div className="flex items-center gap-3">
    <span className={`text-sm text-gray-600 dark:text-gray-300 ${labelWidth} truncate shrink-0`}>
      {label}
    </span>
    <div className="flex-1 h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
      <div
        className={`h-full ${color} rounded-full transition-all`}
        style={{ width: `${(value / max) * 100}%` }}
      />
    </div>
    <span className="text-sm font-medium text-gray-900 dark:text-white w-14 text-right shrink-0">
      {suffix}{value > 999 ? value.toLocaleString() : value}
    </span>
  </div>
))

export default BarRow