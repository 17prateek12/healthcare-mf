import { motion } from 'framer-motion'
import { memo } from 'react'
import { type BarProps } from '../types/types'

const Bar = memo(({ label, value, max, color, prefix = '', suffix = '' }: BarProps & { suffix?: string }) => {
    const pct = (value / max) * 100

    return (
        <div className="flex items-center gap-3">
            <span className="text-sm text-slate-300 w-32 truncate shrink-0">{label}</span>

            <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className={`h-full ${color} rounded-full`}
                />
            </div>

            <span className="text-sm font-medium text-white w-20 text-right shrink-0">
                {prefix}{value > 999 ? value.toLocaleString() : value}{suffix}
            </span>
        </div>
    )
})

export default Bar
