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
    resumeText: { type: String }, // Parsed text from resume
}, { timestamps: true });

export default mongoose.model('User', userSchema);
