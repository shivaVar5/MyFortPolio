import React, { useState } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Code, Briefcase, User, Award, Building2, MapPin, Calendar, Sun, Moon, Zap, Download, Smartphone, Server, Database, Layers } from 'lucide-react';

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [darkMode, setDarkMode] = useState(true);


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
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
        {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/90 backdrop-blur-md z-50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">SV</span>
            </div>
            <div className="hidden md:flex items-center space-x-1">
              {['home', 'about', 'skills', 'experience', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize px-4 py-2 rounded-lg transition-all duration-300 ${
                    activeSection === item 
                      ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  {item}
                </button>
              ))}
              <button onClick={() => setDarkMode(!darkMode)} className="ml-4 p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
            <button className="md:hidden p-2 rounded-lg hover:bg-slate-800 transition-colors" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-md border-t border-slate-800">
            {['home', 'about', 'skills', 'experience', 'projects', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`block w-full text-left px-6 py-3 capitalize transition-colors ${
                  activeSection === item
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border-l-4 border-cyan-500'
                    : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>
     {/* Hero */}
      <section id="home" className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto text-center w-full">
          <div className="mb-8 relative inline-block">
            <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-4xl font-bold border-4 border-cyan-500/30 shadow-2xl shadow-cyan-500/20">
              SV
            </div>
            <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full p-3">
              <Zap className="text-white" size={24} />
            </div>
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight">
            Hi, I'm <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Shiva Varikuppala</span>
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl mb-4 text-slate-300">Full-Stack Developer specializing in</p>
          <p className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">React, MongoDB,</span>
            <span className="text-slate-300"> and </span>
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Node.js</span>
          </p>
          <div className="flex justify-center gap-4 flex-wrap mb-12">
            <button onClick={() => scrollToSection('contact')} className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/30 flex items-center gap-2">
              <Mail size={20} /> Get In Touch
            </button>
            <button className="px-8 py-4 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-600 hover:border-cyan-500/50 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
              <Download size={20} /> Download Resume
            </button>
          </div>
          <div className="flex justify-center gap-4">
            {[
              { icon: Linkedin, href: 'https://linkedin.com' },
              { icon: Github, href: 'https://github.com' },
              { icon: Mail, href: 'mailto:shiva@example.com' }
            ].map((social, i) => (
              <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-800/60 hover:bg-slate-700/80 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/20 border border-slate-700 hover:border-cyan-500/50">
                <social.icon size={24} />
              </a>
            ))}
          </div>
        </div>
      </section>

    {/* About */}
      <section id="about" className="py-10 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">About <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Me</span></h2>
            <p className="text-slate-400 text-lg">Passionate full-stack developer focused on exceptional digital experiences</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-cyan-500/30 transition-all duration-300">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg"><User size={24} /></div>
                  Results-driven Software Developer
                </h3>
                <p className="text-slate-300 leading-relaxed mb-4">
                  With <strong className="text-cyan-400">2+ years of experience</strong> in full-stack development, I specialize in building scalable web and mobile applications across React.js, React Native, and Node.js ecosystems.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Successfully spearheaded development of <strong className="text-blue-400">OTT platforms, music players,</strong> and <strong className="text-purple-400">multiple websites</strong>, focusing on performance optimization and exceptional UX.
                </p>
              </div>
              <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-2xl p-8 border border-cyan-500/20">
                <div className="flex items-center gap-3 mb-4">
                  <Building2 className="text-cyan-400" size={24} />
                  <div>
                    <p className="text-lg font-semibold text-white">Currently at</p>
                    <p className="text-cyan-400 text-xl font-bold">Veniso Solutions Pvt Ltd</p>
                  </div>
                </div>
                <p className="text-slate-300">Building innovative solutions using Next.js with App Routing, SSR, and SEO optimization.</p>
              </div>
            </div>
            <div className="space-y-6">
              {[
                { icon: Code, title: 'Frontend Development', desc: 'Expert in React.js, Next.js, TypeScript, and Tailwind CSS.', gradient: 'from-cyan-500 to-blue-500' },
                { icon: Smartphone, title: 'Mobile Development', desc: 'Specialized in React Native for cross-platform apps.', gradient: 'from-blue-500 to-purple-500' },
                { icon: Server, title: 'Backend Development', desc: 'Proficient in Node.js, Express.js, and RESTful APIs.', gradient: 'from-purple-500 to-pink-500' },
                { icon: Zap, title: 'Performance Optimization', desc: 'Focus on web performance, PWA, and image compression.', gradient: 'from-pink-500 to-red-500' }
              ].map((item, i) => (
                <div key={i} className="group bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-cyan-500/30 transition-all duration-300 hover:transform hover:scale-[1.02]">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 bg-gradient-to-r ${item.gradient} rounded-lg flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon size={28} className="text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold mb-2 text-white group-hover:text-cyan-400 transition-colors">{item.title}</h4>
                      <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    {/* Skills */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Technical <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Skills</span></h2>
            <p className="text-slate-400 text-lg">Comprehensive expertise across the full development stack</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Frontend Development', icon: Code, gradient: 'from-cyan-500 to-blue-500', skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Tailwind CSS'] },
              { title: 'Mobile Development', icon: Smartphone, gradient: 'from-blue-500 to-purple-500', skills: ['React Native', 'iOS Development', 'Android Development', 'Flutter'] },
              { title: 'Backend Development', icon: Server, gradient: 'from-purple-500 to-pink-500', skills: ['Node.js', 'Express.js', 'RESTful APIs', 'WebSockets'] },
              { title: 'Database & Tools', icon: Database, gradient: 'from-pink-500 to-red-500', skills: ['MongoDB', 'MySQL', 'Git', 'GitHub'] },
              { title: 'Specialized Skills', icon: Layers, gradient: 'from-red-500 to-orange-500', skills: ['OTT Platforms', 'PWA', 'AMP', 'Performance'] }
            ].map((cat, i) => (
              <div key={i} className="group bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 hover:border-cyan-500/30 transition-all duration-500 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-3 bg-gradient-to-r ${cat.gradient} rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                    <cat.icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{cat.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, j) => (
                    <span key={j} className="px-3 py-1.5 text-sm rounded-lg bg-slate-700/60 text-slate-200 border border-slate-600/50 transition-all duration-300 hover:scale-105 hover:bg-slate-600/80 hover:text-cyan-400 hover:border-cyan-400/50 cursor-pointer">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

        {/* Experience */}
      <section id="experience" className="py-10 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Work <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Experience</span></h2>
            <p className="text-slate-400 text-lg">Professional journey building innovative solutions</p>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-600 hidden md:block"></div>
            <div className="space-y-12">
              <div className="relative">
                <div className="absolute left-6 top-8 w-5 h-5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full border-4 border-slate-900 hidden md:block z-10"></div>
                <div className="md:ml-20 bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl p-8 border-2 border-transparent hover:border-cyan-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Software Developer</h3>
                      <div className="flex items-center gap-2 text-slate-300 mb-2">
                        <Building2 size={18} className="text-cyan-400" />
                        <span className="font-semibold">Veniso Solutions Pvt Ltd</span>
                      </div>
                    </div>
                    <div className="flex flex-col md:items-end gap-2 mt-4 md:mt-0">
                      <div className="flex items-center gap-2 text-slate-400">
                        <MapPin size={16} className="text-cyan-400" />
                        <span>Hyderabad, India</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400">
                        <Calendar size={16} className="text-cyan-400" />
                        <span>April 2023 – Present</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-300 mb-6 leading-relaxed">Worked across full-stack web and mobile projects, focusing on performance, scalability, and user engagement.</p>
                  <h4 className="text-lg font-semibold mb-4 text-white flex items-center gap-2">
                    <Award className="text-cyan-400" size={20} /> Key Achievements
                  </h4>
                  <ul className="space-y-3 mb-6">
                    {[
                      'Developed multiple OTT platforms using React-Native with video streaming and payment gateways',
                      'Engineered music player application with enhanced audio playback and offline support',
                      'Built Next.js quiz platform with admin dashboard and CSV bulk upload',
                      'Created Flutter Android TV app with WebSocket real-time communication',
                      'Designed user retention strategies including PWA, push notifications, and rewards',
                      'Migrated category pages to AMP, improving load speed and ad performance'
                    ].map((ach, k) => (
                      <li key={k} className="flex items-start gap-3 text-slate-300">
                        <div className="flex-shrink-0 w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mt-2"></div>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Next.js', 'Node.js', 'Flutter', 'WebSockets', 'PWA', 'AMP'].map((tech, l) => (
                      <span key={l} className="px-3 py-1.5 text-xs rounded-lg bg-slate-700/60 text-slate-200 border border-slate-600/50 hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-blue-500/20 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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
      {/* Contact */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Get In <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Touch</span></h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">Open to discussing new projects, creative ideas, or opportunities.</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {[
                { icon: Mail, title: 'Email', value: 'shiva@example.com', href: 'mailto:shiva@example.com', gradient: 'from-cyan-500 to-blue-600' },
                { icon: Github, title: 'GitHub', value: 'github.com/shiva', href: 'https://github.com', gradient: 'from-blue-500 to-purple-600' },
                { icon: Linkedin, title: 'LinkedIn', value: 'linkedin.com/in/shiva', href: 'https://linkedin.com', gradient: 'from-purple-500 to-pink-600' }
              ].map((contact, o) => (
                <a key={o} href={contact.href} target="_blank" rel="noopener noreferrer" className="group bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-cyan-500/30 transition-all duration-500 hover:transform hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/20 text-center">
                  <div className={`inline-flex p-4 bg-gradient-to-r ${contact.gradient} rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <contact.icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-cyan-400 transition-colors">{contact.title}</h3>
                  <p className="text-slate-400 text-sm break-all">{contact.value}</p>
                </a>
              ))}
            </div>
            <div className="text-center">
              <a href="mailto:shiva@example.com" className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/30 text-lg">
                <Mail size={24} /> Send Me an Email
              </a>
            </div>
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