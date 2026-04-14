import { memo } from 'react'
import Bar from './Bar'
import { type PatientSatisfactionProps, type SatisfactionItem } from '../types/types'

const STAR_COLORS = ['bg-emerald-500', 'bg-cyan-500', 'bg-amber-400', 'bg-orange-400', 'bg-red-400']

const PatientSatisfaction = memo(({ bySatisfaction, avgSat, glass }: PatientSatisfactionProps & { glass?: boolean }) => {
    const maxCount = Math.max(...bySatisfaction.map((s: SatisfactionItem) => s.count))

    return (
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
            <h2 className="text-sm font-semibold text-white mb-4">Patient satisfaction</h2>
            <div className="space-y-3">
                {bySatisfaction.map(({ star, count }: SatisfactionItem, i: number) => (
                    <Bar
                        key={star}
                        label={`${'★'.repeat(star)}${'☆'.repeat(5 - star)}`}
                        value={count}
                        max={maxCount}
                        color={STAR_COLORS[i]}
                    />
                ))}
            </div>
            <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                <span className="text-sm text-slate-400">Average score</span>
                <span className="text-lg font-bold text-white">{avgSat.toFixed(1)} / 5</span>
            </div>
        </div>
    )
})

export default PatientSatisfaction
