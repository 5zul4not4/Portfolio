import { Mail, Github, Linkedin, Send } from 'lucide-react'

const Contact = () => {
  const contactLinks = [
    {
      name: 'Email',
      value: 'faizulha2003@gmail.com',
      href: 'mailto:faizulha2003@gmail.com',
      icon: Mail,
      color: 'text-red-400',
      bgColor: 'bg-red-500/10',
    },
    {
      name: 'GitHub',
      value: 'github.com/faizul-hasan',
      href: 'https://github.com/5zul4not4/',
      icon: Github,
      color: 'text-gray-300',
      bgColor: 'bg-gray-500/10',
    },
    {
      name: 'LinkedIn',
      value: 'linkedin.com/in/faizul-hasan',
      href: 'https://www.linkedin.com/in/faizul-hasan-n-375375239/',
      icon: Linkedin,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
    },
  ]

  return (
    <section id="contact" className="py-20 px-4 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Get In Touch</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, projects, or just want to say hi? 
            Feel free to reach out!
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactLinks.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-secondary/50 rounded-xl p-6 border border-gray-700/50 card-hover text-center"
              >
                <div className={`${link.bgColor} w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Icon className={link.color} size={24} />
                </div>
                <h3 className="text-white font-semibold mb-1">{link.name}</h3>
                <p className="text-gray-400 text-sm">{link.value}</p>
              </a>
            )
          })}
        </div>
        
        <div className="text-center">
          <a
            href="mailto:faizulha2003@gmail.com"
            className="inline-flex items-center gap-2 btn-primary"
          >
            <Send size={18} />
            Send Message
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
