import { memo, useMemo } from 'react'
import { motion } from 'framer-motion'
import type { Patient } from 'shell/patientTypes'

interface Stats {
    total: number
    avgCost: number
    avgStay: number
    avgSat: number
    readmRate: number
    byCondition: [string, number][]
    readmByCondition: { condition: string; rate: number }[]
    avgCostByProcedure: { procedure: string; avg: number }[]
    bySatisfaction: { star: number; count: number }[]
}

interface Props {
    stats: Stats
    allPatients: Patient[]
}

interface Insight {
    icon: string
    title: string
    body: string
    accent: string
    badge: string
    badgeColor: string
}

export const AIInsights = memo(({ stats, allPatients }: Props) => {
    const insights: Insight[] = useMemo(() => {
        const list: Insight[] = []

        // highest risk condition
        const topRisk = stats.readmByCondition[0]
        if (topRisk) {
            list.push({
                icon: '⚠',
                title: `${topRisk.condition} has highest readmission risk`,
                body: `At ${topRisk.rate}% readmission rate, patients with ${topRisk.condition} are being readmitted significantly more than average (${stats.readmRate.toFixed(1)}%). Consider post-discharge follow-up protocols for this cohort.`,
                accent: 'border-red-500/40 bg-red-500/10',
                badge: 'Risk Alert',
                badgeColor: 'bg-red-500/20 text-red-300',
            })
        }

        // most expensive procedure
        const topProcedure = stats.avgCostByProcedure[0]
        const cheapest = stats.avgCostByProcedure[stats.avgCostByProcedure.length - 1]
        if (topProcedure && cheapest) {
            const delta = topProcedure.avg - cheapest.avg
            list.push({
                icon: '💰',
                title: `${topProcedure.procedure} drives highest cost`,
                body: `Average cost of $${topProcedure.avg.toLocaleString()} vs $${cheapest.avg.toLocaleString()} for ${cheapest.procedure} — a $${delta.toLocaleString()} spread. Review ${topProcedure.procedure} utilisation for optimisation opportunities.`,
                accent: 'border-amber-500/40 bg-amber-500/10',
                badge: 'Cost',
                badgeColor: 'bg-amber-500/20 text-amber-300',
            })
        }

        // satisfaction skew
        const fiveStars = stats.bySatisfaction.find(s => s.star === 5)?.count ?? 0
        const oneStar   = stats.bySatisfaction.find(s => s.star === 1)?.count ?? 0
        const satRatio  = ((fiveStars / stats.total) * 100).toFixed(1)
        list.push({
            icon: '★',
            title: `${satRatio}% of patients rate care 5 stars`,
            body: `${fiveStars.toLocaleString()} patients gave top scores while ${oneStar.toLocaleString()} gave 1 star. Overall satisfaction average of ${stats.avgSat.toFixed(2)}/5 ${stats.avgSat >= 4 ? 'is strong — focus on maintaining it.' : 'has room to improve.'}`,
            accent: 'border-cyan-500/40 bg-cyan-500/10',
            badge: 'Satisfaction',
            badgeColor: 'bg-cyan-500/20 text-cyan-300',
        })

        // volume concentration
        const top3Volume = stats.byCondition.slice(0, 3).reduce((s, [, c]) => s + c, 0)
        const top3Pct = ((top3Volume / stats.total) * 100).toFixed(0)
        list.push({
            icon: '◈',
            title: `Top 3 conditions account for ${top3Pct}% of volume`,
            body: `${stats.byCondition[0]?.[0]}, ${stats.byCondition[1]?.[0]}, and ${stats.byCondition[2]?.[0]} together represent ${top3Volume.toLocaleString()} patients. Resource planning should weight these conditions heavily.`,
            accent: 'border-violet-500/40 bg-violet-500/10',
            badge: 'Volume',
            badgeColor: 'bg-violet-500/20 text-violet-300',
        })

        // avg stay vs readmission correlation hint
        list.push({
            icon: '⟋',
            title: `Avg stay of ${stats.avgStay.toFixed(1)} days with ${stats.readmRate.toFixed(1)}% readmission`,
            body: `${stats.readmRate > 20
                ? 'High readmission alongside current stay duration suggests patients may be discharged before full recovery. A targeted extension programme could reduce readmissions.'
                : 'Readmission rate is within acceptable range. Monitor discharge timing against condition-specific benchmarks.'}`,
            accent: 'border-emerald-500/40 bg-emerald-500/10',
            badge: 'Trend',
            badgeColor: 'bg-emerald-500/20 text-emerald-300',
        })

        return list
    }, [stats])

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="text-cyan-400 text-sm">✦</span>
                <span>Insights derived from {stats.total.toLocaleString()} patient records</span>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {insights.map((ins, i) => (
                    <motion.div
                        key={ins.title}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: i * 0.07 }}
                        className={`rounded-3xl border p-5 space-y-3 ${ins.accent}`}
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-2">
                                <span className="text-base">{ins.icon}</span>
                                <h3 className="text-sm font-semibold text-white leading-snug">{ins.title}</h3>
                            </div>
                            <span className={`shrink-0 text-[11px] font-medium px-2 py-0.5 rounded-full ${ins.badgeColor}`}>
                                {ins.badge}
                            </span>
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed">{ins.body}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    )
})
