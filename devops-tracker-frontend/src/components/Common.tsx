import React from 'react';
import { motion } from 'framer-motion';

export const GlassCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`glass-morphism p-6 glow-border transition-all ${className}`}
    >
        {children}
    </motion.div>
);

export const Button = ({ children, onClick, variant = 'primary', className = "" }: any) => {
    const variants = {
        primary: 'bg-cyber-green text-black hover:bg-cyber-green/90',
        secondary: 'bg-white/5 text-white hover:bg-white/10 border border-white/10',
        danger: 'bg-alert-red text-white hover:bg-alert-red/90',
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${variants[variant as keyof typeof variants]} ${className}`}
        >
            {children}
        </motion.button>
    );
};
