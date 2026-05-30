import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';


async function seed() {
  const uri ='mongodb://127.0.0.1:27017/Rugoma_Global_Technologies_Ltd';
  await mongoose.connect(uri);

  const existing = await User.findOne({ username: 'gatekeeper' });
  if (existing) {
    console.log('Gatekeeper user already exists. Skipping seed.');
  } else {
    const hashed = await bcrypt.hash('gatekeeper123', 12);
    await User.create({
      userid: 'USR001',
      username: 'gatekeeper',
      password: hashed,
    });
    console.log('Created gatekeeper user (username: gatekeeper, password: gatekeeper123)');
  }

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
