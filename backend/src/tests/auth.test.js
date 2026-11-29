const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../app');
const User = require('../models/User');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany();
  }
});

describe('Auth API Unit & Integration Tests', () => {
  const testStudent = {
    name: 'Rahul Sharma',
    email: 'rahul.student@test.com',
    password: 'Password@123',
    role: 'student',
    registrationNumber: 'CSE2021001',
  };

  it('should successfully register a new student', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(testStudent);

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveProperty('token');
    expect(res.body.data.user.email).toBe(testStudent.email);
    expect(res.body.data.user.role).toBe('student');
  });

  it('should reject registration with duplicate email', async () => {
    await request(app).post('/api/auth/register').send(testStudent);

    const res = await request(app)
      .post('/api/auth/register')
      .send(testStudent);

    expect(res.status).toBe(409);
    expect(res.body.success).toBe(false);
  });

  it('should reject weak password during registration', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ ...testStudent, email: 'unique@test.com', password: '123' });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('should successfully login an existing student', async () => {
    await request(app).post('/api/auth/register').send(testStudent);

    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: testStudent.email, password: testStudent.password });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveProperty('token');
  });

  it('should reject login with wrong password', async () => {
    await request(app).post('/api/auth/register').send(testStudent);

    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: testStudent.email, password: 'WrongPassword@123' });

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it('should get current user with valid Bearer token', async () => {
    const regRes = await request(app).post('/api/auth/register').send(testStudent);
    const token = regRes.body.data.token;

    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.user.email).toBe(testStudent.email);
  });

  it('should reject protected route without token', async () => {
    const res = await request(app).get('/api/auth/me');
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });
});
