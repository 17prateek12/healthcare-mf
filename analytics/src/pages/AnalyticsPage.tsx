import { useMemo } from 'react'
import useStore from 'shell/store'
import type { Patient } from 'shell/patientTypes'
import StatCard from '../components/StatCard'
import PatientsByCondition from '../components/PatientsByCondition'
import OutcomeDistribution from '../components/OutcomeDistribution'
import AvgCostByProcedure from '../components/AvgCostByProcedure'
import ReadmissionByCondition from '../components/ReadmissionByCondition'
import PatientSatisfaction from '../components/PatientSatisfaction'
import Header from "home/Header"

export default function AnalyticsPage() {
    const allPatients = useStore((s: { allPatients: Patient[] }) => s.allPatients)

    const stats = useMemo(() => {
        const total = allPatients.length
        const avgCost = allPatients.reduce((s: number, p: Patient) => s + p.cost, 0) / total
        const avgStay = allPatients.reduce((s: number, p: Patient) => s + p.lengthOfStay, 0) / total
        const avgSat = allPatients.reduce((s: number, p: Patient) => s + p.satisfaction, 0) / total
        const readmRate = (allPatients.filter((p: Patient) => p.readmission).length / total) * 100

        const byCondition = (Object.entries(
            allPatients.reduce((acc: Record<string, number>, p: Patient) => {
                acc[p.condition] = (acc[p.condition] || 0) + 1
                return acc
            }, {} as Record<string, number>)
        ) as [string, number][]).sort((a, b) => b[1] - a[1])

        const byOutcome = allPatients.reduce((acc: Record<string, number>, p: Patient) => {
            acc[p.outcome] = (acc[p.outcome] || 0) + 1
            return acc
        }, {} as Record<string, number>)

        const readmByCondition = (Object.entries(
            allPatients.reduce((acc: Record<string, { total: number; readmit: number }>, p: Patient) => {
                if (!acc[p.condition]) acc[p.condition] = { total: 0, readmit: 0 }
                acc[p.condition].total++
                if (p.readmission) acc[p.condition].readmit++
                return acc
            }, {} as Record<string, { total: number; readmit: number }>)
        ) as [string, { total: number; readmit: number }][])
            .map(([condition, { total, readmit }]) => ({
                condition,
                rate: Math.round((readmit / total) * 1000) / 10,
            }))
            .sort((a, b) => b.rate - a.rate)

        const bySatisfaction = [5, 4, 3, 2, 1].map(star => ({
            star,
            count: allPatients.filter((p: Patient) => p.satisfaction === star).length,
        }))

        const avgCostByProcedure = (Object.entries(
            allPatients.reduce((acc: Record<string, { total: number; count: number }>, p: Patient) => {
                if (!acc[p.procedure]) acc[p.procedure] = { total: 0, count: 0 }
                acc[p.procedure].total += p.cost
                acc[p.procedure].count++
                return acc
            }, {} as Record<string, { total: number; count: number }>)
        ) as [string, { total: number; count: number }][])
            .map(([procedure, { total, count }]) => ({
                procedure,
                avg: Math.round(total / count),
            }))
            .sort((a, b) => b.avg - a.avg)
            .slice(0, 4)

        return { total, avgCost, avgStay, avgSat, readmRate, byCondition, byOutcome, readmByCondition, bySatisfaction, avgCostByProcedure }
    }, [allPatients])

    return (
        <div className="p-6 space-y-6">
            <Header lineOne='Analytics' label={`Computed from all ${stats.total.toLocaleString()} patient records`} />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard label="Total patients" value={stats.total.toLocaleString()} />
                <StatCard label="Avg cost" value={`$${Math.round(stats.avgCost).toLocaleString()}`} />
                <StatCard label="Avg stay" value={`${stats.avgStay.toFixed(1)} days`} />
                <StatCard label="Readmission rate" value={`${stats.readmRate.toFixed(1)}%`} />
            </div>

            <div className="grid lg:grid-cols-2 gap-6">

                <PatientsByCondition byCondition={stats.byCondition} />
                <div className="dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 space-y-6">
                    <OutcomeDistribution byOutcome={stats.byOutcome} total={stats.total} />
                    <AvgCostByProcedure avgCostByProcedure={stats.avgCostByProcedure} />
                </div>

                <ReadmissionByCondition readmByCondition={stats.readmByCondition} />
                <PatientSatisfaction bySatisfaction={stats.bySatisfaction} avgSat={stats.avgSat} />

            </div>
        </div>
    )
}