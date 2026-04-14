import { memo } from 'react'
import Bar from './Bar'
import { type AvgCostByProcedureProps, type ProcedureCost } from '../types/types'

const AvgCostByProcedure = memo(({ avgCostByProcedure, glass }: AvgCostByProcedureProps & { glass?: boolean }) => (
    <div className={glass ? 'rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5' : ''}>
        <h2 className="text-sm font-semibold text-white mb-3">Avg cost by procedure</h2>
        <div className="space-y-3">
            {avgCostByProcedure.map(({ procedure, avg }: ProcedureCost) => (
                <Bar
                    key={procedure}
                    label={procedure}
                    value={avg}
                    max={avgCostByProcedure[0].avg}
                    color="bg-violet-500"
                    prefix="$"
                />
            ))}
        </div>
    </div>
))

export default AvgCostByProcedure
