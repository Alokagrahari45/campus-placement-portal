const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../app');
const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const Company = require('../models/Company');
const Job = require('../models/Job');
const Application = require('../models/Application');

let mongoServer;
let studentToken;
let studentUser;
let recruiterToken;
let activeJob;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);

  // Setup Recruiter
  const recRes = await request(app).post('/api/auth/register').send({
    name: 'Recruiter User',
    email: 'recruiter.app@test.com',
    password: 'Password@123',
    role: 'recruiter',
    companyName: 'Acme Systems',
  });
  recruiterToken = recRes.body.data.token;
  const recruiterId = recRes.body.data.user._id;

  const company = await Company.findOne({ name: 'Acme Systems' });

  // Setup Student
  const stuRes = await request(app).post('/api/auth/register').send({
    name: 'Ananya Roy',
    email: 'ananya.roy@college.edu',
    password: 'Password@123',
    role: 'student',
    registrationNumber: 'CSE2021101',
  });
  studentToken = stuRes.body.data.token;
  studentUser = stuRes.body.data.user;

  // Complete student profile so eligibility passes
  await StudentProfile.findOneAndUpdate(
    { user: studentUser._id },
    {
      cgpa: 8.8,
      branch: 'CSE',
      graduationYear: 2025,
      backlogs: 0,
      skills: ['React', 'Node.js', 'MongoDB'],
    }
  );

  // Create an active job directly
  activeJob = await Job.create({
    title: 'Junior Cloud Developer',
    company: company._id,
    postedBy: recruiterId,
    description: 'Looking for a motivated cloud developer with strong Node.js knowledge.',
    jobType: 'full_time',
    workMode: 'remote',
    minCgpa: 7.0,
    eligibleBranches: ['CSE', 'IT'],
    graduationYear: 2025,
    backlogs: 0,
    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    status: 'active',
  });
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe('Application Lifecycle & Rules Tests', () => {
  let createdAppId;

  it('student should successfully apply for an active, eligible job', async () => {
    const res = await request(app)
      .post('/api/applications')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({
        job: activeJob._id.toString(),
        coverLetter: 'I am highly passionate about cloud systems and this role fits my skillset.',
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('applied');
    createdAppId = res.body.data._id;
  });

  it('student should NOT be able to apply twice for the same job (duplicate prevention)', async () => {
    const res = await request(app)
      .post('/api/applications')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({
        job: activeJob._id.toString(),
        coverLetter: 'Second attempt should fail.',
      });

    expect(res.status).toBe(409);
    expect(res.body.success).toBe(false);
  });

  it('student can view their own application history', async () => {
    const res = await request(app)
      .get('/api/applications/my')
      .set('Authorization', `Bearer ${studentToken}`);

    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThan(0);
    expect(res.body.data[0]._id.toString()).toBe(createdAppId.toString());
  });

  it('recruiter can update the application status (shortlisted)', async () => {
    const res = await request(app)
      .patch(`/api/applications/${createdAppId}/status`)
      .set('Authorization', `Bearer ${recruiterToken}`)
      .send({
        status: 'shortlisted',
        note: 'Candidate meets all requirements. Moving to interview round.',
      });

    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('shortlisted');
    expect(res.body.data.statusHistory.length).toBeGreaterThan(0);
  });
});
