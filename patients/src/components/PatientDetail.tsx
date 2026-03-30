import { memo } from 'react'
import useStore from 'shell/store'
import { type Patient, OUTCOME_STYLES, type PatientDetailProps } from '../types/types'

const PatientDetail = memo(({ patient, onBack }: PatientDetailProps) => {
  const avgSat = useStore((s: { allPatients: Patient[] }) =>
    s.allPatients.reduce((sum: number, p: Patient) => sum + p.satisfaction, 0) / s.allPatients.length
  )

  const details: [string, string][] = [
    ['Patient ID',     `#${patient.id.padStart(4,'0')}`],
    ['Age',            `${patient.age} years`],
    ['Gender',         patient.gender],
    ['Condition',      patient.condition],
    ['Procedure',      patient.procedure],
    ['Cost',           `$${patient.cost.toLocaleString()}`],
    ['Length of stay', `${patient.lengthOfStay} days`],
    ['Readmission',    patient.readmission ? 'Yes' : 'No'],
    ['Outcome',        patient.outcome],
  ]

  const timeline: { color: string; label: string; desc: string }[] = [
    { color: 'bg-emerald-500', label: 'Admitted',   desc: `${patient.condition} diagnosis confirmed` },
    { color: 'bg-blue-500',    label: 'Procedure',  desc: `${patient.procedure} performed` },
    ...(patient.readmission ? [{ color: 'bg-orange-500', label: 'Readmission', desc: 'Follow-up required' }] : []),
    { color: 'bg-emerald-500', label: 'Discharged', desc: `Outcome: ${patient.outcome} · Day ${patient.lengthOfStay}` },
  ]

  return (
    <div className="p-6 space-y-6 max-w-4xl">

      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
      >
        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
        </svg>
        Back to patients
      </button>

      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center text-lg font-bold text-emerald-700 dark:text-emerald-400">
              {patient.gender[0]}
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
                Patient #{patient.id.padStart(4,'0')}
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {patient.age} years old · {patient.gender} · Admitted {patient.lengthOfStay} days
              </p>
              <div className="flex gap-2 mt-2 flex-wrap">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${OUTCOME_STYLES[patient.outcome]}`}>
                  {patient.outcome}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                  {patient.condition}
                </span>
                {patient.readmission && (
                  <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
                    Readmitted
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="text-right text-sm text-gray-500 dark:text-gray-400">
            <p>ID: {patient.id.padStart(4,'0')}</p>
            <p>Satisfaction: {patient.satisfaction}/5</p>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4">
        {([
          { label: 'Treatment cost', value: `$${patient.cost.toLocaleString()}` },
          { label: 'Length of stay', value: `${patient.lengthOfStay} days` },
          { label: 'Satisfaction',   value: `${patient.satisfaction} / 5` },
        ] as { label: string; value: string }[]).map(({ label, value }) => (
          <div key={label} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 text-center">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">

        {/* Details */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Patient details</h2>
          <div className="space-y-3">
            {details.map(([label, value]) => (
              <div key={label} className="flex justify-between items-center text-sm border-b border-gray-50 dark:border-gray-700/50 pb-2 last:border-0">
                <span className="text-gray-500 dark:text-gray-400">{label}</span>
                {label === 'Outcome'
                  ? <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${OUTCOME_STYLES[value]}`}>{value}</span>
                  : <span className="font-medium text-gray-900 dark:text-white">{value}</span>
                }
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">

          {/* Satisfaction */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Satisfaction score</h2>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {patient.satisfaction}{' '}
              <span className="text-base font-normal text-gray-500">out of 5</span>
            </p>
            <div className="flex gap-1 mt-2">
              {[1,2,3,4,5].map(i => (
                <div key={i} className={`h-2 flex-1 rounded-full ${i <= patient.satisfaction ? 'bg-emerald-500' : 'bg-gray-200 dark:bg-gray-700'}`} />
              ))}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              {patient.satisfaction >= avgSat ? 'Above average' : 'Below average'} · avg is {avgSat.toFixed(1)}
            </p>
          </div>

          {/* Timeline */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Treatment timeline</h2>
            <div className="space-y-4">
              {timeline.map(({ color, label, desc }) => (
                <div key={label} className="flex gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${color} mt-1 shrink-0`} />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{label}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
})

export default PatientDetail