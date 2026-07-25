import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-8 border-t border-white/5 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <p className="font-semibold text-white">Emmanuel Gideon Itiri</p>
          <p className="text-sm text-muted">Designed and developed by Emmanuel Gideon Itiri.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <a href="https://github.com/quukr" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-white transition-colors" aria-label="GitHub">
            <FaGithub size={20} />
          </a>
          <a href="https://www.linkedin.com/in/aionx-dev-8106a8366/" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-white transition-colors" aria-label="LinkedIn">
            <FaLinkedin size={20} />
          </a>
          <a href="https://x.com/itiriemmanuel" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-white transition-colors" aria-label="Twitter">
            <FaTwitter size={20} />
          </a>
          <a href="mailto:itiriemmanuel2@gmail.com" className="text-muted hover:text-white transition-colors" aria-label="Email">
            <Mail size={20} />
          </a>
        </div>
        
        <div className="flex flex-col items-center md:items-end gap-1 text-sm text-muted">
          <p>&copy; {currentYear} All rights reserved.</p>
          <p>Built with Next.js</p>
        </div>
      </div>
    </footer>
  );
}
