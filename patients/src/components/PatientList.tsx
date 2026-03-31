import { memo } from 'react'
import { type PatientListProps, type Patient } from '../types/types'
import PatientRow from './PatientRow'

const PatientList = memo(({ patients, onSelect }: PatientListProps) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
    <div className="overflow-x-auto">  {/* ← scroll wrapper here */}
      <table className="w-full min-w-[640px]">  {/* ← min-w forces scroll before squishing */}
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
            {['ID','Age/G','Condition','Procedure','Outcome','Cost','Sat'].map(h => (
              <th key={h} className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {patients.map((p: Patient) => (
            <PatientRow key={p.id} patient={p} onClick={onSelect} />
          ))}
        </tbody>
      </table>
    </div>
  </div>
))


export default PatientList