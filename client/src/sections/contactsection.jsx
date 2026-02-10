import { motion } from 'framer-motion'
import { useStore } from '../store'

const ContactSection = () => {
  const { currentZone } = useStore()

  return (
    <motion.div
      className="relative w-full h-full flex items-center justify-center p-4 md:p-8 perspective-1000 space-bg aurora-bg"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: currentZone === 'contact' ? 1 : 0,
        scale: currentZone === 'contact' ? 1 : 0.9,
        pointerEvents: currentZone === 'contact' ? 'auto' : 'none'
      }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-2xl w-full mx-auto overflow-y-auto max-h-full custom-scrollbar p-2">
        <motion.div
          className="text-center mb-6"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: currentZone === 'contact' ? 0 : 50, opacity: currentZone === 'contact' ? 1 : 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
            Initiate Contact
          </h2>
          <p className="text-xs md:text-sm text-white/70">
            Ready to bring your visionary ideas to life? Let's build something extraordinary.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div
            className="glass-panel p-4 rounded-xl space-y-3 card-3d interactive-3d depth-1 float-3d"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: currentZone === 'contact' ? 0 : -50, opacity: currentZone === 'contact' ? 1 : 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h3 className="text-base font-bold text-accent-primary">Connect with me</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white/70 hover:text-white transition-colors cursor-pointer group">
                <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-accent-primary/20 group-hover:text-accent-primary transition-all text-[10px]">
                  <i className="fas fa-envelope"></i>
                </div>
                <span className="text-xs">hello@cyberportfolio.com</span>
              </div>
              <div className="flex items-center gap-2 text-white/70 hover:text-white transition-colors cursor-pointer group">
                <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-accent-secondary/20 group-hover:text-accent-secondary transition-all text-[10px]">
                  <i className="fab fa-github"></i>
                </div>
                <span className="text-xs">github.com/cyberdev</span>
              </div>
              <div className="flex items-center gap-2 text-white/70 hover:text-white transition-colors cursor-pointer group">
                <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-accent-primary/20 group-hover:text-accent-primary transition-all text-[10px]">
                  <i className="fab fa-linkedin"></i>
                </div>
                <span className="text-xs">linkedin.com/in/cyberdev</span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5">
              <p className="text-[9px] text-white/40 italic">
                Currently available for freelance opportunities and interesting collaborations.
              </p>
            </div>
          </motion.div>

          <motion.form
            className="glass-panel p-4 rounded-xl space-y-2 card-3d interactive-3d depth-2 float-3d"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: currentZone === 'contact' ? 0 : 50, opacity: currentZone === 'contact' ? 1 : 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-1">Name</label>
              <input
                type="text"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-accent-primary transition-colors"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-1">Email</label>
              <input
                type="email"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-accent-primary transition-colors"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-1">Message</label>
              <textarea
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-accent-primary transition-colors h-24 resize-none"
                placeholder="How can I help you?"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-accent-primary to-accent-secondary text-black font-bold rounded-lg hover:opacity-90 transition-opacity uppercase tracking-widest btn-3d pulse-glow depth-1 text-xs"
            >
              Send Signal
            </button>
          </motion.form>
        </div>
      </div>
    </motion.div>
  )
}

export default ContactSection
