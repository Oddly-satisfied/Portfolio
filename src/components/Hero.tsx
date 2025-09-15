import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = "Creative problem-solver with technical adaptability";

  useEffect(() => {
    let timeout;
    if (currentIndex < fullText.length) {
      timeout = setTimeout(() => {
        setDisplayText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);
    } else {
      // Restart after a small delay once the text is complete
      timeout = setTimeout(() => {
        setDisplayText('');
        setCurrentIndex(0);
      }, 1500); // Delay before restarting
    }
    return () => clearTimeout(timeout);
  }, [currentIndex, fullText]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-16">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="terminal-window max-w-4xl mx-auto"
        >
          {/* Terminal Header */}
          <div className="terminal-header">
            <div className="terminal-dot bg-red-500"></div>
            <div className="terminal-dot bg-yellow-500"></div>
            <div className="terminal-dot bg-green-500"></div>
            <span className="ml-4 font-mono text-sm text-terminal-muted">snigdha@portfolio:~$</span>
          </div>

          {/* Terminal Content */}
          <div className="p-8 space-y-4 text-left">
            <div className="font-mono text-terminal-green">
              <span className="text-terminal-muted">$</span> whoami
            </div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-2"
            >
              <div className="font-mono text-code-keyword">
                function <span className="text-code-function">hello_world</span>() {'{'}
              </div>
              <div className="ml-4 space-y-1">
                <div className="font-mono">
                  <span className="text-code-keyword">const</span>{' '}
                  <span className="text-code-variable">name</span> = 
                  <span className="text-code-string"> "Snigdha Pandey"</span>;
                </div>
                <div className="font-mono">
                  <span className="text-code-keyword">const</span>{' '}
                  <span className="text-code-variable">role</span> = 
                  <span className="text-code-string"> "{displayText}"</span>
                  <span className="animate-blink text-terminal-green">|</span>
                </div>
                <div className="font-mono">
                  <span className="text-code-keyword">const</span>{' '}
                  <span className="text-code-variable">education</span> = 
                  <span className="text-code-string"> "B.Tech CSE - 4th Year"</span>;
                </div>
                <div className="font-mono">
                  <span className="text-code-keyword">return</span>{' '}
                  <span className="text-code-string">`Welcome to my portfolio!`</span>;
                </div>
              </div>
              <div className="font-mono text-code-keyword">{'}'}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="pt-4"
            >
              <div className="font-mono text-terminal-green">
                <span className="text-terminal-muted">$</span> node hello_world.js
              </div>
              <div className="font-mono text-terminal-blue mt-2">
                Welcome to my portfolio!
              </div>
              <div className="font-mono text-terminal-muted mt-1">
                <span className="text-terminal-green">$</span> explore --projects --skills --contact
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center space-y-2 text-terminal-muted">
            <span className="font-mono text-sm">scroll down</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
