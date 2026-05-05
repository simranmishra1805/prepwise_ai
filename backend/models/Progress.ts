import mongoose, { Schema, Document } from 'mongoose';

export interface IProgress extends Document {
    userId: mongoose.Types.ObjectId;
    topicsCompleted: string[];
    topicsInProgress: string[];
    testsCompleted: mongoose.Types.ObjectId[];
    averageScore: number;
    weakTopics: string[];
    strongTopics: string[];
    readinessScore: number; // 0-100
    totalStudyHours: number;
    lastStudyDate: Date;
    studyStreak: number; // consecutive days
    createdAt: Date;
    updatedAt: Date;
}

const ProgressSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    topicsCompleted: [{ type: String }],
    topicsInProgress: [{ type: String }],
    testsCompleted: [{ type: Schema.Types.ObjectId, ref: 'Test' }],
    averageScore: { type: Number, default: 0 },
    weakTopics: [{ type: String }],
    strongTopics: [{ type: String }],
    readinessScore: { type: Number, default: 0 },
    totalStudyHours: { type: Number, default: 0 },
    lastStudyDate: { type: Date },
    studyStreak: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model<IProgress>('Progress', ProgressSchema);
