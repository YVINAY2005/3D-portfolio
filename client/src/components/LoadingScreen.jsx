import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store'

const LoadingScreen = () => {
  const { setLoaded } = useStore()

  // Simulate loading time
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [setLoaded])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-bg-primary to-bg-secondary"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
    >
      <div className="text-center">
        {/* Animated Logo/Brand */}
        <motion.div
          className="mb-8 transform-3d"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary opacity-80 blur-sm morph-bg"></div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent text-3d hologram">
            PORTFOLIO
          </h1>
        </motion.div>

        {/* Loading Bar */}
        <div className="w-64 h-1 mx-auto bg-white/10 rounded-full overflow-hidden glass-3d">
          <motion.div
            className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary rounded-full pulse-glow"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
          />
        </div>

        {/* Loading Text */}
        <motion.p
          className="mt-4 text-white/60 text-sm hologram"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Initializing 3D Experience...
        </motion.p>
      </div>
    </motion.div>
  )
}

export default LoadingScreen
