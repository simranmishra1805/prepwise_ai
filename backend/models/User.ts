import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    age: { type: Number },
    profession: { type: String },
    course: { type: String },
    interests: { type: [String] },
    hobbies: { type: [String] },
    resumeText: { type: String },
    
    // New fields for preparation platform
    targetRole: { type: String },
    skillLevel: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
    targetCompany: { type: String },
    availableHoursPerWeek: { type: Number, default: 10 },
    interviewDate: { type: Date },
    strengths: { type: [String], default: [] },
    weaknesses: { type: [String], default: [] },
}, { timestamps: true });

export default mongoose.model('User', userSchema);
