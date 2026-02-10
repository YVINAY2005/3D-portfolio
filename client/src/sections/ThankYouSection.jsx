import { motion } from 'framer-motion'
import { useStore } from '../store'

const ThankYouSection = () => {
  const { currentZone } = useStore()

  const handleGoToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <motion.div
      className="relative w-full h-full flex items-center justify-center p-4 md:p-8 perspective-1000 galaxy-bg"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: currentZone === 'thanks' ? 1 : 0,
        scale: currentZone === 'thanks' ? 1 : 0.9,
        pointerEvents: currentZone === 'thanks' ? 'auto' : 'none'
      }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-4xl w-full mx-auto text-center space-y-8">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: currentZone === 'thanks' ? 0 : 50, opacity: currentZone === 'thanks' ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-accent-secondary bg-clip-text text-transparent">
            Thank You!
          </h2>
          <p className="text-xl md:text-2xl text-white/80 font-light tracking-wide max-w-2xl mx-auto">
            I appreciate you taking the time to visit my digital universe. 
            Hope our paths cross in the physical world soon.
          </p>
        </motion.div>

        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: currentZone === 'thanks' ? 1 : 0.5, opacity: currentZone === 'thanks' ? 1 : 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <button
            onClick={handleGoToTop}
            className="px-8 py-4 bg-transparent border-2 border-cyan-400/50 text-cyan-400 rounded-full font-bold uppercase tracking-[0.2em] hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] transition-all duration-500 group relative overflow-hidden"
          >
            <span className="relative z-10">Back to the Beginning</span>
            <div className="absolute inset-0 bg-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
          </button>
        </motion.div>

        {/* Decorative elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-full h-full">
           <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-cyan-500/10 rounded-full blur-[100px] animate-pulse"></div>
           <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-accent-secondary/10 rounded-full blur-[100px] animate-pulse delay-700"></div>
        </div>
      </div>
    </motion.div>
  )
}

export default ThankYouSection
