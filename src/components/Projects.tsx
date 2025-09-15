import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Folder, Code, Database, Brain } from 'lucide-react';

const Projects = () => {
  const portfolioProjects = [
    {
      title: "Anti-Drowsiness System",
      description: "Real-time drowsiness detection system using computer vision and facial landmark detection to alert drivers when they show signs of fatigue.",
      tech: ["Python", "OpenCV", "Dlib", "NumPy", "Pygame"],
      github: "https://github.com/Oddly-satisfied/Anti-drowsiness-system",
      language: "Python",
      category: ["Computer Vision", "AI/ML"]
    },
    {
      title: "Book Recommendation System",
      description: "An intelligent book recommendation system using collaborative filtering and content-based filtering techniques to suggest personalized book recommendations.",
      tech: ["Python", "Pandas", "Scikit-learn", "Flask", "HTML/CSS"],
      github: "https://github.com/Oddly-satisfied/Book-Recommendation-System",
      language: "Python",
      category: ["AI/ML"]
    },
    {
      title: "ETC - Escape The Code",
      description: "A prototype of an Android puzzle game where players solve coding challenges to progress through levels and escape various scenarios.",
      tech: ["C#", "Unity", "Android Studio"],
      github: "https://github.com/Oddly-satisfied/ETC",
      language: "C#",
      category: ["Android", "Game"]
    },
    {
      title: "Resume Parser",
      description: "Machine learning model to extract and parse information from resumes using NLP techniques.",
      tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
      github: "https://github.com/Oddly-satisfied/TW_Internship",
      language: "Python",
      category: ["AI/ML"]
    },
    {
      title: "Solar System VR Simulation",
      description: "A virtual reality simulation of the solar system, allowing users to explore planets in an immersive 3D environment.",
      tech: ["Javascript", "A-Scene", "HTML"],
      github: "https://github.com/Oddly-satisfied/JavaScript/tree/master/projects/Solar_VR",
      language: "Javascript",
      category: ["Web"]
    },
    {
      title: "Online Dictionary",
      description: "An online dictionary application that provides word definitions and their pronounciations.",
      tech: ["JavaScript", "HTML/CSS"],
      github: "https://github.com/Oddly-satisfied/JavaScript/tree/master/projects/Online_Dictionary",
      language: "JavaScript",
      category: ["Web"]
    },
    {
      title: "Weather App",
      description: "A web application that provides real-time weather updates and forecasts using a weather API.",
      tech: ["JavaScript", "HTML/CSS", "API"],
      github: "https://github.com/Oddly-satisfied/JavaScript/tree/master/projects/Weather_App",
      language: "JavaScript",
      category: ["Web"]
    },
    {
      title: "Flappy Bird Clone",
      description: "A clone of the popular Flappy Bird game built using JavaScript and HTML5 Canvas.",
      tech: ["Scratch", "HTML5", "CSS3"],
      github: "https://github.com/Oddly-satisfied/Flappy_Bird",
      language: "Scratch",
      category: ["Game"]
    },
    {
      title: "NOTE - Your Digital Diary Sanctuary",
      description: "NOTE is a user-friendly and feature-rich web application designed to help individuals capture their thoughts, memories, and experiences seamlessly.",
      tech: ["Flask", "HTML/CSS", "JavaScript", "Python"],
      github: "https://github.com/Oddly-satisfied/NOTE",
      language: "Python",
      category: ["Web"]
    },
  ];

  const allProjects = [...portfolioProjects];

  interface Project {
    title: string;
    description: string;
    tech: string[];
    github: string;
    language: string;
    category: string[];
  }

  const categories = [
    { name: "All", icon: Code, filter: () => true },
    { name: "AI/ML", icon: Brain, filter: (project: Project) => project.category.includes("AI/ML") },
    { name: "Android", icon: Brain, filter: (project: Project) => project.category.includes("Android") },
    { name: "Games", icon: Brain, filter: (project: Project) => project.category.includes("Game") },
    { name: "Computer Vision", icon: Database, filter: (project: Project) => project.category.includes("Computer Vision") },
    { name: "Web", icon: Code, filter: (project: Project) => project.category.includes("Web") }
  ];

  const [activeCategory, setActiveCategory] = useState("All");
  const filteredProjects = allProjects.filter(
    categories.find(cat => cat.name === activeCategory)?.filter || (() => true)
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "AI/ML": return <Brain className="w-4 h-4" />;
      case "Computer Vision": return <Database className="w-4 h-4" />;
      case "Web": return <Code className="w-4 h-4" />;
      case "Android": return <Folder className="w-4 h-4" />;
      default: return <Folder className="w-4 h-4" />;
    }
  };

  return (
    <section id="projects" className="py-20 bg-terminal-bg">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-mono font-bold text-center mb-4">
            <span className="text-terminal-muted">{'<'}</span>
            <span className="text-terminal-green">Projects</span>
            <span className="text-terminal-muted">{' />'}</span>
          </h2>
          
          <p className="text-center text-terminal-muted font-mono mb-8">
            $ ls -la ~/projects/
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <button
                  key={category.name}
                  onClick={() => setActiveCategory(category.name)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-mono text-sm transition-all ${
                    activeCategory === category.name
                      ? 'bg-terminal-green text-terminal-bg'
                      : 'bg-terminal-surface border border-terminal-border text-terminal-muted hover:border-terminal-green hover:text-terminal-green'
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  <span>{category.name}</span>
                  <span className="text-xs opacity-70">
                    ({category.name === "All" ? allProjects.length : allProjects.filter(category.filter).length})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Projects Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            key={activeCategory}
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={`${project.title}-${index}`}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="project-card group"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.category.map((cat) => (
                      <div key={cat} className="flex items-center space-x-1">
                        {getCategoryIcon(cat)}
                        <span className="font-mono text-xs text-terminal-blue">{cat}</span>
                      </div>
                    ))}
                    <span className="font-mono text-xs text-terminal-green">{project.language}</span>
                  </div>
                  <div className="flex items-center">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-terminal-muted hover:text-terminal-green transition-colors"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-mono font-semibold text-terminal-text mb-2 group-hover:text-terminal-green transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-terminal-muted text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-terminal-bg border border-terminal-border rounded text-xs font-mono text-terminal-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* GitHub Profile Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-12 space-y-4"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://github.com/Oddly-satisfied"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-terminal-surface border border-terminal-border rounded-lg hover:border-terminal-green transition-all font-mono text-sm group"
              >
                <Github className="w-5 h-5 group-hover:text-terminal-green transition-colors" />
                <span>Main GitHub Profile</span>
              </a>
            </div>
            
            <p className="text-terminal-muted font-mono text-xs">
              For more projects, visit my GitHub profile!
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
