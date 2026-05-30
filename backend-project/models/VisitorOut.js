import mongoose from 'mongoose';

const visitorOutSchema = new mongoose.Schema({
  voutid: { type: String, required: true, unique: true },
  vinid: { type: String, required: true },
  timeout: { type: Date, required: true, default: Date.now },
});

export default mongoose.model('VisitorOut', visitorOutSchema, 'visitorout');
