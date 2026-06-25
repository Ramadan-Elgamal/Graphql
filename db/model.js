import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  companies: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Company' }]
});

const companySchema = new mongoose.Schema({
  name: String,
  industry: String,
  location: String,
  users: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
});

export const User = mongoose.model('User', userSchema);
export const Company = mongoose.model('Company', companySchema);