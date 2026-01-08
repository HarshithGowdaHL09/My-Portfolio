import React, { useState, useEffect } from 'react';
import {
  Menu, X, Github, Linkedin, Mail, ExternalLink,
  Code2, Terminal, Cpu, Globe, Palette, Send,
  Server, Database, Layout, ChevronRight, FileText,
  Briefcase, GraduationCap, Award
} from 'lucide-react';

import Profile from './assets/Profile.jpg';
/**
 * --------------------------------------------------------------------------
 * CUSTOM CSS & ANIMATIONS
 * --------------------------------------------------------------------------
 * Adding global styles for scrollbar and custom animations directly in the file
 */
const GlobalStyles = () => (
  <style>{`
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }
    .animate-blink {
      animation: blink 1s step-end infinite;
    }
    @keyframes loading {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }
    .animate-loading-bar {
      animation: loading 0.8s ease-in-out infinite;
    }
    /* Custom Scrollbar for Dark Bluish Theme */
    ::-webkit-scrollbar {
      width: 8px;
    }
    ::-webkit-scrollbar-track {
      background: #020617; /* Slate 950 */
    }
    ::-webkit-scrollbar-thumb {
      background: #3b82f6; 
      border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #2563eb; 
    }
    html {
      scroll-behavior: smooth;
    }
  `}</style>
);

/**
 * --------------------------------------------------------------------------
 * COMPONENTS
 * --------------------------------------------------------------------------
 */

// --- Loading Screen Component ---
const LoadingScreen = ({ onComplete }) => {
  const [text, setText] = useState("");
  const fullText = "<Hello World />";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, index));
      index++;

      if (index > fullText.length) {
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
        }, 1000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 text-gray-100 flex flex-col items-center justify-center">
      <div className="mb-4 text-4xl font-mono font-bold">
        {text} <span className="animate-blink ml-1">|</span>
      </div>
      <div className="w-[200px] h-[2px] bg-slate-800 rounded relative overflow-hidden">
        <div className="w-[50%] h-full bg-blue-500 shadow-[0_0_15px_#3b82f6] animate-loading-bar"></div>
      </div>
    </div>
  );
};

