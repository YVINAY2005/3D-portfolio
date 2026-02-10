import { motion } from 'framer-motion'
import { useStore } from '../store'

const SkillsSection = () => {
  const { currentZone } = useStore()

  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: ['React', 'Three.js', 'WebGL', 'GSAP', 'Tailwind CSS', 'Framer Motion']
    },
    {
      title: 'Backend & Tools',
      skills: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Docker', 'Git']
    },
    {
      title: 'Design & Creative',
      skills: ['UI/UX Design', 'Blender', 'Spline', 'Figma', 'Generative Art', 'Shaders']
    }
  ]

  return (
    <motion.div
      className="relative w-full h-full flex items-center justify-center p-4 md:p-8 perspective-1000 aurora-bg quantum-bg"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: currentZone === 'skills' ? 1 : 0,
        scale: currentZone === 'skills' ? 1 : 0.9,
        pointerEvents: currentZone === 'skills' ? 'auto' : 'none'
      }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-6xl w-full mx-auto overflow-y-auto max-h-full custom-scrollbar p-2">
        <motion.div
          className="text-center mb-12"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: currentZone === 'skills' ? 0 : 50, opacity: currentZone === 'skills' ? 1 : 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
            Technical Arsenal
          </h2>
          <p className="text-base md:text-xl text-white/70 max-w-2xl mx-auto">
            A fusion of design, code, and 3D graphics to build the next generation of web experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              className="glass-panel p-6 md:p-8 rounded-2xl border border-white/5 hover:border-accent-primary/30 transition-all card-3d interactive-3d depth-1 float-3d"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: currentZone === 'skills' ? 0 : 50, opacity: currentZone === 'skills' ? 1 : 0 }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
            >
              <h3 className="text-xl font-bold mb-6 text-accent-primary uppercase tracking-widest">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map(skill => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-white/5 rounded-lg text-sm text-white/80 border border-white/5 hover:bg-accent-primary/10 hover:border-accent-primary/20 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default SkillsSection
