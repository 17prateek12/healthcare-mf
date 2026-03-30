import { memo } from 'react'
import { type PatientGridProps, type Patient } from '../types/types'
import PatientCard from './PatientCard'

const PatientGrid = memo(({ patients, onSelect }: PatientGridProps) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
    {patients.map((p: Patient) => (
      <PatientCard key={p.id} patient={p} onClick={onSelect} />
    ))}
  </div>
))

export default PatientGrid