import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import type { Patient } from 'shell/patientTypes'

interface Props {
    allPatients: Patient[]
}

const W = 800
const H = 240
const PAD = { top: 20, right: 20, bottom: 40, left: 60 }
const INNER_W = W - PAD.left - PAD.right
const INNER_H = H - PAD.top - PAD.bottom

function normalize(val: number, min: number, max: number) {
    return max === min ? 0 : (val - min) / (max - min)
}

function buildPath(points: { x: number; y: number }[]) {
    if (!points.length) return ''
    return points.reduce((d, p, i) =>
        i === 0 ? `M ${p.x} ${p.y}` : `${d} L ${p.x} ${p.y}`, ''
    )
}

function buildArea(points: { x: number; y: number }[], bottom: number) {
    if (!points.length) return ''
    const line = buildPath(points)
    return `${line} L ${points[points.length - 1].x} ${bottom} L ${points[0].x} ${bottom} Z`
}

export function LiveTrendGraph({ allPatients }: Props) {
    const [hovered, setHovered] = useState<number | null>(null)

    // sample down to max 60 points for perf
    const sampled = useMemo(() => {
        const step = Math.max(1, Math.floor(allPatients.length / 60))
        return allPatients.filter((_, i) => i % step === 0)
    }, [allPatients])

    const { costPoints, stayPoints, xLabels, costRange, tooltip } = useMemo(() => {
        const costs = sampled.map(p => p.cost)
        const stays = sampled.map(p => p.lengthOfStay)

        const minCost = Math.min(...costs), maxCost = Math.max(...costs)
        const minStay = Math.min(...stays), maxStay = Math.max(...stays)

        const costPoints = sampled.map((_, i) => ({
            x: PAD.left + (i / (sampled.length - 1)) * INNER_W,
            y: PAD.top + (1 - normalize(costs[i], minCost, maxCost)) * INNER_H,
        }))

        const stayPoints = sampled.map((_, i) => ({
            x: PAD.left + (i / (sampled.length - 1)) * INNER_W,
            y: PAD.top + (1 - normalize(stays[i], minStay, maxStay)) * INNER_H,
        }))

        const xLabels = [0, 0.25, 0.5, 0.75, 1].map(t => ({
            x: PAD.left + t * INNER_W,
            label: `#${Math.round(t * (sampled.length - 1)) + 1}`,
        }))

        const yLabels = [0, 0.25, 0.5, 0.75, 1].map(t => ({
            y: PAD.top + t * INNER_H,
            label: `$${Math.round(minCost + (1 - t) * (maxCost - minCost)).toLocaleString()}`,
        }))

        const tooltip = hovered !== null ? {
            x: costPoints[hovered]?.x,
            costY: costPoints[hovered]?.y,
            stayY: stayPoints[hovered]?.y,
            cost: costs[hovered],
            stay: stays[hovered],
        } : null

        return { costPoints, stayPoints, xLabels, yLabels, costRange: { min: minCost, max: maxCost }, tooltip }
    }, [sampled, hovered])

    const bottom = PAD.top + INNER_H

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative w-full rounded-3xl border border-cyan-500/20 bg-white/5 backdrop-blur-xl p-4"
        >
            {/* legend */}
            <div className="flex gap-5 mb-3 px-1">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="w-6 h-[2px] bg-cyan-400 rounded-full inline-block" /> Avg Cost
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="w-6 h-[2px] bg-emerald-400 rounded-full inline-block" /> Length of Stay
                </div>
            </div>

            {/* scanning line */}
            <motion.div
                className="absolute top-[52px] bottom-[16px] w-[2px] bg-cyan-400/50 blur-[1px] z-10 pointer-events-none"
                initial={{ left: '16px' }}
                animate={{ left: 'calc(100% - 16px)' }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            />

            <svg
                viewBox={`0 0 ${W} ${H}`}
                className="w-full"
                style={{ height: 260 }}
                onMouseLeave={() => setHovered(null)}
            >
                <defs>
                    <linearGradient id="costGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="stayGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                </defs>

                {/* grid lines */}
                {[0, 0.25, 0.5, 0.75, 1].map(t => {
                    const y = PAD.top + t * INNER_H
                    const cost = Math.round(
                        costRange.min + (1 - t) * (costRange.max - costRange.min)
                    )
                    return (
                        <g key={t}>
                            <line x1={PAD.left} x2={PAD.left + INNER_W} y1={y} y2={y}
                                stroke="rgba(255,255,255,0.06)" strokeWidth={1} />
                            <text x={PAD.left - 8} y={y + 4} textAnchor="end"
                                fontSize={10} fill="#64748b">
                                ${(cost / 1000).toFixed(0)}k
                            </text>
                        </g>
                    )
                })}

                {/* x labels */}
                {xLabels.map(({ x, label }) => (
                    <text key={label} x={x} y={bottom + 20} textAnchor="middle"
                        fontSize={10} fill="#64748b">{label}</text>
                ))}

                {/* cost area */}
                <motion.path
                    d={buildArea(costPoints, bottom)}
                    fill="url(#costGrad)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                />

                {/* stay area */}
                <motion.path
                    d={buildArea(stayPoints, bottom)}
                    fill="url(#stayGrad)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                />

                {/* cost line — animated draw */}
                <motion.path
                    d={buildPath(costPoints)}
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth={2}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.4, ease: 'easeOut' }}
                />

                {/* stay line */}
                <motion.path
                    d={buildPath(stayPoints)}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.4, delay: 0.2, ease: 'easeOut' }}
                />

                {/* invisible hover zones */}
                {costPoints.map((p, i) => (
                    <rect
                        key={i}
                        x={p.x - (INNER_W / costPoints.length) / 2}
                        y={PAD.top}
                        width={INNER_W / costPoints.length}
                        height={INNER_H}
                        fill="transparent"
                        onMouseEnter={() => setHovered(i)}
                    />
                ))}

                {/* tooltip */}
                {tooltip && (
                    <g>
                        <line x1={tooltip.x} x2={tooltip.x} y1={PAD.top} y2={bottom}
                            stroke="rgba(255,255,255,0.15)" strokeWidth={1} strokeDasharray="4 3" />
                        <circle cx={tooltip.x} cy={tooltip.costY} r={4} fill="#06b6d4" />
                        <circle cx={tooltip.x} cy={tooltip.stayY} r={4} fill="#10b981" />
                        <rect x={tooltip.x + 8} y={tooltip.costY - 28} width={110} height={44}
                            rx={6} fill="rgba(15,23,42,0.9)" stroke="rgba(255,255,255,0.1)" strokeWidth={1} />
                        <text x={tooltip.x + 14} y={tooltip.costY - 12} fontSize={10} fill="#06b6d4">
                            Cost: ${tooltip.cost.toLocaleString()}
                        </text>
                        <text x={tooltip.x + 14} y={tooltip.costY + 4} fontSize={10} fill="#10b981">
                            Stay: {tooltip.stay} days
                        </text>
                    </g>
                )}
            </svg>
        </motion.div>
    )
}