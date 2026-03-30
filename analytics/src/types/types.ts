export interface Patient {
  id: string
  age: number
  gender: string
  condition: string
  procedure: string
  cost: number
  lengthOfStay: number
  readmission: boolean
  outcome: string
  satisfaction: number
}

export const OUTCOME_COLORS: Record<string, string> = {
  Recovered: 'bg-emerald-500',
  Stable:    'bg-blue-500',
  Critical:  'bg-red-500',
  Deceased:  'bg-gray-400',
}

export interface StatCardProps {
  label: string
  value: string
}

export interface BarProps {
  label: string
  value: number
  max: number
  color: string
  prefix?: string
}

export interface PatientsByConditionProps {
  byCondition: [string, number][]
}

export interface OutcomeDistributionProps {
  byOutcome: Record<string, number>
  total: number
}

export interface ProcedureCost {
  procedure: string
  avg: number
}

export interface AvgCostByProcedureProps {
  avgCostByProcedure: ProcedureCost[]
}

export interface ReadmissionRate {
  condition: string
  rate: number
}

export interface ReadmissionByConditionProps {
  readmByCondition: ReadmissionRate[]
}

export interface SatisfactionItem {
  star: number
  count: number
}

export interface PatientSatisfactionProps {
  bySatisfaction: SatisfactionItem[]
  avgSat: number
}