import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'snigdhapandey0467@gmail.com',
      href: 'mailto:snigdhapandey0467@gmail.com'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/Oddly-satisfied',
      href: 'https://github.com/Oddly-satisfied'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/snigdhapandey',
      href: 'https://www.linkedin.com/in/snigdha-pandey-509963247/'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-terminal-surface">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-mono font-bold text-center mb-4">
            <span className="text-terminal-muted">{'<'}</span>
            <span className="text-terminal-green">Contact</span>
            <span className="text-terminal-muted">{' />'}</span>
          </h2>

          <p className="text-center text-terminal-muted font-mono mb-12">
            $ echo "Let's build something amazing together!"
          </p>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Static Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="terminal-window"
            >
              <div className="terminal-header">
                <div className="terminal-dot bg-red-500"></div>
                <div className="terminal-dot bg-yellow-500"></div>
                <div className="terminal-dot bg-green-500"></div>
                <span className="ml-4 font-mono text-sm text-terminal-muted">contact.sh</span>
              </div>

              <div className="p-6">
                <div className="font-mono text-terminal-green mb-4">
                  <span className="text-terminal-muted">$</span> ./send_message.sh
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block font-mono text-sm text-terminal-muted mb-2">
                      {'> '}Enter your name:
                    </label>
                    <input
                      type="text"
                      value="John Doe"
                      readOnly
                      className="w-full bg-terminal-bg border border-terminal-border rounded px-4 py-2 font-mono text-sm text-terminal-text cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-sm text-terminal-muted mb-2">
                      {'> '}Enter your email:
                    </label>
                    <input
                      type="email"
                      value="john@example.com"
                      readOnly
                      className="w-full bg-terminal-bg border border-terminal-border rounded px-4 py-2 font-mono text-sm text-terminal-text cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-sm text-terminal-muted mb-2">
                      {'> '}Enter your message:
                    </label>
                    <textarea
                      value="Hello Snigdha, I'd like to discuss..."
                      readOnly
                      rows={4}
                      className="w-full bg-terminal-bg border border-terminal-border rounded px-4 py-2 font-mono text-sm text-terminal-text resize-none cursor-not-allowed"
                    />
                  </div>

                  <button
                    disabled
                    className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-terminal-green text-terminal-bg font-mono text-sm rounded opacity-50 cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                    <span>Execute send_message()</span>
                  </button>
                </div>

                <div className="mt-4 font-mono text-terminal-green text-sm">
                  <span className="text-terminal-muted">$</span> Message queued for delivery
                </div>
              </div>
            </motion.div>

            {/* Static Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="font-mono font-semibold text-terminal-green text-xl mb-6">
                  Get In Touch
                </h3>
                <p className="text-terminal-muted leading-relaxed mb-6">
                  I'm always excited to discuss new opportunities, collaborate on interesting projects, 
                  or just chat about technology. Feel free to reach out!
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <motion.a
                    key={info.label}
                    href={info.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-4 p-4 bg-terminal-bg border border-terminal-border rounded-lg hover:border-terminal-green transition-all group"
                  >
                    <info.icon className="w-5 h-5 text-terminal-green group-hover:text-terminal-blue transition-colors" />
                    <div>
                      <div className="font-mono text-sm text-terminal-muted">{info.label}</div>
                      <div className="font-mono text-terminal-text group-hover:text-terminal-green transition-colors">
                        {info.value}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
