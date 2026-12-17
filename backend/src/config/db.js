
import mongoose from 'mongoose';

let connectionPromise = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(
      process.env.MONGO_URI,
      {
        maxPoolSize: 5,
        serverSelectionTimeoutMS: 5000
      }
    ).catch((error) => {
      connectionPromise = null;
      console.error('MongoDB connection failed:', error.message);
      throw error;
    });
  }

  return connectionPromise;
};

export default connectDB;
