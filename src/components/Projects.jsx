import { ExternalLink, Github, Star, Award } from 'lucide-react'

const Projects = () => {
  const [filter, setFilter] = React.useState('all')

  const projects = [
    {
      title: 'PreCare – Pregnancy Risk Prediction System',
      description: 'ML-based system predicting 12 pregnancy risks using longitudinal patient data. Implements SHAP for model explainability with an integrated alert system for high-risk cases.',
      tech: ['Python', 'FastAPI', 'Scikit-learn', 'Firebase', 'ML'],
      github: 'https://github.com/faizul-hasan/precure',
      demo: null,
      highlight: true,
      category: 'ai',
    },
    {
      title: 'GenWebAI – AI Website Generator',
      description: 'Full-stack application that generates complete websites using OpenAI API. Features dynamic content generation and customizable templates.',
      tech: ['Node.js', 'OpenAI API', 'Express.js'],
      github: 'https://github.com/faizul-hasan/genwebai',
      demo: null,
      highlight: false,
      category: 'ai',
    },
    {
      title: 'PrinteX – Smart Print Shop System',
      description: 'Backend automation system with file handling capabilities and payment integration. Streamlines print shop operations and order management.',
      tech: ['Node.js', 'Express.js', 'MongoDB'],
      github: 'https://github.com/faizul-hasan/printex',
      demo: null,
      highlight: false,
      category: 'backend',
    },
  ]

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'ai', label: 'AI Projects' },
    { id: 'backend', label: 'Backend Projects' },
  ]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter)

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Featured Projects</h2>
        
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                filter === cat.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-secondary text-gray-300 hover:bg-secondary/80'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className={`bg-secondary/50 rounded-2xl p-6 border transition-all duration-300 card-hover ${
                project.highlight
                  ? 'border-blue-500/50 bg-gradient-to-br from-blue-900/20 to-secondary/50'
                  : 'border-gray-700/50'
              }`}
            >
              {project.highlight && (
                <div className="flex items-center gap-2 mb-3">
                  <Award className="text-blue-400" size={18} />
                  <span className="text-blue-400 text-sm font-medium">Featured Project</span>
                </div>
              )}
              
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                {project.highlight && <Star className="text-yellow-400" size={20} />}
                {project.title}
              </h3>
              
              <p className="text-gray-400 mb-4 leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-primary/50 rounded-full text-xs font-medium text-gray-300 border border-gray-600/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors duration-300 text-sm font-medium"
                >
                  <Github size={16} />
                  View Code
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-300 text-sm font-medium"
                  >
                    <ExternalLink size={16} />
                    Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import React from 'react'

export default Projects
