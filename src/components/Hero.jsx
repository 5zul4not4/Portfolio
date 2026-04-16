import { Code2, Sparkles } from 'lucide-react'

const Hero = () => {
  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-primary to-primary"></div>
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Code2 className="text-blue-400" size={32} />
          <Sparkles className="text-cyan-400" size={24} />
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
          <span className="text-white">Hi, I'm </span>
          <span className="gradient-text">Faizul Hasan</span>
        </h1>
        
        <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-4">
          Backend Developer | AI Integration
        </h2>
        
        <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
          Building scalable backend systems and AI-powered applications
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollToSection('#projects')}
            className="btn-primary flex items-center gap-2"
          >
            View Projects
          </button>
          <button
            onClick={() => scrollToSection('#contact')}
            className="btn-secondary flex items-center gap-2"
          >
            Contact
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
