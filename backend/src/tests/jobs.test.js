const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../app');
const User = require('../models/User');
const Company = require('../models/Company');
const Job = require('../models/Job');
const { checkEligibility } = require('../services/eligibility.service');

let mongoServer;
let recruiterToken;
let studentToken;
let companyId;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);

  // Setup Recruiter
  const recRes = await request(app).post('/api/auth/register').send({
    name: 'Tech Recruiter',
    email: 'recruiter@techcorp.com',
    password: 'Password@123',
    role: 'recruiter',
    companyName: 'TechCorp Solutions',
    designation: 'Talent Acquisition Lead',
  });
  recruiterToken = recRes.body.data.token;

  // Setup Student
  const stuRes = await request(app).post('/api/auth/register').send({
    name: 'Student Candidate',
    email: 'candidate@college.edu',
    password: 'Password@123',
    role: 'student',
    registrationNumber: 'CSE2021099',
  });
  studentToken = stuRes.body.data.token;

  const company = await Company.findOne({ name: 'TechCorp Solutions' });
  companyId = company._id;
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe('Job Management & Eligibility API Tests', () => {
  let createdJobId;

  it('recruiter should successfully create a job posting', async () => {
    const deadline = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    const res = await request(app)
      .post('/api/jobs')
      .set('Authorization', `Bearer ${recruiterToken}`)
      .send({
        title: 'Full Stack Software Engineer',
        company: companyId.toString(),
        description: 'Design, develop, and maintain web applications using React and Node.js.',
        jobType: 'full_time',
        workMode: 'hybrid',
        location: 'Bangalore, India',
        salaryMin: 1000000,
        salaryMax: 1800000,
        requiredSkills: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
        minCgpa: 7.5,
        eligibleBranches: ['CSE', 'IT'],
        graduationYear: 2025,
        backlogs: 0,
        deadline,
        openings: 5,
        selectionProcess: ['Online Assessment', 'Technical Round 1', 'HR Round'],
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.title).toBe('Full Stack Software Engineer');
    createdJobId = res.body.data._id;
  });

  it('student should NOT be permitted to create a job (403 Forbidden)', async () => {
    const res = await request(app)
      .post('/api/jobs')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({
        title: 'Unauthorized Job',
        company: companyId.toString(),
        description: 'This attempt should fail due to RBAC rules.',
        jobType: 'full_time',
        workMode: 'remote',
        deadline: new Date().toISOString(),
      });

    expect(res.status).toBe(403);
    expect(res.body.success).toBe(false);
  });

  it('eligibility engine accurately determines student qualification', () => {
    const job = {
      minCgpa: 7.5,
      eligibleBranches: ['CSE', 'IT'],
      graduationYear: 2025,
      backlogs: 0,
      deadline: new Date(Date.now() + 86400000),
      status: 'active',
    };

    const eligibleStudent = {
      cgpa: 8.4,
      branch: 'CSE',
      graduationYear: 2025,
      backlogs: 0,
    };

    const ineligibleStudent = {
      cgpa: 6.8,
      branch: 'Mechanical',
      graduationYear: 2026,
      backlogs: 2,
    };

    const resEligible = checkEligibility(eligibleStudent, job);
    expect(resEligible.eligible).toBe(true);
    expect(resEligible.reasons.length).toBe(0);

    const resIneligible = checkEligibility(ineligibleStudent, job);
    expect(resIneligible.eligible).toBe(false);
    expect(resIneligible.reasons.length).toBeGreaterThan(0);
  });
});
