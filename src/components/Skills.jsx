import { Wrench, Database, Brain, Folder } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Backend',
      icon: Wrench,
      skills: ['Node.js', 'Express.js', 'FastAPI'],
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Database',
      icon: Database,
      skills: ['MySQL', 'MongoDB', 'Firebase'],
      color: 'text-green-400',
      bgColor: 'bg-green-500/10',
    },
    {
      title: 'AI/ML',
      icon: Brain,
      skills: ['Scikit-learn', 'Machine Learning', 'OpenAI API'],
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
    },
    {
      title: 'Tools',
      icon: Folder,
      skills: ['Git', 'GitHub', 'VS Code'],
      color: 'text-orange-400',
      bgColor: 'bg-orange-500/10',
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Technical Skills</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category) => {
            const Icon = category.icon
            return (
              <div
                key={category.title}
                className="bg-primary/50 rounded-xl p-6 border border-gray-700/50 card-hover"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`${category.bgColor} p-2 rounded-lg`}>
                    <Icon className={category.color} size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-4 py-2 rounded-full text-sm font-medium ${category.bgColor} ${category.color} border border-current/20`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
