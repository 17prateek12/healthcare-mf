import { memo } from 'react';
import Bar from './Bar';
import { type AvgCostByProcedureProps, type ProcedureCost } from '../types/types';

const AvgCostByProcedure = memo(({ avgCostByProcedure }: AvgCostByProcedureProps) => (
  <div>
    <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Avg cost by procedure</h2>
    <div className="space-y-3">
      {avgCostByProcedure.map(({ procedure, avg }: ProcedureCost) => (
        <Bar
          key={procedure}
          label={procedure}
          value={avg}
          max={avgCostByProcedure[0].avg}
          color="bg-blue-500"
          prefix="$"
        />
      ))}
    </div>
  </div>
))

export default AvgCostByProcedure