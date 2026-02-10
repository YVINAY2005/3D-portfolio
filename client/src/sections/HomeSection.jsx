import { motion } from 'framer-motion'
import { useStore } from '../store'

const HomeSection = () => {
  const { currentZone } = useStore()

  return (
    <motion.div
      className="relative w-full h-full flex flex-col items-center justify-center p-8 text-center perspective-1000 space-bg nebula-bg"
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: currentZone === 'home' ? 1 : 0,
        y: currentZone === 'home' ? 0 : 20
      }}
      transition={{ duration: 0.8 }}
    >
      <motion.h1 
        className="text-5xl md:text-7xl font-bold mb-4 tracking-tighter"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
      >
        <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
          WELCOME TO MY PORTFOLIO
        </span>
      </motion.h1>
      
      <motion.p 
        className="text-xl md:text-2xl text-white/60 max-w-2xl mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Crafting immersive digital experiences with code and creativity. 
        Scroll to explore my world.
      </motion.p>

      <motion.div
        className="flex gap-4 transform-3d"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <button className="px-8 py-3 bg-accent-primary text-black font-bold rounded-full btn-3d pulse-glow depth-1">
          View Projects
        </button>
        <button className="px-8 py-3 border border-white/20 text-white font-bold rounded-full glass-3d btn-3d interactive-3d depth-2">
          Contact Me
        </button>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="text-xs uppercase tracking-[0.2em] text-white/40">Scroll</div>
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent-primary to-transparent" />
      </motion.div>
    </motion.div>
  )
}

export default HomeSection
