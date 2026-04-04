import { memo } from 'react'
import { type RecentPatientsProps, OUTCOME_STYLES} from '../types/types'
import type { Patient } from 'shell/patientTypes'

const RecentPatients = memo(({ patients }: RecentPatientsProps) => (
  <div className="dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 max-w-full">
    <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
      Recent patients
    </h2>

    <div className="w-full overflow-x-auto">
      <table className="scroll-auto" style={{minWidth:'400px', width:'100%'}}>
        <thead>
          <tr className="text-left">
            {['ID', 'Age/Gender', 'Condition', 'Outcome', 'Cost'].map((h) => (
              <th
                key={h}
                className="text-xs text-gray-400 dark:text-gray-500 font-medium pb-3 whitespace-nowrap"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
          {patients.map((p: Patient) => (
            <tr key={p.id} className="text-sm">
              <td className="py-2.5 whitespace-nowrap text-gray-900 dark:text-white font-medium">
                #{p.id.padStart(4, '0')}
              </td>
              <td className="py-2.5 whitespace-nowrap text-gray-500 dark:text-gray-400">
                {p.age} {p.gender[0]}
              </td>
              <td className="py-2.5 whitespace-nowrap text-gray-600 dark:text-gray-300">
                {p.condition}
              </td>
              <td className="py-2.5 whitespace-nowrap">
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${OUTCOME_STYLES[p.outcome]}`}
                >
                  {p.outcome}
                </span>
              </td>
              <td className="py-2.5 whitespace-nowrap text-gray-600 dark:text-gray-300">
                ${p.cost.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
))

export default RecentPatients