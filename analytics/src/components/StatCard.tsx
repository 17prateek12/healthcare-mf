import { memo } from 'react'
import { motion } from 'framer-motion'
import { type StatCardProps } from '../types/types'

const StatCard = memo(({ label, value, trend }: StatCardProps & { trend?: 'up' | 'down' }) => (
    <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4 space-y-1"
    >
        <p className="text-xs text-slate-400 uppercase tracking-wide">{label}</p>
        <div className="flex items-end gap-2">
            <p className="text-2xl font-bold text-white">{value}</p>
            {trend && (
                <span className={`text-xs mb-1 font-medium ${trend === 'up' ? 'text-red-400' : 'text-emerald-400'}`}>
                    {trend === 'up' ? '↑' : '↓'}
                </span>
            )}
        </div>
    </motion.div>
))

export default StatCard
