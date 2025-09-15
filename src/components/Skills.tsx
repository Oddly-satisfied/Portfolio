
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Python", "C++", "JavaScript", "TypeScript", "Java", "SQL"]
    },
    {
      title: "AI/ML & Data Science",
      skills: ["TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "NumPy", "OpenCV", "Matplotlib", "Seaborn"]
    },
    {
      title: "Web Technologies",
      skills: ["React", "Node.js", "HTML5", "CSS3", "Tailwind CSS", "MongoDB", "Express.js"]
    },
    {
      title: "Tools & Platforms",
      skills: ["Git", "GitHub", "Jupyter", "VS Code", "Docker", "AWS", "Google Colab"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="skills" className="py-20 bg-terminal-surface">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-mono font-bold text-center mb-12">
            <span className="text-terminal-muted">{'<'}</span>
            <span className="text-terminal-green">Skills</span>
            <span className="text-terminal-muted">{' />'}</span>
          </h2>

          {/* Terminal-style skills display */}
          <div className="terminal-window max-w-4xl mx-auto mb-12">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="ml-4 font-mono text-sm text-terminal-muted">skills.json</span>
            </div>
            
            <div className="p-6 font-mono text-sm">
              <div className="text-code-keyword">{'{'}</div>
              <div className="ml-4">
                <span className="text-code-string">"developer"</span>: <span className="text-code-string">"Snigdha Pandey"</span>,
              </div>
              <div className="ml-4">
                <span className="text-code-string">"specialization"</span>: <span className="text-code-string">"AI/ML & Data Science"</span>,
              </div>
              <div className="ml-4">
                <span className="text-code-string">"experience_level"</span>: <span className="text-code-string">"Intermediate"</span>,
              </div>
              <div className="ml-4">
                <span className="text-code-string">"technologies"</span>: [
              </div>
              {skillCategories.map((category, categoryIndex) => (
                <div key={category.title} className="ml-8">
                  <div className="text-code-comment">// {category.title}</div>
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill} className="ml-4">
                      <span className="text-code-string">"{skill}"</span>
                      {categoryIndex < skillCategories.length - 1 || skillIndex < category.skills.length - 1 ? ',' : ''}
                    </div>
                  ))}
                </div>
              ))}
              <div className="ml-4">]</div>
              <div className="text-code-keyword">{'}'}</div>
            </div>
          </div>

          {/* Skills Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {skillCategories.map((category) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="bg-terminal-bg border border-terminal-border rounded-lg p-6"
              >
                <h3 className="font-mono font-semibold text-terminal-green mb-4 text-sm">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className="skill-tag"
                    >
                      &lt;{skill}/&gt;
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
