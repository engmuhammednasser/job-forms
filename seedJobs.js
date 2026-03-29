const mongoose = require('mongoose');
require('dotenv').config();

const Job = require('./models/Job');

const jobs = [
  {
    title: 'Senior Civil Engineer',
    code: 'CE-001',
    description: 'Lead high-profile infrastructure projects, oversee site engineering teams, and ensure technical excellence in construction operations.',
    qualifications: 'B.Sc. in Civil Engineering, 7+ years of experience in structural or highway projects, and valid engineering licensure.',
    isActive: true
  },
  {
    title: 'Site Supervisor',
    code: 'SS-002',
    description: 'Coordinate daily on-site construction activities, manage subcontractors, and enforce strict safety and quality standards.',
    qualifications: '5+ years of on-site supervisory experience, strong leadership skills, and OSHA certification.',
    isActive: true
  },
  {
    title: 'Quantity Surveyor',
    code: 'QS-003',
    description: 'Manage all project costs, from initial estimates to final accounts. Handle procurement, variations, and budget tracking.',
    qualifications: 'Degree in Quantity Surveying or related field, proficiency in cost-estimating software, and strong analytical skills.',
    isActive: true
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected for seeding...');
    
    // Check if jobs already exist to avoid duplicates
    for (const jobData of jobs) {
      const exists = await Job.findOne({ code: jobData.code });
      if (!exists) {
        await new Job(jobData).save();
        console.log(`Added: ${jobData.title}`);
      } else {
        console.log(`Skipped (Exists): ${jobData.title}`);
      }
    }
    
    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
}

seed();
