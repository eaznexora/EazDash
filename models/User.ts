import mongoose, { Schema } from 'mongoose';

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // Optional to explicitly tolerate OAuth login strategies without dummy hashes
  image: { type: String },
  role: { type: String, enum: ['ADMIN', 'EMPLOYEE'], default: 'EMPLOYEE' }
}, { timestamps: true });

export const User = mongoose.models.User || mongoose.model('User', UserSchema);
