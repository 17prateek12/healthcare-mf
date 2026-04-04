import { useMemo, useCallback, useState, useEffect } from 'react';
import useStore from 'shell/store';
import type { Patient } from 'shell/patientTypes';
import { useInfinitePatients } from '../hooks/useInfinitePatients';
import ViewToggle from '../components/ViewToggle';
import PatientFilters from '../components/PatientFilters';
import PatientGrid from '../components/PatientGrid';
import PatientList from '../components/PatientList';
import PatientDetail from '../components/PatientDetail';
import InfiniteScrollSentinel from '../components/InfiniteScrollSentinel';
import Header from "home/Header";
import AddPatientButton from '../components/AddPatientButton';


export default function PatientPage() {
  const addPatient = useStore((s: { addPatient: (p: Patient) => void }) => s.addPatient);
  const allPatients = useStore((s: { allPatients: Patient[] }) => s.allPatients)
  const viewMode = useStore((s: { viewMode: 'grid' | 'list' }) => s.viewMode)
  const setViewMode = useStore((s: { setViewMode: (m: 'grid' | 'list') => void }) => s.setViewMode)
  const searchQuery = useStore((s: { searchQuery: string }) => s.searchQuery)
  const setSearchQuery = useStore((s: { setSearchQuery: (q: string) => void }) => s.setSearchQuery)
  const filterCondition = useStore((s: { filterCondition: string }) => s.filterCondition)
  const setFilterCondition = useStore((s: { setFilterCondition: (c: string) => void }) => s.setFilterCondition)
  const filterOutcome = useStore((s: { filterOutcome: string }) => s.filterOutcome)
  const setFilterOutcome = useStore((s: { setFilterOutcome: (o: string) => void }) => s.setFilterOutcome)

  const [selected, setSelected] = useState<Patient | null>(null)
  const handleSelect = useCallback((p: Patient) => setSelected(p), [])
  const handleBack = useCallback(() => setSelected(null), [])

  const filtered = useMemo(() => {
    let r = allPatients
    if (searchQuery) r = r.filter((p: Patient) => p.id.includes(searchQuery) || p.condition.toLowerCase().includes(searchQuery.toLowerCase()))
    if (filterCondition) r = r.filter((p: Patient) => p.condition === filterCondition)
    if (filterOutcome) r = r.filter((p: Patient) => p.outcome === filterOutcome)
    return r
  }, [allPatients, searchQuery, filterCondition, filterOutcome])

  const { patients, hasMore, loadMore, reset } = useInfinitePatients(filtered)

  // Reset when filters change
  useEffect(() => { reset() }, [filtered, reset])

  if (selected) return <PatientDetail patient={selected} onBack={handleBack} />

  return (
    <div className="p-6 space-y-4">

      <div className="flex items-center justify-between">
        <Header lineOne={'Patients'} label={`Showing ${patients.length} of ${filtered.length} records`} />
        <div className="flex items-center gap-2">
        <ViewToggle viewMode={viewMode} onToggle={setViewMode} />
        <AddPatientButton allPatients={allPatients} addPatient={addPatient} />
        </div>
      </div>

      <PatientFilters
        searchQuery={searchQuery}
        filterCondition={filterCondition}
        filterOutcome={filterOutcome}
        onSearch={setSearchQuery}
        onCondition={setFilterCondition}
        onOutcome={setFilterOutcome}
      />

      {viewMode === 'grid'
        ? <PatientGrid patients={patients} onSelect={handleSelect} />
        : <PatientList patients={patients} onSelect={handleSelect} />
      }

      <InfiniteScrollSentinel
        hasMore={hasMore}
        total={filtered.length}
        onLoadMore={loadMore}
      />

    </div>
  )
}