import { useMemo, useState } from 'react'
import useStore from 'shell/store'
import { motion, AnimatePresence } from 'framer-motion'
import type { Patient } from 'shell/patientTypes'
import StatCard from '../components/StatCard'
import PatientsByCondition from '../components/PatientsByCondition'
import OutcomeDistribution from '../components/OutcomeDistribution'
import AvgCostByProcedure from '../components/AvgCostByProcedure'
import ReadmissionByCondition from '../components/ReadmissionByCondition'
import PatientSatisfaction from '../components/PatientSatisfaction'
import { LiveTrendGraph } from '../components/LiveTrendGraph'
import { RiskHeatmap } from '../components/RiskHeatmap'
import { AIInsights } from '../components/AIInsights'
import Header from "home/Header"

const MODES = ['Overview', 'Trends', 'Risk', 'AI'] as const
type Mode = typeof MODES[number]

const MODE_META: Record<Mode, { icon: string; desc: string }> = {
    Overview: { icon: '◈', desc: 'Summary stats' },
    Trends:   { icon: '⟋', desc: 'Cost & stay over time' },
    Risk:     { icon: '⚠', desc: 'Readmission heatmap' },
    AI:       { icon: '✦', desc: 'Smart insights' },
}

export default function AnalyticsPage() {
    const allPatients = useStore((s: { allPatients: Patient[] }) => s.allPatients)
    const [mode, setMode] = useState<Mode>('Overview')

    const stats = useMemo(() => {
        const total = allPatients.length
        const avgCost = allPatients.reduce((s: number, p: Patient) => s + p.cost, 0) / total
        const avgStay = allPatients.reduce((s: number, p: Patient) => s + p.lengthOfStay, 0) / total
        const avgSat  = allPatients.reduce((s: number, p: Patient) => s + p.satisfaction, 0) / total
        const readmRate = (allPatients.filter((p: Patient) => p.readmission).length / total) * 100

        const byCondition = (Object.entries(
            allPatients.reduce((acc: Record<string, number>, p: Patient) => {
                acc[p.condition] = (acc[p.condition] || 0) + 1; return acc
            }, {} as Record<string, number>)
        ) as [string, number][]).sort((a, b) => b[1] - a[1])

        const byOutcome = allPatients.reduce((acc: Record<string, number>, p: Patient) => {
            acc[p.outcome] = (acc[p.outcome] || 0) + 1; return acc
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
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-6 text-white space-y-6">
            <Header
                lineOne="Analytics Intelligence Center"
                label={`Computed from all ${stats.total.toLocaleString()} patient records`}
            />

            {/* KPI cards — always visible */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard label="Total patients"   value={stats.total.toLocaleString()} />
                <StatCard label="Avg cost"         value={`$${Math.round(stats.avgCost).toLocaleString()}`} />
                <StatCard label="Avg stay"         value={`${stats.avgStay.toFixed(1)} days`} />
                <StatCard label="Readmission rate" value={`${stats.readmRate.toFixed(1)}%`} trend={stats.readmRate > 20 ? 'up' : 'down'} />
            </div>

            {/* Mode tabs */}
            <div className="flex flex-wrap gap-2">
                {MODES.map((item) => (
                    <button
                        key={item}
                        onClick={() => setMode(item)}
                        className={`group flex items-center gap-2 rounded-2xl px-4 py-2 text-sm border transition-all duration-200 ${
                            mode === item
                                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                                : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                        }`}
                    >
                        <span className="text-xs opacity-60">{MODE_META[item].icon}</span>
                        {item}
                        {mode !== item && (
                            <span className="hidden group-hover:inline text-[11px] text-slate-400 ml-1">
                                {MODE_META[item].desc}
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {/* Mode content */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={mode}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                >
                    {mode === 'Overview' && (
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                            <PatientsByCondition byCondition={stats.byCondition} />
                            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 space-y-6">
                                <OutcomeDistribution byOutcome={stats.byOutcome} total={stats.total} />
                                <AvgCostByProcedure avgCostByProcedure={stats.avgCostByProcedure} />
                            </div>
                            <ReadmissionByCondition readmByCondition={stats.readmByCondition} />
                            <PatientSatisfaction bySatisfaction={stats.bySatisfaction} avgSat={stats.avgSat} />
                        </div>
                    )}

                    {mode === 'Trends' && (
                        <div className="space-y-6">
                            <LiveTrendGraph allPatients={allPatients} />
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                                <AvgCostByProcedure avgCostByProcedure={stats.avgCostByProcedure} glass />
                                <PatientSatisfaction bySatisfaction={stats.bySatisfaction} avgSat={stats.avgSat} glass />
                            </div>
                        </div>
                    )}

                    {mode === 'Risk' && (
                        <div className="space-y-6">
                            <RiskHeatmap readmByCondition={stats.readmByCondition} byCondition={stats.byCondition} />
                            <ReadmissionByCondition readmByCondition={stats.readmByCondition} glass />
                        </div>
                    )}

                    {mode === 'AI' && (
                        <AIInsights stats={stats} allPatients={allPatients} />
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    )
}
