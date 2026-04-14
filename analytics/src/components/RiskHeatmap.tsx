import { memo } from 'react'
import { motion } from 'framer-motion'

interface ReadmissionRate {
    condition: string
    rate: number
}

interface Props {
    readmByCondition: ReadmissionRate[]
    byCondition: [string, number][]
}

function riskColor(rate: number): string {
    if (rate >= 30) return 'bg-red-500/80 border-red-400/40'
    if (rate >= 20) return 'bg-orange-500/70 border-orange-400/40'
    if (rate >= 10) return 'bg-amber-500/60 border-amber-400/40'
    return 'bg-emerald-500/50 border-emerald-400/30'
}

function riskLabel(rate: number): string {
    if (rate >= 30) return 'Critical'
    if (rate >= 20) return 'High'
    if (rate >= 10) return 'Medium'
    return 'Low'
}

function riskTextColor(rate: number): string {
    if (rate >= 30) return 'text-red-300'
    if (rate >= 20) return 'text-orange-300'
    if (rate >= 10) return 'text-amber-300'
    return 'text-emerald-300'
}

export const RiskHeatmap = memo(({ readmByCondition, byCondition }: Props) => {
    const patientMap = Object.fromEntries(byCondition)
    const maxRate = Math.max(...readmByCondition.map(r => r.rate))

    return (
        <div className="space-y-4">
            {/* legend */}
            <div className="flex items-center gap-6 text-xs text-slate-400">
                <span className="font-medium text-slate-300">Readmission risk</span>
                {[
                    { label: 'Low', cls: 'bg-emerald-500' },
                    { label: 'Medium', cls: 'bg-amber-500' },
                    { label: 'High', cls: 'bg-orange-500' },
                    { label: 'Critical', cls: 'bg-red-500' },
                ].map(({ label, cls }) => (
                    <span key={label} className="flex items-center gap-1.5">
                        <span className={`w-2.5 h-2.5 rounded-sm ${cls}`} />
                        {label}
                    </span>
                ))}
            </div>

            {/* heatmap grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
                {readmByCondition.map(({ condition, rate }, i) => (
                    <motion.div
                        key={condition}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: i * 0.05 }}
                        className={`relative rounded-2xl border p-4 space-y-2 ${riskColor(rate)}`}
                    >
                        {/* fill bar behind */}
                        <div
                            className="absolute inset-0 rounded-2xl opacity-20"
                            style={{
                                background: `linear-gradient(90deg, currentColor ${(rate / maxRate) * 100}%, transparent ${(rate / maxRate) * 100}%)`,
                            }}
                        />

                        <p className="relative text-xs text-white/70 truncate">{condition}</p>
                        <p className={`relative text-2xl font-bold ${riskTextColor(rate)}`}>
                            {rate}%
                        </p>
                        <div className="relative flex items-center justify-between">
                            <span className={`text-[11px] font-medium ${riskTextColor(rate)}`}>
                                {riskLabel(rate)}
                            </span>
                            <span className="text-[11px] text-white/40">
                                {(patientMap[condition] || 0).toLocaleString()} pts
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
})
