import React from 'react'
import AboutSection from '../../sections/AboutSection'
import ProjectsSection from '../../sections/ProjectsSection'
import HomeSection from '../../sections/HomeSection'
import SkillsSection from '../../sections/SkillsSection'
import ContactSection from '../../sections/ContactSection'
import ThankYouSection from '../../sections/ThankYouSection'
import { useStore } from '../../store'

const UI = () => {
  const { currentZone } = useStore()

  return (
    <div className="fixed inset-0 pointer-events-none z-20">
      <div className="relative w-full h-full">
        {currentZone === 'home' && (
          <div className="pointer-events-auto h-full">
            <HomeSection />
          </div>
        )}
        {currentZone === 'about' && (
          <div className="pointer-events-auto h-full">
            <AboutSection />
          </div>
        )}
        {currentZone === 'skills' && (
          <div className="pointer-events-auto h-full">
            <SkillsSection />
          </div>
        )}
        {currentZone === 'projects' && (
          <div className="pointer-events-auto h-full">
            <ProjectsSection />
          </div>
        )}
        {currentZone === 'contact' && (
          <div className="pointer-events-auto h-full">
            <ContactSection />
          </div>
        )}
        {currentZone === 'thanks' && (
          <div className="pointer-events-auto h-full">
            <ThankYouSection />
          </div>
        )}
        
        {/* Navigation */}
        <nav className="fixed bottom-0 left-0 w-full p-4 md:top-0 md:bottom-auto md:p-6 flex justify-around md:justify-between items-center pointer-events-auto bg-black/50 backdrop-blur-md md:bg-transparent">
          <div className="hidden md:block text-2xl font-bold text-accent-primary">PORTFOLIO</div>
          <div className="flex gap-4 md:gap-8 transform-3d">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className={`text-xs md:text-base uppercase tracking-widest transition-all duration-300 interactive-3d ${currentZone === 'home' ? 'text-accent-primary text-3d' : 'text-white/60 hover:text-white hover:scale-110'}`}
            >
              Home
            </button>
            <button
              onClick={() => window.scrollTo({ top: window.innerHeight * 1.25, behavior: 'smooth' })}
              className={`text-xs md:text-base uppercase tracking-widest transition-all duration-300 interactive-3d ${currentZone === 'about' ? 'text-accent-primary text-3d' : 'text-white/60 hover:text-white hover:scale-110'}`}
            >
              About
            </button>
            <button
              onClick={() => window.scrollTo({ top: window.innerHeight * 2.25, behavior: 'smooth' })}
              className={`text-xs md:text-base uppercase tracking-widest transition-all duration-300 interactive-3d ${currentZone === 'skills' ? 'text-accent-primary text-3d' : 'text-white/60 hover:text-white hover:scale-110'}`}
            >
              Skills
            </button>
            <button
              onClick={() => window.scrollTo({ top: window.innerHeight * 3.25, behavior: 'smooth' })}
              className={`text-xs md:text-base uppercase tracking-widest transition-all duration-300 interactive-3d ${currentZone === 'projects' ? 'text-accent-primary text-3d' : 'text-white/60 hover:text-white hover:scale-110'}`}
            >
              Projects
            </button>
            <button
              onClick={() => window.scrollTo({ top: window.innerHeight * 4.25, behavior: 'smooth' })}
              className={`text-xs md:text-base uppercase tracking-widest transition-all duration-300 interactive-3d ${currentZone === 'contact' ? 'text-accent-primary text-3d' : 'text-white/60 hover:text-white hover:scale-110'}`}
            >
              Contact
            </button>
            <button
              onClick={() => window.scrollTo({ top: window.innerHeight * 5.25, behavior: 'smooth' })}
              className={`text-xs md:text-base uppercase tracking-widest transition-all duration-300 interactive-3d ${currentZone === 'thanks' ? 'text-accent-primary text-3d' : 'text-white/60 hover:text-white hover:scale-110'}`}
            >
              Thanks
            </button>
          </div>
        </nav>
      </div>
    </div>
  )
}

export default UI
