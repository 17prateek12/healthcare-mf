import { memo } from 'react'
import Bar from './Bar'
import { type PatientsByConditionProps } from '../types/types'

const PatientsByCondition = memo(({ byCondition, glass }: PatientsByConditionProps & { glass?: boolean }) => (
    <div className={glass
        ? 'rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5'
        : 'rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5'
    }>
        <h2 className="text-sm font-semibold text-white mb-4">Patients by condition</h2>
        <div className="space-y-3">
            {byCondition.map(([condition, count]: [string, number]) => (
                <Bar
                    key={condition}
                    label={condition}
                    value={count}
                    max={byCondition[0][1]}
                    color="bg-cyan-500"
                />
            ))}
        </div>
    </div>
))

export default PatientsByCondition
