const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Member = require('../models/Member');
const Proposal = require('../models/Proposal');
const CollabRequest = require('../models/CollabRequest');
const Contact = require('../models/Contact');

// Connect to MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/skillsynchub', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

// Generate sample data
const generateSampleData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Member.deleteMany();
    await Proposal.deleteMany();
    await CollabRequest.deleteMany();
    await Contact.deleteMany();

    // Create admin user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    
    const adminUser = await User.create({
      email: 'admin@skillsynchub.com',
      password: hashedPassword,
      name: 'System Administrator',
      role: 'admin'
    });

    // Create sample members
    const members = await Member.create([
      {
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
          }
        ]
      },
      {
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
          }
        ]
      },
      {
        name: 'Fatema Tug Juhora',
        role: 'CSE Major | MIS Minor',
        bio: 'Highly motivated and dedicated Computer Science and Engineering (CSE) student with a minor in Management Information Systems (MIS) at IUB.',
        skills: ['Programming (C++/Java)', 'Database Management (SQL)', 'Web Development (HTML/CSS)', 'Data Analysis', 'Microsoft Office Suite'],
        image: 'assets/image-2.jpeg',
        email: '2331270@iub.edu.bd',
        languages: ['Bengali (Native)', 'English (Professional)'],
        education: [
          {
            degree: 'B.Sc. in Computer Science and Engineering (CSE)',
            institution: 'Independent University, Bangladesh (IUB)',
            duration: 'Present',
            minor: 'Management Information Systems (MIS)'
          },
          {
            degree: 'Higher Secondary Certificate (HSC)',
            institution: 'Viqarunnisa Noon College',
            duration: '2021'
          },
          {
            degree: 'Secondary School Certificate (SSC)',
            institution: 'Viqarunnisa Noon School',
            duration: '2019'
          }
        ]
      },
      {
        name: 'Md Solaiman Shabab',
        role: 'MIS Student',
        bio: 'Student from MIS department focused on integrating new technological competencies for enhanced personal satisfaction.',
        skills: ['HTML', 'CSS', 'JavaScript (Beginner)', 'Adobe Photoshop', 'Microsoft Office', 'Git'],
        image: 'assets/image-3.jpeg',
        email: 'shababcsx@gmail.com',
        languages: ['Bengali (Native)', 'English (Professional)'],
        hobbies: ['Football', 'Hiking', 'Reading']
      }
    ]);

    // Create project proposal
    const proposal = await Proposal.create({
      title: "SkillSync Hub",
      description: "Collaborative Talent & Portfolio Sharing Platform",
      objectives: [
        {
          title: "Connect students via skill sharing",
          description: "Create a platform where students can share their skills and collaborate on projects"
        },
        {
          title: "Mini portfolio for each user",
          description: "Provide users with a personal space to showcase their skills and achievements"
        },
        {
          title: "Collaboration request",
          description: "Enable users to request collaboration based on their skills and project needs"
        },
        {
          title: "Skill-based search",
          description: "Allow users to find collaborators based on specific skills and expertise"
        },
        {
          title: "Messaging/Contact",
          description: "Provide communication tools for seamless collaboration between users"
        }
      ],
      lastUpdated: new Date().toLocaleDateString()
    });

    // Create sample collaboration requests
    const collabRequests = await CollabRequest.create([
      {
        name: 'Alice Johnson',
        email: 'alice@example.com',
        skill: 'Web Development',
        projectIdea: 'E-commerce platform',
        message: 'Looking for a frontend developer to help build an e-commerce platform with React and Node.js.',
        status: 'pending'
      },
      {
        name: 'Bob Smith',
        email: 'bob@example.com',
        skill: 'UI/UX Design',
        projectIdea: 'Mobile app design',
        message: 'Need a designer for a fitness tracking mobile app. Looking for someone with experience in Figma.',
        status: 'approved'
      },
      {
        name: 'Carol Davis',
        email: 'carol@example.com',
        skill: 'Data Analysis',
        projectIdea: 'Business intelligence dashboard',
        message: 'Seeking data analyst to create business intelligence dashboard using Python and Tableau.',
        status: 'rejected'
      },
      {
        name: 'David Wilson',
        email: 'david@example.com',
        skill: 'Mobile Development',
        projectIdea: 'Cross-platform mobile app',
        message: 'Looking for a React Native developer to build a cross-platform mobile application.',
        status: 'pending'
      }
    ]);

    // Create sample contact messages
    const contactMessages = await Contact.create([
      {
        name: 'John Doe',
        email: 'john@example.com',
        subject: 'Project Collaboration',
        message: 'I\'m interested in collaborating on the SkillSync Hub project. Please let me know how I can get involved.',
        status: 'unread'
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        subject: 'Feature Request',
        message: 'I have a suggestion for a new feature that would enhance the collaboration experience.',
        status: 'read'
      },
      {
        name: 'Mike Johnson',
        email: 'mike@example.com',
        subject: 'Technical Support',
        message: 'I\'m having trouble accessing my profile. Could you please assist me?',
        status: 'resolved'
      },
      {
        name: 'Sarah Brown',
        email: 'sarah@example.com',
        subject: 'General Inquiry',
        message: 'I\'d like to learn more about the SkillSync Hub platform and how it works.',
        status: 'unread'
      }
    ]);

    console.log('Sample data created successfully!');
    console.log('Admin user created:');
    console.log('Email: admin@skillsynchub.com');
    console.log('Password: admin123');
    console.log(`Created ${members.length} members`);
    console.log(`Created ${collabRequests.length} collaboration requests`);
    console.log(`Created ${contactMessages.length} contact messages`);
    console.log('Created 1 project proposal');

    process.exit(0);
  } catch (error) {
    console.error('Error creating sample data:', error);
    process.exit(1);
  }
};

// Run the seed function
connectDB().then(() => {
  generateSampleData();
});