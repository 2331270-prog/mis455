import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('collab');
  const [collabRequests, setCollabRequests] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);
  const [proposal, setProposal] = useState(null);
  const [isEditingProposal, setIsEditingProposal] = useState(false);
  const [editForm, setEditForm] = useState({ title: '', description: '', objectives: [] });

  // Sample data (will be replaced with API calls)
  const sampleCollabRequests = [
    {
      id: 1,
      name: 'Alice Johnson',
      email: 'alice@example.com',
      skill: 'Web Development',
      projectIdea: 'E-commerce platform',
      message: 'Looking for a frontend developer to help build an e-commerce platform with React and Node.js.',
      status: 'pending',
      createdAt: '2024-01-15T10:30:00Z'
    },
    {
      id: 2,
      name: 'Bob Smith',
      email: 'bob@example.com',
      skill: 'UI/UX Design',
      projectIdea: 'Mobile app design',
      message: 'Need a designer for a fitness tracking mobile app. Looking for someone with experience in Figma.',
      status: 'approved',
      createdAt: '2024-01-14T14:20:00Z'
    },
    {
      id: 3,
      name: 'Carol Davis',
      email: 'carol@example.com',
      skill: 'Data Analysis',
      projectIdea: 'Business intelligence dashboard',
      message: 'Seeking data analyst to create business intelligence dashboard using Python and Tableau.',
      status: 'rejected',
      createdAt: '2024-01-13T09:15:00Z'
    }
  ];

  const sampleContactMessages = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      subject: 'Project Collaboration',
      message: 'I\'m interested in collaborating on the SkillSync Hub project. Please let me know how I can get involved.',
      status: 'unread',
      createdAt: '2024-01-15T10:30:00Z'
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      subject: 'Feature Request',
      message: 'I have a suggestion for a new feature that would enhance the collaboration experience.',
      status: 'read',
      createdAt: '2024-01-14T14:20:00Z'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@example.com',
      subject: 'Technical Support',
      message: 'I\'m having trouble accessing my profile. Could you please assist me?',
      status: 'resolved',
      createdAt: '2024-01-13T09:15:00Z'
    }
  ];

  const sampleProposal = {
    title: "SkillSync Hub",
    description: "Collaborative Talent & Portfolio Sharing Platform",
    objectives: [
      { id: 1, title: "Connect students via skill sharing", description: "Create a platform where students can share their skills and collaborate on projects" },
      { id: 2, title: "Mini portfolio for each user", description: "Provide users with a personal space to showcase their skills and achievements" },
      { id: 3, title: "Collaboration request", description: "Enable users to request collaboration based on their skills and project needs" },
      { id: 4, title: "Skill-based search", description: "Allow users to find collaborators based on specific skills and expertise" },
      { id: 5, title: "Messaging/Contact", description: "Provide communication tools for seamless collaboration between users" }
    ]
  };

  useEffect(() => {
    // Check if user is logged in (check for token in localStorage)
    const token = localStorage.getItem('adminToken');
    if (token) {
      setIsLoggedIn(true);
      // Fetch data
      fetchDashboardData();
    }
  }, []);

  const fetchDashboardData = () => {
    // Simulate API calls
    setCollabRequests(sampleCollabRequests);
    setContactMessages(sampleContactMessages);
    setProposal(sampleProposal);
    setEditForm({
      title: sampleProposal.title,
      description: sampleProposal.description,
      objectives: sampleProposal.objectives
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError('');

    try {
      // Simulate API call
      // const response = await fetch('/api/auth/login', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(loginForm)
      // });
      
      // Simulate successful login
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock credentials for demo
      if (loginForm.email === 'admin@skillsynchub.com' && loginForm.password === 'admin123') {
        const token = 'mock-jwt-token';
        localStorage.setItem('adminToken', token);
        setIsLoggedIn(true);
        setLoginForm({ email: '', password: '' });
        fetchDashboardData();
      } else {
        setLoginError('Invalid email or password');
      }
    } catch (error) {
      setLoginError('Login failed. Please try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsLoggedIn(false);
    setCollabRequests([]);
    setContactMessages([]);
    setProposal(null);
  };

  const updateCollabStatus = (id, status) => {
    setCollabRequests(prev => prev.map(req => 
      req.id === id ? { ...req, status } : req
    ));
  };

  const updateMessageStatus = (id, status) => {
    setContactMessages(prev => prev.map(msg => 
      msg.id === id ? { ...msg, status } : msg
    ));
  };

  const handleSaveProposal = () => {
    setProposal({
      ...editForm,
      lastUpdated: new Date().toLocaleDateString()
    });
    setIsEditingProposal(false);
  };

  const handleCancelEdit = () => {
    setEditForm({
      title: proposal.title,
      description: proposal.description,
      objectives: proposal.objectives
    });
    setIsEditingProposal(false);
  };

  const addObjective = () => {
    if (editForm.newObjective?.title && editForm.newObjective?.description) {
      setEditForm({
        ...editForm,
        objectives: [
          ...editForm.objectives,
          {
            id: Date.now(),
            title: editForm.newObjective.title,
            description: editForm.newObjective.description
          }
        ],
        newObjective: { title: '', description: '' }
      });
    }
  };

  const removeObjective = (id) => {
    setEditForm({
      ...editForm,
      objectives: editForm.objectives.filter(obj => obj.id !== id)
    });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      case 'read':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'approved':
        return 'Approved';
      case 'rejected':
        return 'Rejected';
      case 'resolved':
        return 'Resolved';
      case 'read':
        return 'Read';
      default:
        return 'Pending';
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <motion.div
          className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Admin Login</h2>
            <p className="text-gray-600">Enter your credentials to access the admin dashboard</p>
          </div>

          {loginError && (
            <div className="mb-6 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                className="form-input w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="admin@skillsynchub.com"
                value={loginForm.email}
                onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                className="form-input w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Enter your password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3 px-6 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoggingIn ? (
                <div className="flex items-center justify-center">
                  <div className="loading-spinner w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-3"></div>
                  Logging in...
                </div>
              ) : (
                'Login to Dashboard'
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Demo Credentials:</p>
            <p>Email: admin@skillsynchub.com</p>
            <p>Password: admin123</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">SS</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            className="bg-white rounded-lg shadow p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-indigo-100 text-indigo-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Collaboration Requests</p>
                <p className="text-2xl font-semibold text-gray-900">{collabRequests.length}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-white rounded-lg shadow p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100 text-green-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Approved</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {collabRequests.filter(req => req.status === 'approved').length}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-white rounded-lg shadow p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {collabRequests.filter(req => req.status === 'pending').length}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-white rounded-lg shadow p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-100 text-purple-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Messages</p>
                <p className="text-2xl font-semibold text-gray-900">{contactMessages.length}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('collab')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'collab' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              >
                Collaboration Requests
              </button>
              <button
                onClick={() => setActiveTab('contact')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'contact' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              >
                Contact Messages
              </button>
              <button
                onClick={() => setActiveTab('proposal')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'proposal' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              >
                Project Proposal
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'collab' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Collaboration Requests</h3>
                <div className="space-y-4">
                  {collabRequests.map((request) => (
                    <div key={request.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-medium text-gray-900">{request.name}</h4>
                          <p className="text-sm text-gray-600">{request.email}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                          {getStatusText(request.status)}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                        <div>
                          <span className="text-sm font-medium text-gray-700">Skill:</span>
                          <p className="text-sm text-gray-900">{request.skill}</p>
                        </div>
                        <div>
                          <span className="text-sm font-medium text-gray-700">Project:</span>
                          <p className="text-sm text-gray-900">{request.projectIdea}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{request.message}</p>
                      <p className="text-xs text-gray-400 mb-3">{formatDate(request.createdAt)}</p>
                      {request.status === 'pending' && (
                        <div className="flex space-x-2">
                          <button
                            onClick={() => updateCollabStatus(request.id, 'approved')}
                            className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => updateCollabStatus(request.id, 'rejected')}
                            className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'contact' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Contact Messages</h3>
                <div className="space-y-4">
                  {contactMessages.map((message) => (
                    <div key={message.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-medium text-gray-900">{message.name}</h4>
                          <p className="text-sm text-gray-600">{message.email}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(message.status)}`}>
                          {getStatusText(message.status)}
                        </span>
                      </div>
                      <div className="mb-3">
                        <span className="text-sm font-medium text-gray-700">Subject:</span>
                        <p className="text-sm text-gray-900">{message.subject}</p>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{message.message}</p>
                      <p className="text-xs text-gray-400 mb-3">{formatDate(message.createdAt)}</p>
                      {message.status === 'unread' && (
                        <button
                          onClick={() => updateMessageStatus(message.id, 'read')}
                          className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                        >
                          Mark as Read
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'proposal' && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium text-gray-900">Project Proposal</h3>
                  {!isEditingProposal && (
                    <button
                      onClick={() => setIsEditingProposal(true)}
                      className="px-4 py-2 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700"
                    >
                      Edit Proposal
                    </button>
                  )}
                </div>

                {isEditingProposal ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        value={editForm.title}
                        onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                      <textarea
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        rows={3}
                        value={editForm.description}
                        onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Objectives</label>
                      {editForm.objectives.map((obj, index) => (
                        <div key={obj.id} className="flex items-center space-x-2 mb-2">
                          <input
                            type="text"
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
                            value={obj.title}
                            onChange={(e) => {
                              const newObjectives = [...editForm.objectives];
                              newObjectives[index].title = e.target.value;
                              setEditForm({...editForm, objectives: newObjectives});
                            }}
                          />
                          <button
                            onClick={() => removeObjective(obj.id)}
                            className="px-2 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                      <div className="flex space-x-2 mt-4">
                        <input
                          type="text"
                          placeholder="New objective title"
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
                          value={editForm.newObjective?.title || ''}
                          onChange={(e) => setEditForm({
                            ...editForm,
                            newObjective: { ...editForm.newObjective, title: e.target.value }
                          })}
                        />
                        <button
                          onClick={addObjective}
                          className="px-4 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={handleSaveProposal}
                        className="px-4 py-2 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700"
                      >
                        Save Changes
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="px-4 py-2 bg-gray-600 text-white text-sm rounded hover:bg-gray-700"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xl font-semibold text-gray-900 mb-2">{proposal.title}</h4>
                      <p className="text-gray-600">{proposal.description}</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">Objectives</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {proposal.objectives.map((obj, index) => (
                          <div key={obj.id} className="bg-gray-50 p-4 rounded-lg">
                            <h5 className="font-medium text-gray-900 mb-2">{index + 1}. {obj.title}</h5>
                            <p className="text-sm text-gray-600">{obj.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;