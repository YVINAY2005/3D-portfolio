import { motion } from 'framer-motion'
import { useStore } from '../store'

const AboutSection = () => {
  const { currentZone } = useStore()

  const stats = [
    { label: 'Years Experience', value: '5+' },
    { label: 'Projects Completed', value: '100+' },
    { label: 'Technologies', value: '15+' },
    { label: 'Happy Clients', value: '50+' }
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
          <div className="glass-panel p-8 rounded-2xl">
            <div className="relative">
              {/* Avatar placeholder */}
              <div className="w-48 h-48 mx-auto mb-6 rounded-full bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">JD</span>
                </div>
              </div>

              {/* Skills visualization */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white mb-4 text-center">Core Expertise</h3>

                {[
                  { skill: 'WebGL & 3D Graphics', level: 95 },
                  { skill: 'React & Modern JS', level: 90 },
                  { skill: 'Creative Development', level: 85 },
                  { skill: 'Performance Optimization', level: 80 }
                ].map((item, index) => (
                  <motion.div
                    key={item.skill}
                    className="space-y-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                  >
                    <div className="flex justify-between text-sm">
                      <span className="text-white/80">{item.skill}</span>
                      <span className="text-accent-primary">{item.level}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <motion.div
                        className="bg-gradient-to-r from-accent-primary to-accent-secondary h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${item.level}%` }}
                        transition={{ delay: 1 + index * 0.1, duration: 1, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating elements */}
          <motion.div
            className="absolute -top-4 -right-4 w-8 h-8 bg-accent-primary/30 rounded-full blur-sm"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-4 -left-4 w-6 h-6 bg-accent-secondary/30 rounded-full blur-sm"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.4, 0.2, 0.4]
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          />
        </motion.div>
      </div>
    </motion.div>
  )
}

export default AboutSection
