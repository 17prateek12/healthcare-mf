import { useMemo } from 'react'
import useStore from 'shell/store'
import type { Patient } from 'shell/patientTypes'
import StatCard from '../components/StatCard'
import RecentPatients from '../components/RecentPatients'
import OutcomeBreakdown from '../components/OutcomeBreakdown'
import TopConditions from '../components/TopConditions'
import Header from '../components/Header'
import type { User } from 'firebase/auth'

export default function DashBoard() {
  const allPatients = useStore((s: { allPatients: Patient[] }) => s.allPatients)
  const user = useStore((s: { user: User | null }) => s.user)

  const stats = useMemo(() => {
    const total = allPatients.length
    const avgCost = allPatients.reduce((sum: number, p: Patient) => sum + p.cost, 0) / total
    const avgSat = allPatients.reduce((sum: number, p: Patient) => sum + p.satisfaction, 0) / total
    const readmRate = (allPatients.filter((p: Patient) => p.readmission).length / total) * 100

    const byOutcome = allPatients.reduce((acc: Record<string, number>, p: Patient) => {
      acc[p.outcome] = (acc[p.outcome] || 0) + 1
      return acc
    }, {})

    const byCondition = (Object.entries(
      allPatients.reduce((acc: Record<string, number>, p: Patient) => {
        acc[p.condition] = (acc[p.condition] || 0) + 1
        return acc
      }, {} as Record<string, number>)
    ) as [string, number][]).sort((a, b) => b[1] - a[1]).slice(0, 4)

    const recent = allPatients.slice(0, 5)

    return { total, avgCost, avgSat, readmRate, byOutcome, byCondition, recent }
  }, [allPatients])

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const email = user?.email ?? 'Doctor'

  return (
    <div className="p-6 space-y-6">

      {/* Header */}
      <Header lineOne={`${greeting}, ${email}`} label="Here's what's happening across your patient records today" />

      {/* Stat cards */}
      <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))' }}>
        <StatCard
          label="Total patients" value={stats.total.toLocaleString()}
          sub="All records loaded"
          subColor="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
        />
        <StatCard
          label="Avg treatment cost" value={`$${Math.round(stats.avgCost).toLocaleString()}`}
          sub="+3% vs average"
          subColor="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
        />
        <StatCard
          label="Readmission rate" value={`${stats.readmRate.toFixed(1)}%`}
          sub="Above 25% threshold"
          subColor="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
        />
        <StatCard
          label="Avg satisfaction" value={`${stats.avgSat.toFixed(1)} / 5`}
          sub="Acceptable range"
          subColor="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
        />
      </div>

      {/* Bottom grid */}
      <div className="grid gap-6 md:grid-cols-2 grid-cols-1">
        <RecentPatients patients={stats.recent} />
        <div className="space-y-4">
          <OutcomeBreakdown byOutcome={stats.byOutcome} total={stats.total} />
          <TopConditions byCondition={stats.byCondition} />
        </div>
      </div>

    </div>
  )
}