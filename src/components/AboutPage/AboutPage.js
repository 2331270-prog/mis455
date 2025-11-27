import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaLightbulb, FaHandshake, FaSearch, FaComments, FaCode, FaDatabase, FaServer, FaPalette, FaMobileAlt, FaShieldAlt, FaRocket } from 'react-icons/fa';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';

const AboutPage = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const features = [
    {
      icon: <FaUsers className="text-3xl text-indigo-600" />,
      title: "Connect Students",
      description: "Create meaningful connections between students based on shared skills and interests",
      color: "from-indigo-500 to-purple-600"
    },
    {
      icon: <FaLightbulb className="text-3xl text-purple-600" />,
      title: "Skill Sharing",
      description: "Share your expertise and learn from others in a collaborative environment",
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: <FaHandshake className="text-3xl text-pink-600" />,
      title: "Collaboration",
      description: "Find project partners and collaborate on innovative ideas together",
      color: "from-pink-500 to-rose-600"
    },
    {
      icon: <FaSearch className="text-3xl text-rose-600" />,
      title: "Skill Discovery",
      description: "Search and discover talent based on specific skills and expertise",
      color: "from-rose-500 to-red-600"
    },
    {
      icon: <FaComments className="text-3xl text-red-600" />,
      title: "Communication",
      description: "Built-in messaging system for seamless collaboration between users",
      color: "from-red-500 to-orange-600"
    }
  ];

  const technologies = [
    { name: "React.js", icon: <FaCode />, color: "text-blue-600" },
    { name: "Node.js", icon: <FaServer />, color: "text-green-600" },
    { name: "Express.js", icon: <FaServer />, color: "text-gray-600" },
    { name: "MongoDB", icon: <FaDatabase />, color: "text-green-700" },
    { name: "Mongoose", icon: <FaDatabase />, color: "text-yellow-600" },
    { name: "Tailwind CSS", icon: <FaPalette />, color: "text-cyan-600" },
    { name: "JWT", icon: <FaShieldAlt />, color: "text-purple-600" },
    { name: "Framer Motion", icon: <FaMobileAlt />, color: "text-pink-600" }
  ];

  const timeline = [
    {
      phase: "Phase 1: Planning & Design",
      duration: "Week 1-2",
      tasks: [
        "Project requirement analysis",
        "UI/UX design with modern aesthetics",
        "Database schema design",
        "API architecture planning"
      ]
    },
    {
      phase: "Phase 2: Backend Development",
      duration: "Week 3-4",
      tasks: [
        "Setup Node.js + Express.js server",
        "Implement MongoDB database",
        "Create REST API endpoints",
        "Implement JWT authentication",
        "Add security middleware"
      ]
    },
    {
      phase: "Phase 3: Frontend Development",
      duration: "Week 5-6",
      tasks: [
        "React application setup",
        "Implement responsive UI components",
        "Add animations with Framer Motion",
        "Integrate with backend APIs",
        "Create user authentication flow"
      ]
    },
    {
      phase: "Phase 4: Testing & Deployment",
      duration: "Week 7-8",
      tasks: [
        "Unit testing for backend",
        "Integration testing",
        "Performance optimization",
        "Security testing",
        "Production deployment"
      ]
    }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-r from-indigo-50 to-purple-50 p-8 rounded-2xl"
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Project Overview</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                SkillSync Hub is a comprehensive collaborative platform designed to connect students and professionals 
                through skill sharing, collaboration requests, and portfolio management. This project represents our 
                final submission for MIS-455, showcasing modern web development practices and full-stack implementation.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className="text-xl font-semibold text-indigo-600 mb-3">🎯 Primary Goals</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Create an online group profile website</li>
                    <li>• Demonstrate collaborative talent sharing capabilities</li>
                    <li>• Showcase modern web development techniques</li>
                    <li>• Provide a platform for student collaboration</li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className="text-xl font-semibold text-purple-600 mb-3">🚀 Key Features</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Modern, responsive UI with animations</li>
                    <li>• JWT-based authentication system</li>
                    <li>• MongoDB database with proper schema</li>
                    <li>• Complete REST API implementation</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Core Features</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className={`bg-gradient-to-r ${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-4`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        );

      case 'team':
        return (
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-r from-purple-50 to-pink-50 p-8 rounded-2xl"
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Team</h2>
              <p className="text-lg text-gray-700 mb-8">
                SkillSync Hub is developed by a dedicated team of MIS students from Independent University, Bangladesh. 
                Each team member brings unique skills and expertise to create this comprehensive platform.
              </p>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className="text-xl font-semibold text-purple-600 mb-4">Development Team</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        JF
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Jannatul Ferdous Suzane</h4>
                        <p className="text-gray-600">Web Developer & UI/UX Designer</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold">
                        MA
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Md. Ashraful Haque</h4>
                        <p className="text-gray-600">SQA Engineer & Backend Developer</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-600 rounded-full flex items-center justify-center text-white font-bold">
                        FT
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Fatema Tug Juhora</h4>
                        <p className="text-gray-600">CSE Major & Database Specialist</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold">
                        MS
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Md Solaiman Shabab</h4>
                        <p className="text-gray-600">MIS Student & Integration Specialist</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className="text-xl font-semibold text-pink-600 mb-4">Project Roles</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-700">Project Management</span>
                      <span className="text-sm bg-purple-100 text-purple-800 px-3 py-1 rounded-full">Team Lead</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-700">Frontend Development</span>
                      <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">React Specialist</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-700">Backend Development</span>
                      <span className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full">Node.js Expert</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-700">Database Design</span>
                      <span className="text-sm bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">MongoDB Pro</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-700">Quality Assurance</span>
                      <span className="text-sm bg-red-100 text-red-800 px-3 py-1 rounded-full">SQA Engineer</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-700">UI/UX Design</span>
                      <span className="text-sm bg-pink-100 text-pink-800 px-3 py-1 rounded-full">Design Lead</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        );

      case 'tech':
        return (
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-r from-blue-50 to-cyan-50 p-8 rounded-2xl"
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Technology Stack</h2>
              <p className="text-lg text-gray-700 mb-8">
                SkillSync Hub is built using modern, cutting-edge technologies to ensure scalability, 
                performance, and maintainability. Our tech stack is carefully selected based on industry 
                standards and best practices.
              </p>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {technologies.map((tech, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 text-center"
                  >
                    <div className={`text-4xl mb-3 ${tech.color}`}>
                      {tech.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800">{tech.name}</h3>
                  </motion.div>
                ))}
              </div>

              <div className="mt-12 grid md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className="text-xl font-semibold text-blue-600 mb-4">Frontend Technologies</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• <strong>React.js 18</strong> - Modern JavaScript library for building user interfaces</li>
                    <li>• <strong>Tailwind CSS</strong> - Utility-first CSS framework for rapid UI development</li>
                    <li>• <strong>Framer Motion</strong> - Production-ready motion library for animations</li>
                    <li>• <strong>React Router</strong> - Declarative routing for React applications</li>
                    <li>• <strong>React Icons</strong> - High-quality SVG icons</li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className="text-xl font-semibold text-green-600 mb-4">Backend Technologies</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• <strong>Node.js</strong> - JavaScript runtime for server-side development</li>
                    <li>• <strong>Express.js</strong> - Fast, unopinionated web framework for Node.js</li>
                    <li>• <strong>MongoDB</strong> - NoSQL database for flexible data storage</li>
                    <li>• <strong>Mongoose</strong> - Object Data Modeling (ODM) for MongoDB</li>
                    <li>• <strong>JWT</strong> - JSON Web Tokens for authentication</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        );

      case 'timeline':
        return (
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-r from-green-50 to-emerald-50 p-8 rounded-2xl"
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Development Timeline</h2>
              <p className="text-lg text-gray-700 mb-8">
                The development of SkillSync Hub followed a systematic approach with clear milestones 
                and deliverables. Each phase was carefully planned to ensure quality and timely delivery.
              </p>

              <div className="space-y-8">
                {timeline.map((phase, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">{phase.phase}</h3>
                        <p className="text-green-600 font-semibold">{phase.duration}</p>
                      </div>
                      <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                        Phase {index + 1}
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {phase.tasks.map((task, taskIndex) => (
                        <li key={taskIndex} className="flex items-center text-gray-700">
                          <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                          {task}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-gray-800 mb-4">About SkillSync Hub</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the story, technology, and team behind our collaborative talent sharing platform
          </p>
        </motion.div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center mb-8 gap-2">
          {[
            { id: 'overview', label: 'Project Overview', icon: '📋' },
            { id: 'team', label: 'Our Team', icon: '👥' },
            { id: 'tech', label: 'Technology', icon: '💻' },
            { id: 'timeline', label: 'Timeline', icon: '📅' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="max-w-6xl mx-auto">
          {renderContent()}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AboutPage;