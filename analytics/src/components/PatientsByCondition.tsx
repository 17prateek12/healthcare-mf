import { memo } from 'react';
import Bar from './Bar';
import { type PatientsByConditionProps } from '../types/types';

const PatientsByCondition = memo(({ byCondition }: PatientsByConditionProps) => (
  <div className="dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
    <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Patients by condition</h2>
    <div className="space-y-3">
      {byCondition.map(([condition, count]: [string, number]) => (
        <Bar
          key={condition}
          label={condition}
          value={count}
          max={byCondition[0][1]}
          color="bg-emerald-500"
        />
      ))}
    </div>
  </div>
))

export default PatientsByCondition