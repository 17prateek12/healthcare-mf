import { memo } from 'react';
import Bar from './Bar';
import { type ReadmissionByConditionProps, type ReadmissionRate } from '../types/types';

const ReadmissionByCondition = memo(({ readmByCondition }: ReadmissionByConditionProps) => (
    <div className="dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Readmission rate by condition</h2>
        <div className="space-y-3">
            {readmByCondition.map(({ condition, rate }: ReadmissionRate) => (
                <Bar
                    key={condition}
                    label={condition}
                    value={rate}
                    max={100}
                    color="bg-red-500"
                />
            ))}
        </div>
    </div>
))

export default ReadmissionByCondition