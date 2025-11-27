import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const MembersPage = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSkill, setFilterSkill] = useState('all');

  // Sample member data (will be replaced with API call)
  const sampleMembers = [
    {
      id: 1,
      name: 'Jannatul Ferdous Suzane',
      role: 'Web Developer',
      bio: 'Passionate web developer with strong interest in building responsive and user-friendly websites.',
      skills: ['HTML/CSS', 'JavaScript', 'Manual Testing', 'Test Case Design', 'JIRA', 'Postman'],
      image: 'assets/image-4.jpeg',
      email: 'suzane@example.com',
      languages: ['Bengali (Native)', 'Hindi', 'English (Professional)'],
      experience: [
        {
          title: 'University Project',
          company: 'Academic Project',
          duration: '2022-2025',
          description: 'Developed and tested a software project as part of university assignment.',
        },
      ],
      profileUrl: 'assets/html/suzane.html',
    },
    {
      id: 2,
      name: 'Md. Ashraful Haque',
      role: 'SQA Engineer',
      bio: 'Software Quality Assurance Engineer with expertise in manual testing and quality assurance processes.',
      skills: ['Manual Testing', 'Test Case Design', 'JIRA', 'Postman', 'Selenium (Basic)', 'SQL', 'Git'],
      image: 'assets/image_9.png',
      email: 'ashhaquerafim@gmail.com',
      languages: ['Bengali (Native)', 'Hindi', 'English (Professional)'],
      experience: [
        {
          title: 'University Project',
          company: 'Academic Project',
          duration: '2022-2025',
          description: 'Developed and tested a software project as part of a university assignment.',
        },
        {
          title: 'Online Course on SQA',
          company: 'Ostad Platform',
          duration: '2025',
          description: 'Completed hands-on online course covering SDLC, STLC, defect tracking, and API testing.',
        },
      ],
      profileUrl: 'assets/html/rafim.html',
    },
    {
      id: 3,
      name: 'Fatema Tug Juhora',
      role: 'CSE Major | MIS Minor',
      bio: 'Highly motivated Computer Science and Engineering student with a minor in Management Information Systems.',
      skills: ['Programming (C++/Java)', 'Database Management (SQL)', 'Web Development (HTML/CSS)', 'Data Analysis'],
      image: 'assets/image-2.jpeg',
      email: '2331270@iub.edu.bd',
      languages: ['Bengali', 'English'],
      experience: [
        {
          title: 'B.Sc. in Computer Science and Engineering',
          company: 'Independent University, Bangladesh',
          duration: 'Present',
          description: 'CSE Major with Minor in Management Information Systems',
        },
      ],
      profileUrl: 'assets/html/juhora.html',
    },
    {
      id: 4,
      name: 'Md Solaiman Shabab',
      role: 'MIS Student',
      bio: 'MIS department student focused on integrating new technological competencies for enhanced personal satisfaction.',
      skills: ['HTML', 'CSS', 'JavaScript (Beginner)', 'Adobe Photoshop', 'Microsoft Office', 'Git'],
      image: 'assets/image-3.jpeg',
      email: 'shababcsx@gmail.com',
      languages: ['Bengali', 'English'],
      experience: [
        {
          title: 'Undergraduate Studies',
          company: 'Current University',
          duration: 'Present',
          description: 'Focused on MIS studies with interest in technology integration.',
        },
      ],
      profileUrl: 'assets/html/shabab.html',
    },
  ];

  useEffect(() => {
    // Simulate API call
    const fetchMembers = async () => {
      setLoading(true);
      // Replace with actual API call: const response = await fetch('/api/members');
      // const data = await response.json();
      setMembers(sampleMembers);
      setLoading(false);
    };

    fetchMembers();
  }, []);

  const filteredMembers = members.filter((member) => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesSkill = filterSkill === 'all' || member.skills.includes(filterSkill);
    
    return matchesSearch && matchesSkill;
  });

  const allSkills = [...new Set(members.flatMap(member => member.skills))];

  const MemberCard = ({ member, index }) => (
    <motion.div
      key={member.id}
      className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="p-6">
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
          <div className="flex-shrink-0">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-indigo-200 shadow-lg">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <div className="flex-grow text-center md:text-left">
            <h3 className="text-2xl font-bold text-gray-800 mb-1">{member.name}</h3>
            <p className="text-lg text-indigo-600 font-medium mb-3">{member.role}</p>
            <p className="text-gray-600 mb-4">{member.bio}</p>
            
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Skills:</h4>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {member.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Languages:</h4>
              <p className="text-gray-600 text-sm">{member.languages.join(', ')}</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <button
                onClick={() => window.open(member.profileUrl, '_blank')}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
              >
                View Profile
              </button>
              <a
                href={`mailto:${member.email}`}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm font-medium"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Meet Our <span className="text-yellow-300">Team</span>
          </motion.h1>
          <motion.p
            className="text-xl text-indigo-100 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Talented individuals working together to create amazing projects and share knowledge
          </motion.p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search members by name, role, or skills..."
                  className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <svg
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <label htmlFor="skill-filter" className="text-sm font-medium text-gray-700">
                Filter by Skill:
              </label>
              <select
                id="skill-filter"
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                value={filterSkill}
                onChange={(e) => setFilterSkill(e.target.value)}
              >
                <option value="all">All Skills</option>
                {allSkills.map((skill) => (
                  <option key={skill} value={skill}>
                    {skill}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Members Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredMembers.length === 0 ? (
            <motion.div
              className="text-center py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h3 className="text-2xl font-semibold text-gray-700 mb-4">
                No members found
              </h3>
              <p className="text-gray-600">
                Try adjusting your search or filter criteria
              </p>
            </motion.div>
          ) : (
            <>
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  {filteredMembers.length} Team Members
                </h2>
                <p className="text-gray-600">
                  {searchTerm || filterSkill !== 'all' ? 'Filtered results' : 'All team members'}
                </p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {filteredMembers.map((member, index) => (
                  <MemberCard key={member.id} member={member} index={index} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <motion.div
              className="p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-bold text-indigo-600 mb-2">
                {members.length}
              </div>
              <div className="text-gray-600">Team Members</div>
            </motion.div>
            
            <motion.div
              className="p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-bold text-indigo-600 mb-2">
                {allSkills.length}
              </div>
              <div className="text-gray-600">Skills Covered</div>
            </motion.div>
            
            <motion.div
              className="p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-bold text-indigo-600 mb-2">
                4
              </div>
              <div className="text-gray-600">Departments</div>
            </motion.div>
            
            <motion.div
              className="p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-bold text-indigo-600 mb-2">
                100%
              </div>
              <div className="text-gray-600">Collaboration Rate</div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MembersPage;