// --- RevealOnScroll Utility ---
const RevealOnScroll = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = React.useRef(null);

  useEffect(() => {
    const scrollObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          scrollObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      scrollObserver.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        scrollObserver.disconnect();
      }
    };
  }, []);

  return (
    <div ref={ref} className={`transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      {children}
    </div>
  );
};

// --- Navbar Component ---
const Navbar = ({ menuOpen, setMenuOpen }) => {
  return (
    <nav className="fixed w-full top-0 z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800 shadow-lg transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#home" className="text-xl font-bold font-mono text-white tracking-tighter hover:text-blue-500 transition-colors">
            {'<Harshith Gowda H L />'}
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {['Home', 'About', 'Experience', 'Skills', 'Projects', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-300 hover:text-white hover:bg-white/5 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden absolute w-full bg-slate-950/95 backdrop-blur-xl border-b border-slate-800 transition-all duration-300 ease-in-out ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10 pointer-events-none'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {['Home', 'About', 'Experience', 'Skills', 'Projects', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium hover:bg-white/5 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

// --- Hero Component ---
const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-950">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] animate-[pulse_4s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] animate-[pulse_4s_ease-in-out_infinite_1s]"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <RevealOnScroll>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
            Hi, I'm <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Harshith Gowda H L</span>
          </h1>

          <p className="text-lg md:text-2xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Building scalable applications and crafting intuitive user experiences using React, Django, and Flask, with hands-on experience in embedded systems and a strong focus on practical, real-world development.
          </p>

          <div className="flex justify-center gap-4">
            <a href="#projects" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded font-medium transition-all transform hover:-translate-y-1 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
              View My Works
            </a>
            <a href="#contact" className="border border-white/10 hover:border-blue-500/50 text-white px-8 py-4 rounded font-medium transition-all hover:bg-blue-500/10">
              Contact Me  !
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

// --- About Component ---
const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-900 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Me</h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full shadow-[0_0_10px_#3b82f6]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* Image Column */}
            <div className="relative group flex justify-center md:justify-end pr-0 md:pr-12">
              <div className="w-64 h-64 md:w-80 md:h-80 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition duration-300"></div>
                <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-slate-700 bg-slate-800 shadow-2xl">
                  <img
                    src={Profile}
                    alt="Profile"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-20"></div>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="space-y-8">
              <div className="p-8 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl hover:border-blue-500/30 transition-all">
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  I am a computer science student with a strong interest in building practical and user-focused software solutions. I enjoy learning by doing and have hands-on experience developing web applications using React, Django, and Flask, focusing on clean UI, scalability, and real-world usability.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Alongside web development, I also have experience working with embedded systems, which has helped me understand hardware–software interaction and problem-solving at a low level. I like exploring how different technologies connect together, from frontend interfaces to backend logic and embedded components.
                </p>

                <p className="text-gray-300 text-lg leading-relaxed">
                  <p>         ""</p>
                  I am continuously improving my skills by working on real projects, experimenting with new tools, and strengthening my foundation in both software development and system-level concepts.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: <Code2 className="text-blue-400 w-6 h-6" />, title: "Frontend", desc: "HTML, CSS, JS, React, Tailwind" },
                  { icon: <Server className="text-purple-400 w-6 h-6" />, title: "Backend", desc: "Django, Flask" },
                  { icon: <Database className="text-green-400 w-6 h-6" />, title: "Database", desc: "PostgreSQL, Oracle" },
                  { icon: <Globe className="text-cyan-400 w-6 h-6" />, title: "DevOps", desc: "-, -" }
                ].map((item, index) => (
                  <div key={index} className="p-4 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_4px_20px_-12px_rgba(59,130,246,0.5)] transition-all">
                    <div className="flex items-center gap-3 mb-2">
                      {item.icon}
                      <h3 className="font-bold text-white text-lg">{item.title}</h3>
                    </div>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

// --- Experience Component ---
const Experience = () => {
  const experiences = [
    {
      company: "CodeAlpha",
      role: "Full Stack Developer Intern",
      period: "2026-Jan-1 - 2026-Jan-31",
      description: "Developed and maintained web applications using React, Node.js and Django. Learnt best practices in code versioning and collaborative development using Git and GitHub. and gained strong problem-solving skills by debugging and optimizing code."
    }

  ];

  const education = [
    {
      school: "Government Polytechnic, Turuvekere",
      degree: "Diploma. in Computer Science",
      period: "2021-2024",
      description: "Graduated with Honors. Specialized in Computer Science and Engineering."
    },
    {
      school: "Siddaganga Institute of Technology, Tumakuru",
      degree: "B.E. in Information Science",
      period: "2021-2024",
      description: "Pursuing Bachelor's degree with a focus on Information Science and Engineering."
    }
  ];

  return (
    <section id="experience" className="py-24 bg-slate-950 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Work Experience</h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full shadow-[0_0_10px_#3b82f6]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Work History */}
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="flex gap-4 p-6 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-blue-500/30 transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                  <div className="mt-1">
                    <Briefcase className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-blue-400 font-medium">{exp.company}</p>
                    <p className="text-gray-400 text-sm mb-4">{exp.period}</p>
                    <p className="text-gray-300">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="space-y-8">
              <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-blue-500/30 transition-all">
                <div className="flex items-center gap-3 mb-6">
                  <GraduationCap className="w-8 h-8 text-blue-400" />
                  <h3 className="text-2xl font-bold text-white">Education</h3>
                </div>
                {education.map((edu, index) => (
                  <div key={index} className="mb-6 last:mb-0 border-l-2 border-blue-500/30 pl-6 relative">
                    <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[7px] top-1.5 shadow-[0_0_10px_#3b82f6]"></div>
                    <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                    <p className="text-blue-400">{edu.school}</p>
                    <p className="text-gray-400 text-sm mb-2">{edu.period}</p>
                    <p className="text-gray-300">{edu.description}</p>
                  </div>
                ))}
              </div>

              {/* Achievements/Certifications */}
              <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-blue-500/30 transition-all">
                <div className="flex items-center gap-3 mb-6">
                  <Award className="w-8 h-8 text-blue-400" />
                  <h3 className="text-2xl font-bold text-white">Achievements</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-gray-300 hover:text-white transition-colors">
                    <span className="w-2 h-2 mt-2 bg-blue-500 rounded-full"></span>
                    Certified Using python to interact with the Operating System - Coursera, Google
                  </li>
                  <li className="flex items-start gap-3 text-gray-300 hover:text-white transition-colors">
                    <span className="w-2 h-2 mt-2 bg-blue-500 rounded-full"></span>
                    2nd Place at Global Codeathan 2025
                  </li>
                  <li className="flex items-start gap-3 text-gray-300 hover:text-white transition-colors">
                    <span className="w-2 h-2 mt-2 bg-blue-500 rounded-full"></span>
                    Solved 150+ problems on LeetCode and Geeks for Geeks
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

// --- Skills Component ---
const Skills = () => {
  const skills = [
    {
      category: "Frontend",
      icon: <Layout className="w-6 h-6 text-blue-400" />,
      items: ["React", "Tailwind CSS", "Next.js", "HTML", "CSS", "JavaScript"]
    },
    {
      category: "Backend",
      icon: <Server className="w-6 h-6 text-green-400" />,
      items: ["Node.js", "Java", "Python", "Django", "Flask", "REST APIs"]
    },
    {
      category: "DevOps & Tools",
      icon: <Terminal className="w-6 h-6 text-purple-400" />,
      items: ["Docker", "Git Hub", "-", "Git", "-", "Linux", "CI/CD"]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical Proficiency</h2>
            <div className="w-16 h-1 bg-purple-500 mx-auto rounded-full shadow-[0_0_10px_#a855f7]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="group bg-slate-900/50 p-8 rounded-2xl border border-slate-800 hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] transition-all duration-300">
                <div className="flex items-center gap-3 mb-6">
                  {skill.icon}
                  <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">{skill.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-slate-800/50 border border-slate-700/50 rounded-full text-sm text-gray-300 hover:bg-purple-500/20 hover:text-white hover:border-purple-500/30 transition-all cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

// --- Projects Component ---
const Projects = () => {
  const projects = [
    {
      title: "Oral Health Monitoring and Cancer Detection",
      description: "Oral Health Monitoring and Cancer Detection is a web application that utilizes AI to analyze oral images for early detection of oral cancer and monitor overall oral health.",
      tech: ["React", "Flask", "Gemini API", "CNN(Image Classification)"],
      link: "https://github.com/HarshithGowdaHL09/Oral-Health-Monitoring-and-Cancer-Detection"
    },
    {
      title: "SmartCrop-Predictor",
      description: "SmartCrop-Predictor is an AI-powered web application that helps farmers optimize crop selection and maximize yields based on soil health, weather patterns, and market trends.",
      tech: ["Flask", "HTML", "Tailwind", "Random Forest Classifier"],
      link: "https://github.com/HarshithGowdaHL09/SmartCrop-Predictor"
    },
    {
      title: "Typing Speed Test",
      description: "A mobile application that allows users to test and improve their typing speed through engaging exercises keeping track of progress over time.",
      tech: ["Java", "XML", "Android Studio"],
      link: "https://github.com/HarshithGowdaHL09/Typing-Speed-Test"
    },
    {
      title: "Secure File Transmission Using Public Key Encryption",
      description: "The main perspective of the project is to communicate the file with other system or user more securely from the third party attack. ",
      tech: ["Java", "Swings", "AWT kit", "Socket Programming"],
      link: "https://github.com/HarshithGowdaHL09/Secure-File-Transmission-Using-Public-Key-Encryption"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Projects</h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full shadow-[0_0_10px_#3b82f6]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group relative overflow-hidden rounded-2xl bg-slate-800 border border-slate-700 hover:border-blue-500/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="p-8 relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((tech, idx) => (
                      <span key={idx} className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-medium border border-blue-500/20">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    <a href={project.link} className="flex items-center gap-2 text-white hover:text-blue-400 transition-colors font-medium">
                      View Project <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
                {/* Hover Gradient Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

// --- Contact Component ---
const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get In Touch</h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full shadow-[0_0_10px_#3b82f6]"></div>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl border border-slate-800 p-8 md:p-12 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

              {/* Left Side: Contact Info & Resume */}
              <div className="space-y-8">
                <h3 className="text-2xl font-bold text-white">Let's Connect</h3>
                <p className="text-gray-400 leading-relaxed">
                  I'm currently looking for new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>

                <div className="flex flex-col gap-6">
                  <a href="mailto:hlharshithgowda291@gmail.com" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
                    <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700 group-hover:border-blue-500/50 group-hover:bg-blue-500/10 transition-all">
                      <Mail className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <span className="block text-sm font-medium text-gray-500">Email</span>
                      <span className="text-lg font-semibold text-white">hlharshithgowda291@gmail.com</span>
                    </div>
                  </a>

                  <a href="https://github.com/HarshithGowdaHL09" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
                    <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700 group-hover:border-blue-500/50 group-hover:bg-blue-500/10 transition-all">
                      <Github className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <span className="block text-sm font-medium text-gray-500">GitHub</span>
                      <span className="text-lg font-semibold text-white">github.com/Harshith</span>
                    </div>
                  </a>

                  <a href="https://www.linkedin.com/in/harshith-gowda-h-l-061b72304/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
                    <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700 group-hover:border-blue-500/50 group-hover:bg-blue-500/10 transition-all">
                      <Linkedin className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <span className="block text-sm font-medium text-gray-500">LinkedIn</span>
                      <span className="text-lg font-semibold text-white">linkedin.com/in/harshith-gowda-h-l</span>
                    </div>
                  </a>
                </div>

                <div className="pt-4">
                  <a
                    href="https://drive.google.com/file/d/1V2Xc8Aajsp0KENamDIh_zt2twvU2zJfH/view"
                    download
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-all shadow-lg hover:shadow-blue-500/25 transform hover:-translate-y-1"
                  >
                    <FileText className="w-5 h-5" /> View My Resume
                  </a>
                </div>
              </div>

              {/* Right Side: Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-300">Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder-gray-500"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-300">Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder-gray-500"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
                  <textarea
                    id="message"
                    rows="5"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder-gray-500 resize-none"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>

                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20">
                  Send Message <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

// --- Footer Component ---
const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6">
          <span className="text-2xl font-bold font-mono text-white tracking-tighter">{'<Harshith Gowda H L />'}</span>
        </div>
        <p className="text-gray-400 mb-6">
          Built with React, Tailwind CSS, and a lot of 👓
        </p>
        <div className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Harshith Gowda H L. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

// --- Main App Component ---
const App = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}

      <div className={`min-h-screen bg-slate-950 text-gray-100 font-sans transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
        <GlobalStyles />
        <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </>
  );
};

export default App;