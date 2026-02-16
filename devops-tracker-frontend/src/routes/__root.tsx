import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { Activity, BarChart3, LayoutDashboard, Terminal } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import logo from '../assets/eLogo.png'

export const Route = createRootRoute({
    component: () => (
        <div className="flex min-h-screen bg-[#0d1117] text-gray-100 font-sans">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/10 bg-[#0d1117] p-6 hidden md:flex flex-col gap-8">
                <div className="flex items-center gap-3">
                    <img src={logo} alt="eTranzact Logo" className="w-8 h-8" />
                    <span className="text-xl font-bold tracking-tight text-cyber-green">DevOps Tracker</span>
                </div>

                <nav className="flex flex-col gap-2">
                    <Link
                        to="/"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-white/5 [&.active]:bg-cyber-green/10 [&.active]:text-cyber-green"
                    >
                        <LayoutDashboard size={20} />
                        Dashboard
                    </Link>
                    <Link
                        to="/deployments"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-white/5 [&.active]:bg-cyber-green/10 [&.active]:text-cyber-green"
                    >
                        <Terminal size={20} />
                        Deployments
                    </Link>
                    <Link
                        to="/incidents"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-white/5 [&.active]:bg-alert-red/10 [&.active]:text-alert-red"
                    >
                        <Activity size={20} />
                        Incidents
                    </Link>
                    <Link
                        to="/analytics"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-white/5 [&.active]:bg-warning-amber/10 [&.active]:text-warning-amber"
                    >
                        <BarChart3 size={20} />
                        Analytics
                    </Link>
                </nav>

                <div className="mt-auto p-4 glass-morphism border-cyber-green/20">
                    <p className="text-xs text-gray-400 capitalize">System Status</p>
                    <div className="mt-2 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
                        <span className="text-sm font-medium">All Systems Operational</span>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                <header className="h-16 border-b border-white/10 flex items-center justify-between px-8 bg-[#0d1117]/80 backdrop-blur-md z-10">
                    <h1 className="text-lg font-medium text-gray-300">Command Center</h1>
                    <div className="flex gap-4">
                        <button className="px-4 py-1.5 rounded-full border border-white/10 text-sm hover:bg-white/5 transition-colors">
                            Feedback
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={window.location.pathname}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>

            <TanStackRouterDevtools />
        </div>
    ),
})
