import { memo } from 'react'
import { type PatientRowProps, OUTCOME_STYLES } from '../types/types'

const PatientRow = memo(({ patient, onClick }: PatientRowProps) => (
  <tr
    onClick={() => onClick(patient)}
    className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer transition-colors"
  >
    <td className="py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">#{patient.id.padStart(4,'0')}</td>
    <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-400">{patient.age}/{patient.gender[0]}</td>
    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-300">{patient.condition}</td>
    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-300">{patient.procedure}</td>
    <td className="py-3 px-4">
      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${OUTCOME_STYLES[patient.outcome]}`}>
        {patient.outcome}
      </span>
    </td>
    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-300">${patient.cost.toLocaleString()}</td>
    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-300">★{patient.satisfaction}</td>
  </tr>
))

export default PatientRow