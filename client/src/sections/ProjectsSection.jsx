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
      liveLink: '#',
      codeLink: '#',
      featured: true
    },
    {
      title: 'Interactive Data Visualization',
      description: 'Real-time data visualization platform with WebGL shaders, particle systems, and responsive design for complex datasets.',
      technologies: ['WebGL', 'D3.js', 'GLSL', 'TypeScript'],
      image: '/projects/data-viz.jpg',
      liveLink: '#',
      codeLink: '#',
      featured: true
    },
    {
      title: 'Virtual Reality Experience',
      description: 'WebXR-powered VR experience with hand tracking, spatial audio, and immersive storytelling for modern browsers.',
      technologies: ['WebXR', 'Three.js', 'Web Audio API', 'React'],
      image: '/projects/vr.jpg',
      liveLink: '#',
      codeLink: '#',
      featured: false
    },
    {
      title: 'Generative Art Platform',
      description: 'Algorithmic art generation tool with real-time parameter controls, export functionality, and community sharing features.',
      technologies: ['Canvas API', 'WebGL', 'Node.js', 'MongoDB'],
      image: '/projects/generative.jpg',
      liveLink: '#',
      codeLink: '#',
      featured: false
    },
    {
      title: 'Performance Monitoring Dashboard',
      description: 'Real-time web performance analytics with 3D visualizations, custom metrics, and automated reporting system.',
      technologies: ['React', 'D3.js', 'Node.js', 'WebSockets'],
      image: '/projects/dashboard.jpg',
      liveLink: '#',
      codeLink: '#',
      featured: false
    },
    {
      title: 'Interactive Product Configurator',
      description: '3D product customization tool with real-time rendering, material changes, and seamless e-commerce integration.',
      technologies: ['Three.js', 'React', 'Stripe API', 'Node.js'],
      image: '/projects/configurator.jpg',
      liveLink: '#',
      codeLink: '#',
      featured: false
    }
  ]

  const displayProjects = projects.slice(0, 4)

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
          className="text-center mb-6 md:mb-10"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: currentZone === 'projects' ? 0 : 50, opacity: currentZone === 'projects' ? 1 : 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-3 md:mb-4 bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
            Projects
          </h2>
          <p className="text-sm md:text-base text-white/70 max-w-2xl mx-auto">
            Innovative solutions at the intersection of technology and creativity
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {displayProjects.map((project, index) => (
            <motion.div
              key={project.title}
              className="glass-panel p-4 rounded-xl group cursor-pointer card-3d interactive-3d depth-1 float-3d flex flex-col h-full"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: currentZone === 'projects' ? 0 : 50, opacity: currentZone === 'projects' ? 1 : 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{
                scale: 1.02,
              }}
            >
              <div className="aspect-video bg-white/5 rounded-lg mb-4 overflow-hidden shrink-0">
                {/* Image placeholder */}
                <div className="w-full h-full bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center text-[10px] text-white/20">
                   PROJECT IMAGE
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-accent-primary transition-colors line-clamp-1">
                {project.title}
              </h3>
              <p className="text-xs text-white/60 mb-4 line-clamp-3 flex-grow">
                {project.description}
              </p>
              
              <div className="flex gap-2 mb-4">
                <a 
                  href={project.liveLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 px-3 py-1.5 bg-accent-primary/20 hover:bg-accent-primary/30 border border-accent-primary/50 rounded-lg text-[10px] font-bold text-accent-primary text-center transition-all"
                >
                  View Project
                </a>
                <a 
                  href={project.codeLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[10px] font-bold text-white text-center transition-all"
                >
                  View Code
                </a>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-auto">
                {project.technologies.slice(0, 3).map(tech => (
                  <span key={tech} className="px-2 py-0.5 bg-white/5 rounded-full text-[10px] text-white/40">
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
