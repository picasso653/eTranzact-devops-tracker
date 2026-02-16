import { createFileRoute, Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'
import { GlassCard, Button } from '../components/Common'
import { Download, AlertCircle, Filter } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/incidents/')({
  component: IncidentsIndex,
})

function IncidentsIndex() {
  const [severity, setSeverity] = useState<string | undefined>(undefined)
  const { data: incidents, isLoading, error } = useQuery({
    queryKey: ['incidents', severity],
    queryFn: () => api.getDowntimeReports(severity),
  })

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Downtime Reports</h1>
          <p className="text-gray-400 text-sm">Monitor system outages and track resolution performance.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={() => api.exportData('downtime', 'csv')} className="flex items-center gap-2">
            <Download size={18} />
            CSV
          </Button>
          <Button variant="secondary" onClick={() => api.exportData('downtime', 'pdf')} className="flex items-center gap-2">
            <Download size={18} />
            PDF
          </Button>
          <Link to="/incidents/new">
            <Button variant="danger" className="flex items-center gap-2">
              <AlertCircle size={18} />
              Report Downtime
            </Button>
          </Link>
        </div>
      </div>

      <GlassCard className="!p-0 overflow-hidden">
        <div className="p-4 border-b border-white/10 flex items-center gap-4 bg-white/5">
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-gray-500" />
            <span className="text-sm font-medium text-gray-400">Severity:</span>
          </div>
          <div className="flex gap-2">
            {['ALL', 'HIGH', 'MEDIUM', 'LOW'].map((s) => (
              <button
                key={s}
                onClick={() => setSeverity(s === 'ALL' ? undefined : s)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${(severity === s || (s === 'ALL' && !severity))
                  ? 'bg-alert-red text-white'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#0d1117] text-gray-400 font-medium uppercase text-[11px] tracking-wider">
              <tr>
                <th className="px-6 py-4">Application</th>
                <th className="px-6 py-4">Services Affected</th>
                <th className="px-6 py-4">Timeline</th>
                <th className="px-6 py-4">Duration</th>
                <th className="px-6 py-4 text-right">Severity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {isLoading ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">Retrieving incident reports...</td></tr>
              ) : error ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center">
                    <div className="text-red-400 font-medium">Failed to load incidents</div>
                    <div className="text-gray-500 text-xs mt-1">Verify backend connection at http://localhost:8080</div>
                  </td>
                </tr>
              ) : incidents?.map((i) => (
                <tr key={i.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-4 font-medium text-white">{i.applicationName}</td>
                  <td className="px-6 py-4 text-xs text-gray-400 italic">{i.servicesAffected}</td>
                  <td className="px-6 py-4 text-xs">
                    <div className="flex flex-col">
                      <span>{new Date(i.startTime).toLocaleString()}</span>
                      <span className="text-gray-500">to {i.endTime ? new Date(i.endTime).toLocaleString() : 'Ongoing'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-sm text-gray-300">
                    {i.durationMinutes ? `${i.durationMinutes}m` : '--'}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${i.severity === 'HIGH' ? 'bg-alert-red/20 text-alert-red border border-alert-red/30 pulse-fast' :
                      i.severity === 'MEDIUM' ? 'bg-warning-amber/20 text-warning-amber border border-warning-amber/30' :
                        'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      }`}>
                      {i.severity}
                    </span>
                  </td>
                </tr>
              ))}
              {!isLoading && !error && incidents?.length === 0 && (
                <tr><td colSpan={5} className="px-6 py-20 text-center text-gray-500 italic">No incidents recorded. Systems are clear.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  )
}
