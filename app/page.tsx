'use client';

import { motion, Variants } from 'framer-motion';
import { Mail, Briefcase, GraduationCap, ChevronRight, Globe, Users, CheckCircle } from 'lucide-react';
import { FaGithub, FaLinkedin, FaJava, FaReact, FaPython, FaAws, FaRobot, FaCogs, FaChartBar } from 'react-icons/fa';
import { SiSpringboot, SiNextdotjs, SiDjango, SiMysql, SiPostgresql, SiMongodb, SiJira, SiConfluence } from 'react-icons/si';

export default function Portfolio() {
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const techSkills = [
    { name: "Java", icon: <FaJava className="text-[#f89820]" size={18} /> },
    { name: "Spring Boot", icon: <SiSpringboot className="text-[#6db33f]" size={18} /> },
    { name: "React", icon: <FaReact className="text-[#61dafb]" size={18} /> },
    { name: "Next.js", icon: <SiNextdotjs className="text-black" size={18} /> },
    { name: "Python", icon: <FaPython className="text-[#3776ab]" size={18} /> },
    { name: "Django", icon: <SiDjango className="text-[#092e20]" size={18} /> },
    { name: "MySQL", icon: <SiMysql className="text-[#4479a1]" size={18} /> },
    { name: "PostgreSQL", icon: <SiPostgresql className="text-[#336791]" size={18} /> },
    { name: "MongoDB", icon: <SiMongodb className="text-[#47a248]" size={18} /> },
    { name: "Jira", icon: <SiJira className="text-[#0052cc]" size={18} /> },
    { name: "Confluence", icon: <SiConfluence className="text-[#172b4d]" size={18} /> },
    { name: "TestRail", icon: <FaCogs className="text-gray-600" size={18} /> },
    { name: "Power BI", icon: <FaChartBar className="text-[#f2c811]" size={18} /> },
    { name: "AWS (Basic)", icon: <FaAws className="text-[#ff9900]" size={18} /> },
    { name: "VibeCoding", icon: <FaRobot className="text-purple-600" size={18} /> },
    { name: "AI Automation", icon: <FaRobot className="text-indigo-600" size={18} /> }
  ];

  const softSkills = [
    "Teamwork", "Problem-Solving", "Leadership", "Accountability", 
    "Communication", "Adaptability", "Attention to Detail", "Critical Thinking"
  ];

  const languages = [
    { name: "English", level: "B2 - Fluent/Communicative", flag: "🇺🇸" },
    { name: "Spanish", level: "Native", flag: "🇲🇽" }
  ];

  return (
    <main className="min-h-screen font-sans text-gray-800 selection:bg-navyblue selection:text-white relative overflow-hidden">
      
      <div className="fixed inset-0 z-[-1] bg-[#f4f4f5]">
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-70"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-[#f8fafc]/50 to-[#f4f4f5]"></div>
      </div>
      
      <section className="relative min-h-[90vh] flex items-center justify-center px-6 lg:px-20">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-blue-200/50 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10 pt-20 md:pt-0">
          
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={staggerContainer}
            className="flex flex-col justify-center text-center md:text-left"
          >
            <motion.p variants={fadeInUp} className="text-lightnavy font-bold tracking-widest uppercase mb-4 text-sm">
              Fullstack Software Developer
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-5xl lg:text-7xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
              Alejandro Darío <br />
              <span className="text-navyblue">Alvarado Ortiz</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-gray-600 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
              Engineering student with a strong foundation in scalable web applications using Java, Spring Boot, and React. Experienced in QA methodologies, bridging the gap between development and flawless production deployments.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              <motion.a 
                href="mailto:alvaradoortizalejandrodario@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-navyblue text-white px-8 py-3 rounded-full font-medium flex items-center gap-2 shadow-lg shadow-blue-900/20 hover:bg-lightnavy transition-colors"
              >
                <Mail size={18} /> Contact Me
              </motion.a>
              
              <motion.a 
                href="https://github.com/Duraknezz" target="_blank" rel="noreferrer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="p-3 bg-white text-gray-700 rounded-full shadow-md hover:text-navyblue transition-colors border border-gray-100"
              >
                <FaGithub size={22} />
              </motion.a>

              <motion.a 
                href="https://www.linkedin.com/in/alejandro-dario-alvarado-ortíz-b23440339" target="_blank" rel="noreferrer"
                whileHover={{ scale: 1.1, rotate: -5 }}
                className="p-3 bg-white text-gray-700 rounded-full shadow-md hover:text-navyblue transition-colors border border-gray-100"
              >
                <FaLinkedin size={22} />
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex justify-center md:justify-end relative z-10"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full border-4 border-navyblue shadow-2xl overflow-hidden group bg-white">
              <img src="/profile.jpeg" alt="Alejandro Alvarado" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-20 relative z-10">
        <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp} className="flex items-center gap-3 mb-12">
            <Briefcase className="text-navyblue" size={32} />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Professional Experience</h2>
          </motion.div>

          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-navyblue shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10"></div>
              <motion.div 
                whileHover={{ scale: 1.02, y: -5 }} 
                className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all cursor-default"
              >
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-bold text-xl text-gray-900">Petco</h3>
                  <span className="text-sm font-semibold text-navyblue bg-blue-50 px-3 py-1 rounded-full">Feb 2026 - Present</span>
                </div>
                <h4 className="text-md font-medium text-gray-500 mb-4">Fullstack Software Developer</h4>
                <ul className="text-gray-600 text-sm space-y-2">
                  <li className="flex items-start gap-2"><ChevronRight size={16} className="text-navyblue shrink-0 mt-0.5"/> Develop and maintain server/client-side apps with Java and Spring Boot in production.</li>
                  <li className="flex items-start gap-2"><ChevronRight size={16} className="text-navyblue shrink-0 mt-0.5"/> Manage complete issue lifecycle via Jira and document processes in Confluence.</li>
                  <li className="flex items-start gap-2"><ChevronRight size={16} className="text-navyblue shrink-0 mt-0.5"/> Execute smoke and regression testing in POS labs to validate deployment stability.</li>
                </ul>
              </motion.div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-lightnavy shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10"></div>
              <motion.div 
                whileHover={{ scale: 1.02, y: -5 }} 
                className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all cursor-default"
              >
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-bold text-xl text-gray-900">Inst. Tecnológico de Morelia</h3>
                </div>
                <h4 className="text-md font-medium text-gray-500 mb-4">Fullstack Web Developer</h4>
                <ul className="text-gray-600 text-sm space-y-2">
                  <li className="flex items-start gap-2"><ChevronRight size={16} className="text-navyblue shrink-0 mt-0.5"/> Developed React Frontend integrating with Java/Spring Boot Backend services.</li>
                  <li className="flex items-start gap-2"><ChevronRight size={16} className="text-navyblue shrink-0 mt-0.5"/> Managed SIGA platform support using Python and Django for faculty management.</li>
                </ul>
              </motion.div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-gray-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10"></div>
              <motion.div 
                whileHover={{ scale: 1.02, y: -5 }} 
                className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all cursor-default"
              >
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-bold text-xl text-gray-900">Repsol DownStream</h3>
                </div>
                <h4 className="text-md font-medium text-gray-500 mb-4">New Projects Intern (Data & BI)</h4>
                <ul className="text-gray-600 text-sm space-y-2">
                  <li className="flex items-start gap-2"><ChevronRight size={16} className="text-navyblue shrink-0 mt-0.5"/> Drove strategic pricing decisions via Power BI dashboards and Power Query.</li>
                  <li className="flex items-start gap-2"><ChevronRight size={16} className="text-navyblue shrink-0 mt-0.5"/> Evaluated commercial viability of products using robust data analysis.</li>
                </ul>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      <section className="py-10 px-6 lg:px-20 relative z-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="lg:col-span-2 flex flex-col gap-8">
            <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-sm border border-gray-100 h-fit">
              <div className="flex items-center gap-3 mb-8">
                <FaCogs className="text-navyblue" size={28} />
                <h2 className="text-2xl font-bold text-gray-900">Technical Arsenal</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {techSkills.map((skill, index) => (
                  <motion.div 
                    key={index}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl font-medium shadow-sm hover:border-navyblue hover:text-navyblue transition-colors cursor-default"
                  >
                    {skill.icon}
                    <span>{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeInUp}
              className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-sm border border-gray-100 h-fit"
            >
              <div className="flex items-center gap-3 mb-6">
                <Users className="text-navyblue" size={24} />
                <h2 className="text-xl font-bold text-gray-900">Soft Skills</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((skill, index) => (
                  <motion.span 
                    key={index} 
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="flex items-center gap-1.5 bg-blue-50/50 text-navyblue border border-blue-100 px-3 py-1.5 rounded-lg text-sm font-medium cursor-default transition-all"
                  >
                    <CheckCircle size={14} className="text-lightnavy opacity-80" />
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="space-y-8 flex flex-col">
            
            <motion.div 
              whileHover={{ scale: 1.02, y: -5 }}
              variants={fadeInUp} 
              className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all cursor-default"
            >
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap className="text-navyblue" size={28} />
                <h2 className="text-2xl font-bold text-gray-900">Education</h2>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight">B.S. in Computer Systems Engineering</h3>
                <p className="text-md text-navyblue font-medium mb-3">Instituto Tecnológico de Morelia</p>
                <div className="flex flex-col gap-2 text-sm text-gray-500">
                  <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full w-max font-medium">All coursework completed</span>
                  <span>2021 - Present</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-sm border border-gray-100 flex-grow">
              <div className="flex items-center gap-3 mb-6">
                <Globe className="text-navyblue" size={24} />
                <h2 className="text-xl font-bold text-gray-900">Languages</h2>
              </div>
              <div className="space-y-3">
                {languages.map((lang, index) => (
                  <motion.div 
                    key={index} 
                    whileHover={{ x: 5 }}
                    className="flex justify-between items-center border-b border-gray-100 pb-3 last:border-0 last:pb-0 group cursor-default"
                  >
                    <span className="font-semibold text-gray-800 flex items-center gap-2">
                      <span className="text-xl group-hover:scale-125 transition-transform">{lang.flag}</span> 
                      {lang.name}
                    </span>
                    <span className="text-sm font-medium text-gray-500 bg-gray-50 px-3 py-1 rounded-lg group-hover:bg-blue-50 group-hover:text-navyblue transition-colors">{lang.level}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </motion.div>

        </div>
      </section>

      <footer className="bg-navyblue text-center py-8 text-blue-200 relative z-10 mt-10">
        <p>© {new Date().getFullYear()} Alejandro Darío Alvarado Ortiz. All rights reserved.</p>
      </footer>
    </main>
  );
}