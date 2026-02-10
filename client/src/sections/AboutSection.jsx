import { motion } from 'framer-motion'
import { useStore } from '../store'

const AboutSection = () => {
  const { currentZone } = useStore()

  const stats = [
    { label: 'Years Experience', value: '5+' },
    { label: 'Projects Completed', value: '100+' }
  ]

  return (
    <motion.div
      className="relative w-full h-full flex items-center justify-center p-4 md:p-8 perspective-1000 galaxy-bg cosmic-particles"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: currentZone === 'about' ? 1 : 0,
        scale: currentZone === 'about' ? 1 : 0.9,
        pointerEvents: currentZone === 'about' ? 'auto' : 'none'
      }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center overflow-y-auto max-h-full custom-scrollbar p-2">
        {/* Left side - Content */}
        <motion.div
          className="space-y-6 md:space-y-8"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: currentZone === 'about' ? 0 : -50, opacity: currentZone === 'about' ? 1 : 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <div>
            <motion.h2
              className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent"
            >
              About Me
            </motion.h2>

            <div className="space-y-4 text-white/80 leading-relaxed text-sm md:text-base">
              <p>
                I'm a passionate Creative Technologist specializing in immersive web experiences.
                With a background in both design and development, I create interactive 3D worlds
                that tell compelling stories and engage users in unprecedented ways.
              </p>

              <p>
                My expertise spans across WebGL, Three.js, React, and advanced CSS animations.
                I believe in pushing the boundaries of what's possible on the web, creating
                experiences that are not just visually stunning but also performant and accessible.
              </p>

              <p>
                When I'm not coding, you'll find me exploring new technologies, contributing to
                open-source projects, or experimenting with generative art and procedural graphics.
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <motion.div
            className="grid grid-cols-2 gap-4 md:gap-6"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: currentZone === 'about' ? 0 : 30, opacity: currentZone === 'about' ? 1 : 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            {stats.map((stat, index) => (
              <div key={stat.label} className="glass-panel p-4 md:p-6 rounded-xl text-center card-3d interactive-3d depth-1 float-3d">
                <div className="text-2xl md:text-3xl font-bold text-accent-primary mb-1 md:mb-2 text-3d">
                  {stat.value}
                </div>
                <div className="text-[10px] md:text-sm text-white/60 uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right side - Visual representation */}
        <motion.div
          className="relative hidden lg:block"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: currentZone === 'about' ? 0 : 50, opacity: currentZone === 'about' ? 1 : 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          {/* Profile visualization */}
          <div className="glass-panel p-8 rounded-2xl flex flex-col items-center justify-center">
            <h3 className="text-2xl font-bold tracking-[0.3em] text-cyan-300 mb-8">
              Y VINAY KUMAR
            </h3>

            <div className="relative group">
              {/* Animated outer ring */}
              <motion.div 
                className="absolute -inset-6 rounded-full border-4 border-dashed border-cyan-300 shadow-[0_0_40px_rgba(34,211,238,0.6)] group-hover:border-cyan-200 group-hover:shadow-[0_0_60px_rgba(34,211,238,0.8)] transition-all duration-500"
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Profile Image Container */}
              <motion.div 
                className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-cyan-300 shadow-[0_0_60px_rgba(34,211,238,1),inset_0_0_30px_rgba(34,211,238,0.5)] cursor-pointer group-hover:shadow-[0_0_100px_rgba(34,211,238,1),inset_0_0_50px_rgba(34,211,238,0.8)] group-hover:border-white transition-all duration-500"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                {/* Main Image */}
                <img 
                  src="https://via.placeholder.com/400" 
                  alt="Profile" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Hover Overlay */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-accent-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8"
                >
                  <span className="text-white font-bold tracking-wider text-sm">CYBER ENTITY</span>
                </motion.div>
              </motion.div>

              {/* Floating decorative elements around circle */}
              <motion.div 
                className="absolute -top-4 -left-4 w-6 h-6 bg-cyan-300 rounded-full shadow-[0_0_25px_rgba(34,211,238,1)]"
                animate={{ 
                  y: [0, -20, 0],
                  opacity: [0.7, 1, 0.7],
                  scale: [1, 1.2, 1]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
          </div>

          {/* Floating elements */}
          <motion.div
            className="absolute -top-8 -right-8 w-12 h-12 bg-cyan-300/40 rounded-full blur-md shadow-[0_0_30px_rgba(34,211,238,0.8)]"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-8 -left-8 w-10 h-10 bg-cyan-300/30 rounded-full blur-md shadow-[0_0_20px_rgba(34,211,238,0.6)]"
            animate={{
              scale: [1.3, 1, 1.3],
              opacity: [0.6, 0.3, 0.6]
            }}
            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
          />
        </motion.div>
      </div>
    </motion.div>
  )
}

export default AboutSection
