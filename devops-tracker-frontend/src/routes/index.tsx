import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'
import { GlassCard } from '../components/Common'
import { Activity, CheckCircle2, AlertTriangle, Clock } from 'lucide-react'

export const Route = createFileRoute('/')({
    component: Dashboard,
})

function Dashboard() {
    const { data: stats, isLoading: statsLoading } = useQuery({
        queryKey: ['stats'],
        queryFn: api.getStats,
        refetchInterval: 30000,
    })

    const { data: deployments, isLoading: deployLoading } = useQuery({
        queryKey: ['deployments', { limit: 5 }],
        queryFn: () => api.getDeployments(),
    })

    const { data: incidents, isLoading: incidentLoading } = useQuery({
        queryKey: ['incidents', { limit: 5 }],
        queryFn: () => api.getDowntimeReports(),
    })

    return (
        <div className="flex flex-col gap-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <GlassCard className="border-l-4 border-cyber-green/50">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-cyber-green/10 rounded-lg text-cyber-green">
                            <CheckCircle2 size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Total Incidents</p>
                            <p className="text-2xl font-bold">{stats?.totalIncidents ?? 0}</p>
                        </div>
                    </div>
                </GlassCard>

                <GlassCard className="border-l-4 border-alert-red/50">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-alert-red/10 rounded-lg text-alert-red">
                            <AlertTriangle size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">High Severity</p>
                            <p className="text-2xl font-bold">{stats?.highSeverityCount ?? 0}</p>
                        </div>
                    </div>
                </GlassCard>

                <GlassCard className="border-l-4 border-warning-amber/50">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-warning-amber/10 rounded-lg text-warning-amber">
                            <Clock size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Avg MTTR</p>
                            <p className="text-2xl font-bold">{stats?.averageResolutionTimeMinutes.toFixed(1) ?? 0}m</p>
                        </div>
                    </div>
                </GlassCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Deployments */}
                <GlassCard className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold flex items-center gap-2">
                            <Activity size={20} className="text-cyber-green" />
                            Recent Deployments
                        </h2>
                        <button className="text-xs text-cyber-green hover:underline">View All</button>
                    </div>
                    <div className="flex flex-col gap-3">
                        {deployLoading ? (
                            <p className="text-sm text-gray-500">Loading...</p>
                        ) : deployments?.slice(0, 5).map((d) => (
                            <div key={d.id} className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-sm">{d.applicationName}</p>
                                    <p className="text-xs text-gray-400 truncate max-w-[200px]">{d.description}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] text-gray-500">{new Date(d.deploymentDate).toLocaleDateString()}</p>
                                    <p className="text-[10px] text-cyber-green font-mono uppercase tracking-widest">Successful</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassCard>

                {/* System Health / Recent Incidents */}
                <GlassCard className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold flex items-center gap-2">
                            <AlertTriangle size={20} className="text-alert-red" />
                            Recent Incidents
                        </h2>
                        <button className="text-xs text-alert-red hover:underline">View All</button>
                    </div>
                    <div className="flex flex-col gap-3">
                        {incidentLoading ? (
                            <p className="text-sm text-gray-500">Loading...</p>
                        ) : incidents?.slice(0, 5).map((i) => (
                            <div key={i.id} className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-sm">{i.applicationName}</p>
                                    <p className="text-xs text-gray-400">{i.servicesAffected}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] text-gray-500">{new Date(i.startTime).toLocaleTimeString()}</p>
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${i.severity === 'HIGH' ? 'bg-alert-red/20 text-alert-red' :
                                            i.severity === 'MEDIUM' ? 'bg-warning-amber/20 text-warning-amber' :
                                                'bg-blue-500/20 text-blue-400'
                                        }`}>
                                        {i.severity}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassCard>
            </div>
        </div>
    )
}
