import { User } from 'lucide-react'

const About = () => {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <User className="text-blue-400" size={28} />
          <h2 className="text-3xl font-bold text-white">About Me</h2>
        </div>
        
        <div className="bg-secondary/50 rounded-2xl p-8 border border-gray-700/50">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            I'm an MCA student with a strong passion for backend development and artificial intelligence. 
            My focus lies in building robust, scalable systems and integrating AI capabilities into 
            real-world applications.
          </p>
          
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            With hands-on experience in APIs, machine learning, and system design, I enjoy tackling 
            complex problems and creating solutions that make a difference. I'm particularly interested 
            in developing AI-powered applications that solve practical challenges.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <div className="bg-primary/50 rounded-lg p-4 border border-gray-700/50">
              <h3 className="text-blue-400 font-semibold mb-2">Education</h3>
              <p className="text-gray-400">MCA Student</p>
              <p className="text-gray-500 text-sm">Chennai, India</p>
            </div>
            <div className="bg-primary/50 rounded-lg p-4 border border-gray-700/50">
              <h3 className="text-blue-400 font-semibold mb-2">Focus Areas</h3>
              <p className="text-gray-400">Backend Development</p>
              <p className="text-gray-500 text-sm">AI/ML Integration</p>
            </div>
            <div className="bg-primary/50 rounded-lg p-4 border border-gray-700/50">
              <h3 className="text-blue-400 font-semibold mb-2">Experience</h3>
              <p className="text-gray-400">Real-world Projects</p>
              <p className="text-gray-500 text-sm">Hands-on Development</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
