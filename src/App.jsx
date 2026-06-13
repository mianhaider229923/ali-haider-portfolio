import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaBars, FaTimes, FaDownload, FaChevronRight, FaCode, FaLaptopCode, FaGraduationCap, FaDesktop, FaServer, FaDatabase, FaTools, FaExternalLinkAlt, FaUserGraduate, FaUser, FaPaperPlane, FaArrowUp } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import profileImg from 'assets/images/profile.jpg';
import emailjs from '@emailjs/browser';
import cvFile from 'assets/cv/Ali_Haider_CV.pdf';
import appointmentBookingImg from '../assets/appointment-booking-v2.png';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', 'sending'

  useEffect(() => {
    // Loading Screen
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // Navbar background and ScrollTop button visibility
      setIsScrolled(window.scrollY > 20);
      setShowScrollTop(window.scrollY > 500);

      // Active Section Spy
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      let current = 'home';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // If the section is near the top of the viewport
          if (rect.top <= 150 && rect.bottom >= 150) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitStatus(null);
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitStatus('sending');

    const serviceID = import.meta.env.EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.EMAILJS_PUBLIC_KEY;

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
      to_email: 'alihaider229923@gmail.com'
    };

    emailjs.send(serviceID, templateID, templateParams, publicKey)
      .then((response) => {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      })
      .catch((error) => {
        setSubmitStatus('error');
        console.error('EmailJS Error:', error);
      });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] bg-[#0F172A] flex items-center justify-center"
          >
            <div className="relative">
              <div className="w-20 h-20 border-4 border-neon-blue/30 border-t-neon-cyan rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-neon-cyan font-bold text-xl tracking-wider animate-pulse">AH</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen bg-[#0F172A] text-slate-200 font-sans selection:bg-neon-blue/30 overflow-x-hidden">
        {/* Background gradients */}
        <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-neon-blue/10 blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-neon-cyan/10 blur-[120px]"></div>
        </div>

        {/* Navbar */}
        <nav
          className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
            isScrolled 
              ? 'glassmorphism border-white/10 py-4 shadow-lg shadow-black/50' 
              : 'bg-transparent border-transparent py-6'
          }`}
        >
          <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
            <a href="#" className="text-2xl font-bold tracking-tighter" onClick={(e) => { e.preventDefault(); scrollToTop(); }}>
              <span className="text-white">Ali</span>
              <span className="text-neon-cyan">Haider</span>
              <span className="text-neon-blue">.</span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`text-sm font-medium transition-colors duration-300 relative group ${
                    activeSection === item.toLowerCase() ? 'text-neon-cyan' : 'text-slate-300 hover:text-neon-cyan'
                  }`}
                >
                  {item}
                  <span className={`absolute -bottom-1 left-0 h-[2px] bg-neon-cyan transition-all duration-300 ${
                    activeSection === item.toLowerCase() ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-slate-300 hover:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>

          {/* Mobile Nav */}
          <div
            className={`md:hidden absolute top-full left-0 w-full glassmorphism border-t border-white/10 transition-all duration-300 overflow-hidden ${
              mobileMenuOpen ? 'max-h-64 opacity-100 py-4' : 'max-h-0 opacity-0 py-0'
            }`}
          >
            <div className="flex flex-col items-center space-y-4">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`${activeSection === item.toLowerCase() ? 'text-neon-cyan' : 'text-slate-300 hover:text-neon-cyan'} transition-colors`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative">
          <div className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <motion.div 
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="flex flex-col space-y-6 z-10 order-2 md:order-1"
            >
              <div className="space-y-2">
                <h2 className="text-neon-cyan font-mono text-lg md:text-xl flex items-center space-x-2">
                  <span>Hello, It's Me</span>
                </h2>
                <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
                  Ali Haider
                </h1>
                <h3 className="text-2xl md:text-3xl font-semibold text-slate-300 mt-2 flex items-center flex-wrap gap-2 h-[40px] md:h-[48px]">
                  And I'm a <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan inline-block">
                    <TypeAnimation
                      sequence={[
                        'Full Stack Developer',
                        2000,
                        'MERN Stack Developer',
                        2000,
                        'React Developer',
                        2000
                      ]}
                      wrapper="span"
                      speed={50}
                      repeat={Infinity}
                    />
                  </span>
                </h3>
              </div>

              <p className="text-slate-400 text-lg max-w-lg leading-relaxed">
                BS Computer Science Student passionate about Full Stack Web Development. Experienced in building modern MERN Stack applications with responsive and user-friendly interfaces.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a 
                  href={cvFile} 
                  download="Ali_Haider_CV.pdf" 
                  className="px-6 py-3 rounded-full bg-transparent border border-neon-cyan text-neon-cyan hover:bg-neon-cyan/10 transition-all duration-300 flex items-center space-x-2 group relative overflow-hidden"
                >
                  <span className="relative z-10 font-medium">Download CV</span>
                  <FaDownload size={18} className="relative z-10 group-hover:-translate-y-1 transition-transform" />
                  <div className="absolute inset-0 bg-neon-cyan/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </a>
                <a href="#contact" className="px-6 py-3 rounded-full bg-gradient-to-r from-neon-blue to-neon-cyan text-slate-900 font-semibold hover:shadow-[0_0_20px_rgba(0,255,255,0.4)] transition-all duration-300 flex items-center space-x-2 group">
                  <span>Contact Me</span>
                  <FaChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              <div className="flex items-center space-x-5 pt-8">
                {[
                  { icon: <FaGithub size={20} />, href: "#" },
                  { icon: <FaLinkedin size={20} />, href: "https://www.linkedin.com/in/ali-haider-a07240263" },
                  { icon: <FaEnvelope size={20} />, href: "mailto:alihaider229923@gmail.com" }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-12 h-12 rounded-full glassmorphism flex items-center justify-center text-slate-300 hover:text-neon-cyan hover:border-neon-cyan hover:shadow-[0_0_15px_rgba(0,255,255,0.3)] transition-all duration-300 group hover:-translate-y-1"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Right Content - Circular Profile */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex justify-center items-center z-10 order-1 md:order-2"
            >
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-64 h-64 md:w-96 md:h-96"
              >
                {/* Glowing Background Glow */}
                <div className="absolute inset-0 bg-neon-blue/20 blur-3xl rounded-full"></div>
                
                {/* Circular frame */}
                <div className="absolute inset-0 z-10 p-1">
                  <div className="w-full h-full bg-slate-800 flex items-center justify-center overflow-hidden rounded-full shadow-[0_15px_30px_rgba(0,0,0,0.5),_0_0_30px_rgba(0,243,255,0.25)] border-2 border-neon-cyan/50">
                    <img 
                      src={profileImg} 
                      alt="Ali Haider - Full Stack Web Developer" 
                      className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-all duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent mix-blend-multiply"></div>
                  </div>
                </div>

                {/* Glowing Border Circle */}
                <div 
                  className="absolute inset-0 z-20 pointer-events-none rounded-full"
                  style={{
                    boxShadow: 'inset 0 0 20px rgba(0, 243, 255, 0.4), 0 0 15px rgba(0, 255, 255, 0.2)',
                    border: '2px solid rgba(0, 255, 255, 0.4)'
                  }}
                ></div>
                
                {/* Outer decorative elements */}
                <div className="absolute -inset-4 border border-neon-cyan/30 rounded-full animate-[spin_10s_linear_infinite] border-dashed"></div>
                <div className="absolute -inset-8 border border-neon-blue/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 relative">
          <motion.div 
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="container mx-auto px-6 md:px-12 relative z-10"
          >
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                About <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan">Me</span>
              </h2>
              <div className="w-24 h-1 bg-neon-cyan mx-auto rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* About Text Content */}
              <div className="glassmorphism p-8 rounded-2xl border-l-4 border-l-neon-blue hover:shadow-[0_0_30px_rgba(0,255,255,0.15)] transition-all duration-500">
                <h3 className="text-2xl font-semibold text-white mb-4">
                  BS Computer Science Student & Web Developer
                </h3>
                <div className="space-y-4 text-slate-400 leading-relaxed">
                  <p>
                    I am a passionate <strong className="text-neon-cyan font-medium">BS Computer Science Student</strong> with a strong foundation in software engineering principles and web technologies. 
                  </p>
                  <p>
                    Having successfully completed a comprehensive <strong className="text-neon-blue font-medium">Full Stack Web Development Course</strong>, I have cultivated a deep interest and proficiency in <strong className="text-slate-200">MERN Stack Development</strong>.
                  </p>
                  <p>
                    My goal is to leverage my skills to build innovative, responsive, and user-centric applications while continuously expanding my knowledge in the ever-evolving field of software engineering.
                  </p>
                </div>
              </div>

              {/* Statistics Cards */}
              <motion.div 
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
              >
                {[
                  {
                    icon: <FaCode className="text-neon-blue text-3xl mb-3" />,
                    count: "2",
                    label: "Projects Completed"
                  },
                  {
                    icon: <FaLaptopCode className="text-neon-cyan text-3xl mb-3" />,
                    count: "10+",
                    label: "Technologies Learned"
                  },
                  {
                    icon: <FaGraduationCap className="text-purple-400 text-3xl mb-3" />,
                    count: "1",
                    label: "Course Completed",
                    subtext: "Full Stack Web Development",
                    colSpan: true
                  }
                ].map((stat, index) => (
                  <motion.div 
                    variants={fadeInUp}
                    key={index} 
                    className={`glassmorphism p-6 rounded-xl border border-white/5 flex flex-col items-center text-center hover:-translate-y-2 hover:border-neon-cyan/50 hover:shadow-[0_10px_30px_rgba(0,255,255,0.1)] transition-all duration-300 ${stat.colSpan ? 'sm:col-span-2' : ''}`}
                  >
                    {stat.icon}
                    <h4 className="text-3xl font-bold text-white mb-1">{stat.count}</h4>
                    <p className="text-slate-300 font-medium">{stat.label}</p>
                    {stat.subtext && <p className="text-sm text-slate-500 mt-1">{stat.subtext}</p>}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 relative">
          <motion.div 
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="container mx-auto px-6 md:px-12 relative z-10"
          >
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                My <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan">Skills</span>
              </h2>
              <div className="w-24 h-1 bg-neon-cyan mx-auto rounded-full"></div>
            </div>

            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8"
            >
              {[
                {
                  title: "Frontend",
                  icon: <FaDesktop className="text-neon-blue mb-4 text-3xl" />,
                  skills: [
                    { name: "HTML5", level: "95%" },
                    { name: "CSS3", level: "90%" },
                    { name: "JavaScript", level: "85%" },
                    { name: "Bootstrap", level: "80%" },
                    { name: "Tailwind CSS", level: "85%" },
                    { name: "React.js", level: "80%" }
                  ]
                },
                {
                  title: "Backend",
                  icon: <FaServer className="text-neon-cyan mb-4 text-3xl" />,
                  skills: [
                    { name: "Node.js", level: "75%" },
                    { name: "Express.js", level: "75%" }
                  ]
                },
                {
                  title: "Database",
                  icon: <FaDatabase className="text-purple-400 mb-4 text-3xl" />,
                  skills: [
                    { name: "MongoDB", level: "80%" }
                  ]
                },
                {
                  title: "Tools",
                  icon: <FaTools className="text-pink-400 mb-4 text-3xl" />,
                  skills: [
                    { name: "Git", level: "85%" },
                    { name: "GitHub", level: "85%" },
                    { name: "VS Code", level: "90%" }
                  ]
                }
              ].map((category, index) => (
                <motion.div 
                  variants={fadeInUp}
                  key={index} 
                  className="glassmorphism p-8 rounded-2xl border border-white/5 hover:border-neon-cyan/30 hover:shadow-[0_10px_30px_rgba(0,255,255,0.1)] transition-all duration-300 group"
                >
                  <div className="flex items-center space-x-4 mb-6">
                    {category.icon}
                    <h3 className="text-2xl font-semibold text-white">{category.title}</h3>
                  </div>
                  
                  <div className="space-y-6">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex}>
                        <div className="flex justify-between mb-2">
                          <span className="text-slate-300 font-medium">{skill.name}</span>
                          <span className="text-neon-cyan text-sm">{skill.level}</span>
                        </div>
                        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: skill.level }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-neon-blue to-neon-cyan rounded-full relative group-hover:animate-pulse"
                          >
                            <div className="absolute top-0 right-0 bottom-0 w-2 bg-white/30 rounded-full blur-[2px]"></div>
                          </motion.div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 relative">
          <motion.div 
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="container mx-auto px-6 md:px-12 relative z-10"
          >
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan">Projects</span>
              </h2>
              <div className="w-24 h-1 bg-neon-cyan mx-auto rounded-full"></div>
            </div>

            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-10"
            >
              {[
                {
                  title: "SmartBook – Appointment Booking System",
                  description: "A full-stack MERN application that allows users to book appointments, manage schedules, receive notifications, track appointment history, and manage profiles through a modern dashboard.",
                  tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Bootstrap"],
                  image: appointmentBookingImg
                },
                {
                  title: "Banking System Application",
                  description: "A MERN Stack banking management system featuring user accounts, transactions, balance management, authentication, dashboard analytics, and secure operations.",
                  tech: ["React.js", "Node.js",  "MongoDB"],
                  image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop"
                }
              ].map((project, index) => (
                <motion.div 
                  variants={fadeInUp}
                  key={index} 
                  className="glassmorphism rounded-2xl overflow-hidden border border-white/5 hover:border-neon-cyan/50 hover:shadow-[0_10px_40px_rgba(0,255,255,0.15)] transition-all duration-500 group flex flex-col"
                >
                  {/* Image Container */}
                  <div className="relative h-60 w-full overflow-hidden rounded-t-2xl shadow-md border-b border-white/10">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Content Container */}
                  <div className="p-8 flex-grow flex flex-col relative z-20">
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 mb-6 flex-grow leading-relaxed">
                      {project.description}
                    </p>
                    
                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((tech, techIndex) => (
                        <span 
                          key={techIndex} 
                          className="px-3 py-1 text-xs font-medium text-neon-blue bg-neon-blue/10 border border-neon-blue/20 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-4">
                      <button className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-neon-blue to-neon-cyan text-slate-900 font-semibold hover:shadow-[0_0_20px_rgba(0,255,255,0.4)] transition-all duration-300 flex items-center justify-center space-x-2 group/btn">
                        <span>Live Demo</span>
                        <FaExternalLinkAlt size={16} className="group-hover/btn:scale-110 transition-transform" />
                      </button>
                      <button className="py-3 px-4 rounded-xl bg-slate-800 border border-slate-700 text-white hover:bg-slate-700 hover:border-slate-600 transition-all duration-300 flex items-center justify-center space-x-2 group/btn">
                        <FaGithub size={20} className="group-hover/btn:scale-110 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 relative">
          <motion.div 
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="container mx-auto px-6 md:px-12 relative z-10"
          >
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan">Touch</span>
              </h2>
              <div className="w-24 h-1 bg-neon-cyan mx-auto rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-5 gap-12">
              {/* Contact Info */}
              <motion.div 
                variants={fadeInUp}
                className="md:col-span-2 space-y-8"
              >
                <div className="glassmorphism p-8 rounded-2xl border-l-4 border-l-neon-cyan hover:shadow-[0_0_30px_rgba(0,255,255,0.15)] transition-all duration-500">
                  <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-slate-800/50 flex items-center justify-center text-neon-blue border border-white/5">
                        <FaUser size={20} />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Name</p>
                        <p className="text-lg font-medium text-white">Ali Haider</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-slate-800/50 flex items-center justify-center text-neon-cyan border border-white/5">
                        <FaUserGraduate size={20} />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Education</p>
                        <p className="text-lg font-medium text-white">BS Computer Science</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-slate-800/50 flex items-center justify-center text-purple-400 border border-white/5">
                        <FaLaptopCode size={20} />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Role</p>
                        <p className="text-lg font-medium text-white">Full Stack Web Developer</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-slate-800/50 flex items-center justify-center text-pink-400 border border-white/5">
                        <FaEnvelope size={20} />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Email</p>
                        <a href="mailto:alihaider229923@gmail.com" className="text-lg font-medium text-white hover:text-neon-cyan transition-colors">
                          alihaider229923@gmail.com
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-8 border-t border-white/10">
                    <p className="text-slate-400 mb-4">Connect with me</p>
                    <div className="flex items-center space-x-4">
                      <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:text-neon-cyan hover:bg-slate-700 transition-all duration-300 group">
                        <FaGithub size={18} className="group-hover:scale-110 transition-transform" />
                      </a>
                      <a href="https://www.linkedin.com/in/ali-haider-a07240263" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:text-neon-blue hover:bg-slate-700 transition-all duration-300 group">
                        <FaLinkedin size={18} className="group-hover:scale-110 transition-transform" />
                      </a>
                      <a href="mailto:alihaider229923@gmail.com" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:text-purple-400 hover:bg-slate-700 transition-all duration-300 group">
                        <FaEnvelope size={18} className="group-hover:scale-110 transition-transform" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div 
                variants={fadeInUp}
                className="md:col-span-3"
              >
                <form onSubmit={handleFormSubmit} className="glassmorphism p-8 rounded-2xl border border-white/5">
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Your Name</label>
                      <input 
                        type="text" 
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all duration-300"
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Your Email</label>
                      <input 
                        type="email" 
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all duration-300"
                        placeholder="john@example.com"
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <label htmlFor="subject" className="block text-sm font-medium text-slate-400 mb-2">Subject</label>
                    <input 
                      type="text" 
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all duration-300"
                      placeholder="Project Inquiry"
                    />
                    {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject}</p>}
                  </div>

                  <div className="mb-8">
                    <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                    <textarea 
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all duration-300 resize-none"
                      placeholder="Hello, I'd like to talk about..."
                    ></textarea>
                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <button 
                    type="submit"
                    disabled={submitStatus === 'sending'}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-neon-blue to-neon-cyan text-slate-900 font-bold text-lg hover:shadow-[0_0_20px_rgba(0,255,255,0.4)] transition-all duration-300 flex items-center justify-center space-x-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span>{submitStatus === 'sending' ? 'Sending...' : 'Send Message'}</span>
                    <FaPaperPlane className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                  </button>
                  
                  {submitStatus === 'success' && <p className="text-green-400 text-sm mt-4 text-center">Message sent successfully!</p>}
                  {submitStatus === 'error' && <p className="text-red-400 text-sm mt-4 text-center">Failed to send the message. Please try again.</p>}
                </form>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="py-8 border-t border-white/10 text-center text-slate-500 text-sm glassmorphism">
          <div className="container mx-auto px-6">
            <p>&copy; {new Date().getFullYear()} Ali Haider. All rights reserved.</p>
            <p className="mt-2 text-slate-400">
              Email: <a href="mailto:alihaider229923@gmail.com" className="text-neon-cyan hover:underline">alihaider229923@gmail.com</a>
            </p>
          </div>
        </footer>

        {/* Scroll To Top Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={scrollToTop}
              className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-gradient-to-r from-neon-blue to-neon-cyan text-slate-900 flex items-center justify-center shadow-[0_0_20px_rgba(0,255,255,0.4)] hover:scale-110 transition-transform z-50"
            >
              <FaArrowUp size={20} />
            </motion.button>
          )}
        </AnimatePresence>

      </div>
    </>
  );
}

export default App;
