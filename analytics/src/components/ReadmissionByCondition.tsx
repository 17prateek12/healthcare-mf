import { memo } from 'react'
import Bar from './Bar'
import { type ReadmissionByConditionProps, type ReadmissionRate } from '../types/types'

const ReadmissionByCondition = memo(({ readmByCondition, glass }: ReadmissionByConditionProps & { glass?: boolean }) => (
    <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
        <h2 className="text-sm font-semibold text-white mb-4">Readmission rate by condition</h2>
        <div className="space-y-3">
            {readmByCondition.map(({ condition, rate }: ReadmissionRate) => (
                <Bar
                    key={condition}
                    label={condition}
                    value={rate}
                    max={100}
                    color={rate > 25 ? 'bg-red-500' : rate > 15 ? 'bg-amber-500' : 'bg-emerald-500'}
                    suffix="%"
                />
            ))}
        </div>
    </div>
))

export default ReadmissionByCondition
