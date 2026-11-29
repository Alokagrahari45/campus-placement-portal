const mongoose = require('mongoose');
const seedDefaultData = require('./seed');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/campus_portal';

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2000,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
    await seedDefaultData();
  } catch (error) {
    console.warn(`Local MongoDB (${uri}) not active: ${error.message}`);
    console.log('Starting automated zero-config in-memory MongoDB server for instant launch...');

    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongod = await MongoMemoryServer.create({
        instance: { dbName: 'campus_portal' },
      });
      const memoryUri = mongod.getUri();
      const conn = await mongoose.connect(memoryUri);
      console.log(`In-memory MongoDB connected: ${memoryUri}`);
      await seedDefaultData();
    } catch (memErr) {
      console.error(`Database initialization error: ${memErr.message}`);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
