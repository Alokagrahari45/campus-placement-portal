// MongoDB initialization script
// Creates the campus_portal database and default admin user

db = db.getSiblingDB('campus_portal');

db.createCollection('users');
db.createCollection('departments');

// Create default departments
db.departments.insertMany([
  { name: 'Computer Science & Engineering', code: 'CSE', isActive: true, createdAt: new Date() },
  { name: 'Electronics & Communication Engineering', code: 'ECE', isActive: true, createdAt: new Date() },
  { name: 'Mechanical Engineering', code: 'ME', isActive: true, createdAt: new Date() },
  { name: 'Electrical Engineering', code: 'EE', isActive: true, createdAt: new Date() },
  { name: 'Civil Engineering', code: 'CE', isActive: true, createdAt: new Date() },
  { name: 'Information Technology', code: 'IT', isActive: true, createdAt: new Date() },
]);

print('Database initialized successfully');
