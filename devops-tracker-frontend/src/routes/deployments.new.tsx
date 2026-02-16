import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '../services/api'
import { GlassCard, Button } from '../components/Common'
import { Terminal, Send, ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'framer-motion'

export const Route = createFileRoute('/deployments/new')({
  component: NewDeployment,
})

function NewDeployment() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [formData, setFormData] = useState({
    applicationName: '',
    description: '',
    applicationPath: '',
    deploymentDate: new Date().toISOString().slice(0, 16)
  })

  const mutation = useMutation({
    mutationFn: api.createDeployment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['deployments'] })
      navigate({ to: '/deployments' })
    }
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    mutation.mutate({
      ...formData,
      deploymentDate: new Date(formData.deploymentDate).toISOString()
    })
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate({ to: '/deployments' })}
          className="p-2 rounded-full hover:bg-white/5 transition-colors border border-white/10"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-cyber-green flex items-center gap-2">
            <Terminal size={28} />
            Log New Deployment
          </h1>
          <p className="text-gray-400">Record a successful production or staging release.</p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <GlassCard className="p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-400">Application Name</label>
              <input
                required
                type="text"
                placeholder="e.g. Payment Gateway"
                className="bg-[#0d1117] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-cyber-green/50 transition-colors"
                value={formData.applicationName}
                onChange={e => setFormData({ ...formData, applicationName: e.target.value })}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-400">Deployment Date & Time</label>
              <input
                required
                type="datetime-local"
                className="bg-[#0d1117] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-cyber-green/50 transition-colors"
                value={formData.deploymentDate}
                onChange={e => setFormData({ ...formData, deploymentDate: e.target.value })}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-400">Application Path/URL</label>
              <input
                required
                type="text"
                placeholder="e.g. /opt/apps/payment-v2"
                className="bg-[#0d1117] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-cyber-green/50 transition-colors font-mono text-sm"
                value={formData.applicationPath}
                onChange={e => setFormData({ ...formData, applicationPath: e.target.value })}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-400">Description / Change Log</label>
              <textarea
                required
                rows={4}
                placeholder="Describe the changes in this deployment..."
                className="bg-[#0d1117] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-cyber-green/50 transition-colors resize-none"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div className="flex items-center justify-end gap-4 mt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate({ to: '/deployments' })}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex items-center gap-2 px-8"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? 'Logging...' : (
                  <>
                    <Send size={18} />
                    Log Deployment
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
