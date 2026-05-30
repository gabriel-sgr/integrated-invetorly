import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  userid: { type: String, required: true, unique: true },
  username: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
});

export default mongoose.model('User', userSchema, 'user');
