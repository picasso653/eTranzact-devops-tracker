import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '../services/api'
import { GlassCard, Button } from '../components/Common'
import { AlertCircle, ArrowLeft, Activity } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'framer-motion'

export const Route = createFileRoute('/incidents/new')({
    component: NewIncident,
})

function NewIncident() {
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const [formData, setFormData] = useState({
        applicationName: '',
        servicesAffected: '',
        description: '',
        severity: 'MEDIUM' as 'HIGH' | 'MEDIUM' | 'LOW',
        startTime: new Date().toISOString().slice(0, 16),
        endTime: ''
    })

    const mutation = useMutation({
        mutationFn: api.createDowntimeReport,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['incidents'] })
            queryClient.invalidateQueries({ queryKey: ['stats'] })
            navigate({ to: '/incidents' })
        }
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        mutation.mutate({
            ...formData,
            startTime: new Date(formData.startTime).toISOString(),
            endTime: formData.endTime ? new Date(formData.endTime).toISOString() : undefined
        })
    }

    return (
        <div className="max-w-2xl mx-auto flex flex-col gap-8">
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate({ to: '/incidents' })}
                    className="p-2 rounded-full hover:bg-white/5 transition-colors border border-white/10"
                >
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-alert-red flex items-center gap-2">
                        <AlertCircle size={28} />
                        Report New Incident
                    </h1>
                    <p className="text-gray-400">Log a system downtime or service degradation event.</p>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
            >
                <GlassCard className="p-8 border-t-2 border-alert-red/30">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-gray-400">Application Name</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="e.g. Auth Service"
                                    className="bg-[#0d1117] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-alert-red/50 transition-colors"
                                    value={formData.applicationName}
                                    onChange={e => setFormData({ ...formData, applicationName: e.target.value })}
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-gray-400">Severity Level</label>
                                <select
                                    className="bg-[#0d1117] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-alert-red/50 transition-colors"
                                    value={formData.severity}
                                    onChange={e => setFormData({ ...formData, severity: e.target.value as any })}
                                >
                                    <option value="LOW">LOW - Minor Impact</option>
                                    <option value="MEDIUM">MEDIUM - Partial Degradation</option>
                                    <option value="HIGH">HIGH - Total Outage</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-gray-400">Services Affected</label>
                            <input
                                required
                                type="text"
                                placeholder="e.g. Login, Password Reset, API Gateway"
                                className="bg-[#0d1117] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-alert-red/50 transition-colors font-mono text-sm"
                                value={formData.servicesAffected}
                                onChange={e => setFormData({ ...formData, servicesAffected: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-gray-400">Start Time</label>
                                <input
                                    required
                                    type="datetime-local"
                                    className="bg-[#0d1117] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-alert-red/50 transition-colors"
                                    value={formData.startTime}
                                    onChange={e => setFormData({ ...formData, startTime: e.target.value })}
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-gray-400">End Time (Optional)</label>
                                <input
                                    type="datetime-local"
                                    className="bg-[#0d1117] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-alert-red/50 transition-colors"
                                    value={formData.endTime}
                                    onChange={e => setFormData({ ...formData, endTime: e.target.value })}
                                />
                                <span className="text-[10px] text-gray-500">Leave blank if incident is ongoing.</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-gray-400">Incident Description / Root Cause</label>
                            <textarea
                                required
                                rows={4}
                                placeholder="Describe what happened and the root cause if known..."
                                className="bg-[#0d1117] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-alert-red/50 transition-colors resize-none"
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                        <div className="flex items-center justify-end gap-4 mt-4">
                            <Button
                                type="button"
                                variant="secondary"
                                onClick={() => navigate({ to: '/incidents' })}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                variant="danger"
                                className="flex items-center gap-2 px-8"
                                disabled={mutation.isPending}
                            >
                                {mutation.isPending ? 'Reporting...' : (
                                    <>
                                        <Activity size={18} />
                                        Report Incident
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </GlassCard>
            </motion.div>
        </div>
    )
}
