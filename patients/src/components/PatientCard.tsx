import { memo } from 'react'
import { OUTCOME_STYLES, type PatientCardProps } from '../types/types'


const PatientCard = memo(({ patient, onClick }: PatientCardProps) => (
  <div
    onClick={() => onClick(patient)}
    className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 cursor-pointer hover:shadow-md hover:border-emerald-300 dark:hover:border-emerald-700 transition-all"
  >
    <div className="flex items-center justify-between mb-3">
      <div className="w-9 h-9 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center text-sm font-semibold text-emerald-700 dark:text-emerald-400">
        {patient.gender[0]}
      </div>
      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${OUTCOME_STYLES[patient.outcome]}`}>
        {patient.outcome}
      </span>
    </div>
    <p className="text-sm font-semibold text-gray-900 dark:text-white">#{patient.id.padStart(4,'0')}</p>
    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{patient.age}y · {patient.gender}</p>
    <p className="text-xs text-gray-600 dark:text-gray-300 mt-2 font-medium">{patient.condition}</p>
    <div className="flex justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400">
      <span>${patient.cost.toLocaleString()}</span>
      <span>{patient.lengthOfStay}d</span>
      <span>★{patient.satisfaction}</span>
    </div>
  </div>
))

export default PatientCard