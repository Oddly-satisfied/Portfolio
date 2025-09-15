
import { motion, AnimatePresence } from 'framer-motion';
import {Menu, X, Download} from 'lucide-react';

interface NavigationProps {
  activeSection: string;
  scrollToSection: (section: string) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

const Navigation = ({
  activeSection,
  scrollToSection,
  isMenuOpen,
  setIsMenuOpen
}: NavigationProps) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleDownloadResume = () => {
    // Create a dummy resume download
    const link = document.createElement('a');
    link.href = '/Resume_Snigdha.pdf'; // Ensure this path is correct
    link.download = 'Resume_Snigdha.pdf';
    link.click();
  };

  return (
    <nav className="fixed top-0 w-full bg-terminal-bg/95 backdrop-blur-sm border-b border-terminal-border z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-mono text-terminal-green font-bold text-lg"
          >
            <span className="text-terminal-muted">{'<'}</span>
            SP
            <span className="text-terminal-muted">{'/>'}</span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`font-mono text-sm transition-colors ${
                  activeSection === item.id
                    ? 'text-terminal-green'
                    : 'text-terminal-muted hover:text-terminal-text'
                }`}
              >
                {activeSection === item.id && <span className="text-terminal-green">{'> '}</span>}
                {item.label}
              </button>
            ))}
            
            <button
              onClick={handleDownloadResume}
              className="flex items-center space-x-2 px-4 py-2 bg-terminal-surface border border-terminal-border rounded-lg hover:border-terminal-green transition-all font-mono text-sm"
            >
              <Download className="w-4 h-4" />
              <span>curl resume.pdf</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-terminal-text"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-terminal-border"
            >
              <div className="py-4 space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`block w-full text-left font-mono text-sm transition-colors ${
                      activeSection === item.id
                        ? 'text-terminal-green'
                        : 'text-terminal-muted hover:text-terminal-text'
                    }`}
                  >
                    {activeSection === item.id && <span className="text-terminal-green">{'> '}</span>}
                    {item.label}
                  </button>
                ))}
                
                <button
                  onClick={handleDownloadResume}
                  className="flex items-center space-x-2 px-4 py-2 bg-terminal-surface border border-terminal-border rounded-lg hover:border-terminal-green transition-all font-mono text-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>curl resume.pdf</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navigation;
