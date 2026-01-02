import React, { useState } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Code, Briefcase, User, Award } from 'lucide-react';

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');



  const projects = [
   {
  title: 'User Retention & Engagement System',
  description: 'Designed and implemented analytics-driven retention features including PWA installation flow, push notifications, rating system, and referral-based reward mechanisms to improve returning users and session engagement.',
  tech: ['JavaScript', 'Web Analytics', 'PWA', 'Push Notifications', 'Product Design'],
  link: '#'
},

    {
  title: 'High-Performance Category Pages (AMP Migration)',
  description: 'Migrated category listing pages from standard HTML to AMP to significantly improve load speed, reduce bounce rate, and increase ad revenue by delivering faster, mobile-optimized user experiences.',
  tech: ['HTML', 'AMP', 'JavaScript', 'Web Performance', 'SEO'],
  link: '#'
},

 {
  title: 'Image Compression Tool (TinyPNG-like Internal Utility)',
  description: 'Built a full-stack image compression tool to automate and optimize image size reduction for web assets. The tool significantly reduced manual effort and improved page load performance by compressing images efficiently without quality loss.',
  tech: ['React', 'Node.js', 'Sharp', 'REST API', 'Web Performance'],
  link: '#'
},

   {
  title: 'Real-Time Android TV Gaming Platform with Mobile Controller',
  description: 'Built and deployed an Android TV gaming platform where games are dynamically loaded via server-driven JSON. Implemented real-time communication using WebSockets with a Kotlin-based server layer to connect TV WebView games and a mobile HTML controller over the same local network, enabling low-latency, multi-device gameplay.',
  tech: ['Flutter', 'Android TV', 'Kotlin', 'WebSockets', 'WebView', 'JSON APIs'],
  link: 'https://play.google.com/store/apps/details?id=com.mudgames.tvapp'
},

    {
  title: 'Quiz Platform with Admin Dashboard & Bulk Upload',
  description: 'Developed a quiz web platform using Next.js along with a custom admin dashboard to manage questions. Implemented CSV-based bulk upload functionality to streamline content management and reduce manual data entry.',
  tech: ['Next.js', 'React', 'Node.js', 'CSV Processing', 'REST APIs'],
  link: 'https://mudgames.in/testgame/QuizzWebSite/dashboard_v4/'
}

   
  ];
  // Skills 

  const skills = [
  {
    category: 'Frontend',
    items: [
      'JavaScript',
      'React',
      'Next.js',
      'HTML & CSS',
      'AMP',
      'Flutter',
      'WebView Integration'
    ]
  },
  {
    category: 'Backend',
    items: [
      'Node.js',
      'REST APIs',
      'CSV Parsing & Upload',
      'Image Processing (Sharp)',
      'WebSockets',
      'Kotlin'
    ]
  },
  {
    category: 'Performance & Optimization',
    items: [
      'Web Performance',
      'Image Compression',
      'PWA & Service Workers',
      'Lazy Loading'
    ]
  },
  {
    category: 'Real-Time & Integration',
    items: [
      'WebSockets',
      'Cross-device Integration'
    ]
  },
  {
    category: 'Analytics & Product',
    items: [
      'User Analytics',
      'Retention Strategy',
      'Push Notifications',
      'Referral & Rewards'
    ]
  }
];



  const experience = [
    {
      role: 'Full Stack Developer',
      company: 'Tech Solutions Inc.',
      period: '2023 - Present',
      description: 'Developed and maintained web applications, implemented new features, and optimized performance.'
    },
    {
      role: 'Frontend Developer',
      company: 'Digital Agency',
      period: '2022 - 2023',
      description: 'Created responsive websites, collaborated with design team, and improved user experience.'
    }
  ];

  const scrollToSection = (section) => {
    setActiveSection(section);
    setMenuOpen(false);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };
