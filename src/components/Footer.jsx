import { Heart, Code2 } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="py-8 px-4 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Code2 className="text-blue-400" size={20} />
            <span className="text-gray-400">Faizul Hasan</span>
          </div>
          
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Built with <Heart className="text-red-500" size={14} /> using React & Tailwind CSS
          </p>
          
          <p className="text-gray-500 text-sm">
            © {currentYear} Faizul Hasan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
