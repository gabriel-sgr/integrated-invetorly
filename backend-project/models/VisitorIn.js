import mongoose from 'mongoose';

const visitorInSchema = new mongoose.Schema({
  vinid: { type: String, required: true, unique: true },
  vinname: { type: String, required: true, trim: true },
  timein: { type: Date, required: true, default: Date.now },
  purpose: { type: String, required: true, trim: true },
});

export default mongoose.model('VisitorIn', visitorInSchema, 'visitorin');
