import { createFileRoute, Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'
import { GlassCard, Button } from '../components/Common'
import { Download, Plus, Search } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/deployments/')({
    component: DeploymentsIndex,
})

function DeploymentsIndex() {
    const [search, setSearch] = useState('')
    const { data: deployments, isLoading, error } = useQuery({
        queryKey: ['deployments', search],
        queryFn: () => api.getDeployments(search),
    })

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white">Deployment Management</h1>
                    <p className="text-gray-400 text-sm">Track and audit all application deployment events.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="secondary" onClick={() => api.exportData('deployments', 'csv')} className="flex items-center gap-2">
                        <Download size={18} />
                        CSV
                    </Button>
                    <Button variant="secondary" onClick={() => api.exportData('deployments', 'pdf')} className="flex items-center gap-2">
                        <Download size={18} />
                        PDF
                    </Button>
                    <Link to="/deployments/new">
                        <Button className="flex items-center gap-2">
                            <Plus size={18} />
                            New Deployment
                        </Button>
                    </Link>
                </div>
            </div>

            <GlassCard className="!p-0 overflow-hidden">
                <div className="p-4 border-b border-white/10 flex items-center gap-4 bg-white/5">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search by application name..."
                            className="w-full bg-[#0d1117] border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-cyber-green/50 transition-colors"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-[#0d1117] text-gray-400 font-medium uppercase text-[11px] tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Application</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Description</th>
                                <th className="px-6 py-4">Path</th>
                                <th className="px-6 py-4 text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {isLoading ? (
                                <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">Loading data logs...</td></tr>
                            ) : error ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center">
                                        <div className="text-red-400 font-medium">Failed to load deployments</div>
                                        <div className="text-gray-500 text-xs mt-1">Check if the backend is running at http://localhost:8080</div>
                                    </td>
                                </tr>
                            ) : deployments?.map((d) => (
                                <tr key={d.id} className="hover:bg-white/[0.02] transition-colors group">
                                    <td className="px-6 py-4 font-medium text-cyber-green">{d.applicationName}</td>
                                    <td className="px-6 py-4 text-gray-400">{new Date(d.deploymentDate).toLocaleString()}</td>
                                    <td className="px-6 py-4">
                                        <div className="max-w-xs truncate" title={d.description}>{d.description}</div>
                                    </td>
                                    <td className="px-6 py-4 font-mono text-xs text-gray-500 truncate max-w-[200px]" title={d.applicationPath}>
                                        {d.applicationPath}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-cyber-green/10 text-cyber-green">
                                            Success
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {!isLoading && !error && deployments?.length === 0 && (
                                <tr><td colSpan={5} className="px-6 py-20 text-center text-gray-500 italic">No deployment records found.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </GlassCard>
        </div>
    )
}
