// seed.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();
mongoose.connect(process.env.MONGO_URI);

const seedUsers = async () => {
  await User.deleteMany();

  const users = await User.insertMany([
    {
      name: 'Alice Johnson',
      email: 'alice@example.com',
      password: '123456', // will be hashed
      bio: 'Hi, I am Alice!'
    },
    {
      name: 'Bob Smith',
      email: 'bob@example.com',
      password: '123456',
      bio: 'Love sharing moments!'
    }
  ]);

  console.log('✅ Seeded users:', users.map(u => u.name));
  process.exit();
};

seedUsers();