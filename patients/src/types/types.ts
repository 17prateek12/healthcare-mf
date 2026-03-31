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

export const CONDITIONS = ['Heart Disease','Diabetes','Fractured Arm','Stroke','Cancer','Hypertension','Appendicitis']
export const OUTCOMES   = ['Recovered','Stable','Critical','Deceased']

export interface InfiniteScrollProps {
  hasMore: boolean
  total: number
  onLoadMore: () => void
}

export interface ToggleProps {
  viewMode: 'grid' | 'list'
  onToggle: (mode: 'grid' | 'list') => void
}


export interface PatientFilterProps {
  searchQuery: string
  filterCondition: string
  filterOutcome: string
  onSearch: (q: string) => void
  onCondition: (c: string) => void
  onOutcome: (o: string) => void
}

export interface PatientCardProps {
  patient: Patient
  onClick: (p: Patient) => void
}

export interface PatientRowProps {
  patient: Patient
  onClick: (p: Patient) => void
}

export interface PatientGridProps {
  patients: Patient[]
  onSelect: (p: Patient) => void
}

export interface PatientListProps {
  patients: Patient[]
  onSelect: (p: Patient) => void
}

export interface PatientDetailProps {
  patient: Patient
  onBack: () => void
}

export type AddPatientProps = {
  existingIds: Set<string>;
  onCancel: () => void;
  onSave: (patient: Patient) => Promise<void> | void;
};

export type AddPatientButtonProps = {
  allPatients: Patient[];
  addPatient: (p: Patient) => void;
};

export type PanelButtonProps = {
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "icon";
};

export type PanelInputProps = {
  label: string;
  type?: string;
  value: string | number;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  min?: number;
  max?: number;
};
