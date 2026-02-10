import { motion } from 'framer-motion'
import { useStore } from '../store'

const ProjectsSection = () => {
  const { currentZone } = useStore()

  const projects = [
    {
      title: 'Immersive WebGL Gallery',
      description: 'A cutting-edge 3D art gallery built with Three.js featuring interactive sculptures, dynamic lighting, and smooth camera transitions.',
      technologies: ['Three.js', 'WebGL', 'GSAP', 'React'],
      image: '/projects/gallery.jpg',
      link: '#',
      featured: true
    },
    {
      title: 'Interactive Data Visualization',
      description: 'Real-time data visualization platform with WebGL shaders, particle systems, and responsive design for complex datasets.',
      technologies: ['WebGL', 'D3.js', 'GLSL', 'TypeScript'],
      image: '/projects/data-viz.jpg',
      link: '#',
      featured: true
    },
    {
      title: 'Virtual Reality Experience',
      description: 'WebXR-powered VR experience with hand tracking, spatial audio, and immersive storytelling for modern browsers.',
      technologies: ['WebXR', 'Three.js', 'Web Audio API', 'React'],
      image: '/projects/vr.jpg',
      link: '#',
      featured: false
    },
    {
      title: 'Generative Art Platform',
      description: 'Algorithmic art generation tool with real-time parameter controls, export functionality, and community sharing features.',
      technologies: ['Canvas API', 'WebGL', 'Node.js', 'MongoDB'],
      image: '/projects/generative.jpg',
      link: '#',
      featured: false
    },
    {
      title: 'Performance Monitoring Dashboard',
      description: 'Real-time web performance analytics with 3D visualizations, custom metrics, and automated reporting system.',
      technologies: ['React', 'D3.js', 'Node.js', 'WebSockets'],
      image: '/projects/dashboard.jpg',
      link: '#',
      featured: false
    },
    {
      title: 'Interactive Product Configurator',
      description: '3D product customization tool with real-time rendering, material changes, and seamless e-commerce integration.',
      technologies: ['Three.js', 'React', 'Stripe API', 'Node.js'],
      image: '/projects/configurator.jpg',
      link: '#',
      featured: false
    }
  ]

  const featuredProjects = projects.filter(p => p.featured)
  const otherProjects = projects.filter(p => !p.featured)

  return (
    <motion.div
      className="relative w-full h-full flex items-center justify-center p-4 md:p-8 perspective-1000 nebula-bg cosmic-particles"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: currentZone === 'projects' ? 1 : 0,
        scale: currentZone === 'projects' ? 1 : 0.9,
        pointerEvents: currentZone === 'projects' ? 'auto' : 'none'
      }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-7xl w-full mx-auto overflow-y-auto max-h-full custom-scrollbar p-2">
        <motion.div
          className="text-center mb-8 md:mb-16"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: currentZone === 'projects' ? 0 : 50, opacity: currentZone === 'projects' ? 1 : 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-6xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-base md:text-xl text-white/70 max-w-3xl mx-auto">
            Showcasing innovative solutions at the intersection of technology and creativity
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-8 md:mb-16">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              className="glass-panel p-4 md:p-8 rounded-2xl group cursor-pointer card-3d interactive-3d depth-1 float-3d"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: currentZone === 'projects' ? 0 : 50, opacity: currentZone === 'projects' ? 1 : 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{
                scale: 1.02,
              }}
            >
              <div className="aspect-video bg-white/5 rounded-xl mb-6 overflow-hidden">
                {/* Image placeholder */}
                <div className="w-full h-full bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center text-white/20">
                   PROJECT IMAGE
                </div>
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-accent-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm md:text-base text-white/60 mb-6 line-clamp-2 md:line-clamp-none">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map(tech => (
                  <span key={tech} className="px-3 py-1 bg-white/5 rounded-full text-xs text-white/40">
                    {tech}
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

export default ProjectsSection
