import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ProjectPage = () => {
  const [proposal, setProposal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    objectives: []
  });
  const [newObjective, setNewObjective] = useState({ title: '', description: '' });

  // Sample proposal data
  const sampleProposal = {
    title: "SkillSync Hub",
    description: "Collaborative Talent & Portfolio Sharing Platform",
    objectives: [
      {
        id: 1,
        title: "Connect students via skill sharing",
        description: "Create a platform where students can share their skills and collaborate on projects"
      },
      {
        id: 2,
        title: "Mini portfolio for each user",
        description: "Provide users with a personal space to showcase their skills and achievements"
      },
      {
        id: 3,
        title: "Collaboration request",
        description: "Enable users to request collaboration based on their skills and project needs"
      },
      {
        id: 4,
        title: "Skill-based search",
        description: "Allow users to find collaborators based on specific skills and expertise"
      },
      {
        id: 5,
        title: "Messaging/Contact",
        description: "Provide communication tools for seamless collaboration between users"
      }
    ],
    lastUpdated: new Date().toLocaleDateString()
  };

  useEffect(() => {
    // Simulate API call
    const fetchProposal = async () => {
      setLoading(true);
      // Replace with actual API call: const response = await fetch('/api/proposal');
      // const data = await response.json();
      setProposal(sampleProposal);
      setEditForm({
        title: sampleProposal.title,
        description: sampleProposal.description,
        objectives: sampleProposal.objectives
      });
      setLoading(false);
    };

    fetchProposal();
  }, []);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      // Simulate API call
      // const response = await fetch('/api/proposal', {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(editForm)
      // });
      
      setProposal({
        ...editForm,
        lastUpdated: new Date().toLocaleDateString()
      });
      setIsEditing(false);
    } catch (error) {
      console.error('Error saving proposal:', error);
    }
  };

  const handleCancel = () => {
    setEditForm({
      title: proposal.title,
      description: proposal.description,
      objectives: proposal.objectives
    });
    setIsEditing(false);
  };

  const addObjective = () => {
    if (newObjective.title && newObjective.description) {
      setEditForm({
        ...editForm,
        objectives: [
          ...editForm.objectives,
          {
            id: Date.now(),
            title: newObjective.title,
            description: newObjective.description
          }
        ]
      });
      setNewObjective({ title: '', description: '' });
    }
  };

  const removeObjective = (id) => {
    setEditForm({
      ...editForm,
      objectives: editForm.objectives.filter(obj => obj.id !== id)
    });
  };

  const updateObjective = (id, field, value) => {
    setEditForm({
      ...editForm,
      objectives: editForm.objectives.map(obj =>
        obj.id === id ? { ...obj, [field]: value } : obj
      )
    });
  };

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
            Project <span className="text-yellow-300">Proposal</span>
          </motion.h1>
          <motion.p
            className="text-xl text-indigo-100 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Our vision for a collaborative talent and portfolio sharing platform
          </motion.p>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="bg-white rounded-2xl shadow-lg p-8 mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  {isEditing ? (
                    <input
                      type="text"
                      className="text-3xl font-bold text-gray-800 border-b-2 border-indigo-500 focus:outline-none bg-transparent"
                      value={editForm.title}
                      onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                    />
                  ) : (
                    proposal.title
                  )}
                </h2>
                <p className="text-sm text-gray-500">
                  Last updated: {proposal.lastUpdated}
                </p>
              </div>
              {isEditing ? (
                <div className="flex gap-2">
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleEdit}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Edit Proposal
                </button>
              )}
            </div>

            <div className="prose max-w-none">
              {isEditing ? (
                <textarea
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                  rows={4}
                  value={editForm.description}
                  onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                />
              ) : (
                <p className="text-lg text-gray-600 leading-relaxed">
                  {proposal.description}
                </p>
              )}
            </div>
          </motion.div>

          {/* Project Objectives */}
          <motion.div
            className="bg-white rounded-2xl shadow-lg p-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              {isEditing ? 'Project Objectives' : 'Key Objectives'}
            </h3>

            {isEditing ? (
              <div className="space-y-6">
                {editForm.objectives.map((objective) => (
                  <div key={objective.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <input
                        type="text"
                        className="text-lg font-semibold text-gray-800 border-b border-gray-300 focus:outline-none bg-transparent flex-1 mr-4"
                        value={objective.title}
                        onChange={(e) => updateObjective(objective.id, 'title', e.target.value)}
                      />
                      <button
                        onClick={() => removeObjective(objective.id)}
                        className="text-red-600 hover:text-red-800 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                    <textarea
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                      rows={2}
                      value={objective.description}
                      onChange={(e) => updateObjective(objective.id, 'description', e.target.value)}
                    />
                  </div>
                ))}

                {/* Add New Objective */}
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">Add New Objective</h4>
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Objective title"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      value={newObjective.title}
                      onChange={(e) => setNewObjective({...newObjective, title: e.target.value})}
                    />
                    <textarea
                      placeholder="Objective description"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                      rows={2}
                      value={newObjective.description}
                      onChange={(e) => setNewObjective({...newObjective, description: e.target.value})}
                    />
                    <button
                      onClick={addObjective}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                      Add Objective
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {proposal.objectives.map((objective, index) => (
                  <motion.div
                    key={objective.id}
                    className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl border border-indigo-100"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">
                          {index + 1}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-gray-800 mb-2">
                          {objective.title}
                        </h4>
                        <p className="text-gray-600">
                          {objective.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Additional Information */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              Project Information
            </h3>
            <p className="text-lg text-gray-600">
              Learn more about our project goals and timeline
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="text-center p-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-gray-800 mb-2">Timeline</h4>
              <p className="text-gray-600">12-month development cycle with iterative improvements</p>
            </motion.div>

            <motion.div
              className="text-center p-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-gray-800 mb-2">Team Size</h4>
              <p className="text-gray-600">4 core members with diverse skill sets and expertise</p>
            </motion.div>

            <motion.div
              className="text-center p-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-gray-800 mb-2">Status</h4>
              <p className="text-gray-600">Active development phase with regular updates</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-bold text-white mb-4">
              Interested in This Project?
            </h3>
            <p className="text-xl text-indigo-100 mb-8">
              Join our collaboration platform and be part of something amazing
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/collaboration"
                className="px-8 py-4 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300"
              >
                Request Collaboration
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-transparent text-white font-semibold rounded-lg border-2 border-white hover:bg-white/10 transform hover:scale-105 transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ProjectPage;