const borderStyles = [
  'border-blue-500 hover:shadow-blue-500/30',
  'border-green-500 hover:shadow-green-500/30',
  'border-purple-500 hover:shadow-purple-500/30',
  'border-yellow-500 hover:shadow-yellow-500/30',
  'border-pink-500 hover:shadow-pink-500/30',
];


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm z-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Portfolio
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize hover:text-blue-400 transition-colors ${
                    activeSection === item ? 'text-blue-400' : ''
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-slate-700">
            {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="block w-full text-left px-4 py-3 capitalize hover:bg-slate-700 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-5xl font-bold">
              JD
            </div>
          </div>
          <h1 className="text-2xl sm:text-5xl md:text-6xl font-bold mb-6">
            Hi, I'm <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Shiva Varikuppala</span>
          </h1>
          <p className="text-xs sm:text-xl md:text-xl mb-6 text-gray-500">
            Full-Stack Developer specializing in <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">React, Next js and Node.js</span>
          </p>
          
          <div className="flex justify-center gap-4 flex-wrap">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition-colors"
            >
              Contact Me
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-10 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <User className="text-blue-400" size={32} />
            <h2 className="text-3xl sm:text-4xl font-bold">About Me</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-slate-300 text-lg mb-4">
                I'm a Full Stack Developer with 3 years of professional experience in designing and developing web applications. I have a strong foundation in both frontend and backend technologies.
              </p>
              <p className="text-slate-300 text-lg">
                My journey in software development has been driven by curiosity and a passion for problem-solving. I'm constantly learning new technologies and best practices to deliver high-quality solutions.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Award className="text-blue-400 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Professional Growth</h3>
                  <p className="text-slate-400">Continuously expanding expertise through hands-on projects and staying current with industry trends.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Code className="text-purple-400 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Clean Code Advocate</h3>
                  <p className="text-slate-400">Writing maintainable, scalable, and efficient code following best practices and design patterns.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Briefcase className="text-green-400 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Team Collaboration</h3>
                  <p className="text-slate-400">Experienced in agile environments, code reviews, and cross-functional team collaboration.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

  <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Modern Technologies
          </h2>
          <p className="text-slate-400 text-center mb-12">Skills & Expertise</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">
            {skills.map((group, index) => (
              <div
                key={index}
                className={`
                  w-full max-w-sm
                  min-h-[280px]
                  flex flex-col
                  rounded-xl
                  border-2
                  border-t-8
                  p-6
                  bg-slate-800/80
                  backdrop-blur-sm
                  transition-all duration-500
                  hover:-translate-y-2
                  hover:shadow-2xl
                  hover:shadow-blue-500/20
                  ${borderStyles[index % borderStyles.length]}
                `}
              >
                <h3 className="text-xl font-semibold mb-6 text-white">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-sm rounded-full bg-slate-700/60 text-slate-200 border border-slate-600/50
                      transition-all duration-300 hover:scale-110 hover:bg-slate-600/80 hover:text-blue-400 hover:border-blue-400/50 cursor-pointer"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    {/*  */}

      {/* Projects Section */}
      <section id="projects" className="py-10 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Featured Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-blue-500 transition-all hover:transform hover:scale-105"
              >
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-slate-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                >
                  View Project <ExternalLink size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Work Experience</h2>
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-purple-500 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                    <p className="text-blue-400 text-lg">{exp.company}</p>
                  </div>
                  <span className="text-slate-400 mt-2 sm:mt-0">{exp.period}</span>
                </div>
                <p className="text-slate-300">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">Get In Touch</h2>
          <p className="text-slate-300 text-lg mb-12 max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <div className="flex justify-center gap-6 flex-wrap">
            <a
              href="mailto:john.doe@example.com"
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
            >
              <Mail size={20} /> Email Me
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition-colors"
            >
              <Github size={20} /> GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition-colors"
            >
              <Linkedin size={20} /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-700">
        <div className="max-w-6xl mx-auto text-center text-slate-400">
          <p>© 2026 Shiva Varikuppala. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}