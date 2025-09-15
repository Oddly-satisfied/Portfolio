
import { motion } from 'framer-motion';
import {User, GraduationCap, Calendar} from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-terminal-bg">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-mono font-bold text-center mb-12">
            <span className="text-terminal-muted">{'<'}</span>
            <span className="text-terminal-green">About</span>
            <span className="text-terminal-muted">{' />'}</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Code Editor Style */}
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dot bg-red-500"></div>
                <div className="terminal-dot bg-yellow-500"></div>
                <div className="terminal-dot bg-green-500"></div>
                <span className="ml-4 font-mono text-sm text-terminal-muted">about_me.js</span>
              </div>
              
              <div className="p-6 font-mono text-sm">
                <div className="flex">
                  <div className="text-terminal-muted mr-4 select-none">
                    {Array.from({ length: 15 }, (_, i) => (
                      <div key={i}>{String(i + 1).padStart(2, '0')}</div>
                    ))}
                  </div>
                  
                  <div className="flex-1 space-y-1">
                    <div><span className="text-code-keyword">class</span> <span className="text-code-function">SnigdhaPandey</span> {'{'}</div>
                    <div className="ml-4"><span className="text-code-keyword">constructor</span>() {'{'}</div>
                    <div className="ml-8"><span className="text-code-keyword">this</span>.<span className="text-code-variable">name</span> = <span className="text-code-string">"Snigdha Pandey"</span>;</div>
                    <div className="ml-8"><span className="text-code-keyword">this</span>.<span className="text-code-variable">degree</span> = <span className="text-code-string">"B.Tech CSE"</span>;</div>
                    <div className="ml-8"><span className="text-code-keyword">this</span>.<span className="text-code-variable">year</span> = <span className="text-code-string">"4th Year"</span>;</div>
                    <div className="ml-8"><span className="text-code-keyword">this</span>.<span className="text-code-variable">interests</span> = [</div>
                    <div className="ml-12"><span className="text-code-string">"Artificial Intelligence"</span>,</div>
                    <div className="ml-12"><span className="text-code-string">"Machine Learning"</span>,</div>
                    <div className="ml-12"><span className="text-code-string">"Data Science"</span>,</div>
                    <div className="ml-12"><span className="text-code-string">"Frontend Development"</span></div>
                    <div className="ml-12"><span className="text-code-string">"Git/Github"</span></div>
                    <div className="ml-12"><span className="text-code-string">"Backend Development"</span></div>
                    <div className="ml-12"><span className="text-code-string">"Computer Vision"</span></div>
                    <div className="ml-8">];</div>
                    <div className="ml-4">{'}'}</div>
                    <div>{'}'}</div>
                    <div></div>
                    <div><span className="text-code-comment">// Creating an instance</span></div>
                    <div><span className="text-code-keyword">const</span> <span className="text-code-variable">developer</span> = <span className="text-code-keyword">new</span> <span className="text-code-function">SnigdhaPandey</span>();</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Info Cards */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-terminal-surface border border-terminal-border rounded-lg p-6"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <User className="w-5 h-5 text-terminal-green" />
                  <h3 className="font-mono font-semibold text-terminal-green">Personal Info</h3>
                </div>
                <p className="text-terminal-muted leading-relaxed">
                  I’m a passionate 4th-year Computer Science student fascinated by AI, ML, and emerging technologies like React and Node. I enjoy solving complex problems and building innovative solutions that drive real-world impact.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="bg-terminal-surface border border-terminal-border rounded-lg p-6"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <GraduationCap className="w-5 h-5 text-terminal-green" />
                  <h3 className="font-mono font-semibold text-terminal-green">Education</h3>
                </div>
                <div className="space-y-2 text-terminal-muted">
                  <p><strong>Bachelor of Technology</strong></p>
                  <p>Computer Science & Engineering</p>
                  <p>Currently in 4th Year</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
                className="bg-terminal-surface border border-terminal-border rounded-lg p-6"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <Calendar className="w-5 h-5 text-terminal-green" />
                  <h3 className="font-mono font-semibold text-terminal-green">Current Focus</h3>
                </div>
                <div className="space-y-2 text-terminal-muted">
                  <p>• Advanced Machine Learning Algorithms</p>
                  <p>• Computer Vision Applications</p>
                  <p>• Deep Learning & Neural Networks</p>
                  <p>• Data Analysis & Visualization</p>
                  <p>• Frontend Development</p>
                  <p>• Reinforcement Learning</p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
