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

export const OUTCOME_STYLES: Record<string, string> = {
  Recovered: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  Stable:    'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  Critical:  'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
  Deceased:  'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400',
}


export interface StatCardProps {
  label: string
  value: string
  sub?: string
  subColor?: string
}

export interface BarRowProps {
  label: string
  value: number
  max: number
  color: string
  suffix?: string
  labelWidth?: string
}

export interface RecentPatientsProps {
  patients: Patient[]
}


export const OUTCOME_COLORS: Record<string, string> = {
  Recovered: 'bg-emerald-500',
  Stable:    'bg-blue-500',
  Critical:  'bg-red-500',
  Deceased:  'bg-gray-400',
}

export interface OutcomeBreakdownProps {
  byOutcome: Record<string, number>
  total: number
}


export interface TopConditionsProps {
  byCondition: [string, number][]
}

export interface Headers{
  lineOne: string
  label: string
}