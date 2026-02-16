import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'
import { GlassCard } from '../components/Common'
import {
  Activity,
  BarChart3,
  TrendingUp,
  AlertCircle,
  Clock,
  Calendar,
  Download,
  FileSpreadsheet,
  FileText
} from 'lucide-react'
import { motion } from 'framer-motion'

export const Route = createFileRoute('/analytics')({
  component: AnalyticsPage,
})

function AnalyticsPage() {
  const { data: stats, isLoading: statsLoading, error: statsError } = useQuery({
    queryKey: ['stats'],
    queryFn: api.getStats,
    refetchInterval: 30000,
  })

  const { data: deployments } = useQuery({
    queryKey: ['deployments'],
    queryFn: () => api.getDeployments(),
  })

  const { data: incidents } = useQuery({
    queryKey: ['incidents'],
    queryFn: () => api.getDowntimeReports(),
  })

  if (statsLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-cyber-green border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (statsError) {
    return (
      <GlassCard className="flex flex-col items-center justify-center p-12 text-center">
        <AlertCircle size={48} className="text-alert-red mb-4" />
        <h2 className="text-xl font-bold text-white mb-2">Failed to Load Analytics</h2>
        <p className="text-gray-400 max-w-md">
          Unable to connect to the backend monitoring services. Please ensure the server is running.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="mt-6 px-6 py-2 bg-cyber-green text-black font-bold rounded-lg hover:bg-cyber-green/90 transition-all"
        >
          Retry Connection
        </button>
      </GlassCard>
    )
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-cyber-green flex items-center gap-2">
            <BarChart3 size={28} />
            Performance Analytics
          </h1>
          <p className="text-gray-400 mt-1">Deep dive into deployment frequency and system reliability.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => api.exportData('deployments', 'pdf')}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all text-sm"
          >
            <FileText size={16} />
            Monthly Report
          </button>
          <button
            onClick={() => api.exportData('downtime', 'csv')}
            className="flex items-center gap-2 px-4 py-2 bg-cyber-green/10 border border-cyber-green/20 rounded-lg hover:bg-cyber-green/20 text-cyber-green transition-all text-sm font-medium"
          >
            <Download size={16} />
            Export Data
          </button>
        </div>
      </div>

      {/* OverView Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Deployments', value: deployments?.length.toString() ?? '0', icon: TrendingUp, color: 'text-cyber-green' },
          { label: 'MTTR (Mean Time To Recovery)', value: `${stats?.averageResolutionTimeMinutes.toFixed(1)}m`, icon: Clock, color: 'text-warning-amber' },
          { label: 'Total Incidents', value: incidents?.length.toString() ?? '0', icon: Activity, color: 'text-blue-400' },
          { label: 'High Severity Alerts', value: stats?.highSeverityCount.toString(), icon: AlertCircle, color: 'text-alert-red' },
        ].map((stat, i) => (
          <motion.div key={i} variants={item}>
            <GlassCard className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">{stat.label}</span>
                <stat.icon size={18} className={stat.color} />
              </div>
              <p className="text-3xl font-bold">{stat.value}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Deployment Trends (Mock visualization logic) */}
        <motion.div variants={item} className="lg:col-span-2">
          <GlassCard className="h-full flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <TrendingUp size={20} className="text-cyber-green" />
                Deployment Volume
              </h3>
              <div className="flex gap-2">
                <button className="px-2 py-1 text-[10px] bg-cyber-green/20 text-cyber-green rounded">7D</button>
                <button className="px-2 py-1 text-[10px] hover:bg-white/5 rounded">30D</button>
                <button className="px-2 py-1 text-[10px] hover:bg-white/5 rounded">90D</button>
              </div>
            </div>

            <div className="flex-1 flex items-end gap-2 h-48 px-4">
              {[40, 65, 30, 85, 45, 90, 70, 55, 80, 40, 60, 45].map((h, i) => (
                <div key={i} className="flex-1 group relative">
                  <div
                    className="w-full bg-cyber-green/20 border-t border-cyber-green/40 rounded-t-sm group-hover:bg-cyber-green/40 transition-all duration-300"
                    style={{ height: `${h}%` }}
                  />
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {i + 1} Feb: {h}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[10px] text-gray-500 px-2 uppercase tracking-tighter">
              <span>Feb 01</span>
              <span>Feb 05</span>
              <span>Feb 10</span>
              <span>Feb 13</span>
            </div>
          </GlassCard>
        </motion.div>

        {/* Severity Distribution */}
        <motion.div variants={item}>
          <GlassCard className="h-full flex flex-col gap-6">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <AlertCircle size={20} className="text-alert-red" />
              Incident Severity
            </h3>

            <div className="flex-1 flex flex-col justify-center gap-6">
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span>Critical</span>
                  <span>20%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-alert-red w-[20%]" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span>High</span>
                  <span>35%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-warning-amber w-[35%]" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span>Medium / Low</span>
                  <span>45%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-400 w-[45%]" />
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <p className="text-xs text-gray-400 italic">"Severity is down 12% compared to last month. Stability is improving."</p>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard className="flex items-center gap-4 hover:border-cyber-green/30 transition-colors group cursor-pointer">
          <div className="p-4 bg-cyber-green/10 rounded-xl text-cyber-green group-hover:scale-110 transition-transform">
            <FileSpreadsheet size={32} />
          </div>
          <div>
            <h4 className="font-bold">Raw Audit Export</h4>
            <p className="text-sm text-gray-400">Download all deployment logs in CSV format for external auditing.</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4 hover:border-alert-red/30 transition-colors group cursor-pointer">
          <div className="p-4 bg-alert-red/10 rounded-xl text-alert-red group-hover:scale-110 transition-transform">
            <Calendar size={32} />
          </div>
          <div>
            <h4 className="font-bold">Incidents Archive</h4>
            <p className="text-sm text-gray-400">Access full history of system downtimes and resolution paths.</p>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}
