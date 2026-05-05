import mongoose, { Schema, Document } from 'mongoose';

export interface IQuestion {
    question: string;
    options: string[];
    correctAnswer: number; // index of correct option
    explanation: string;
    difficulty: string;
    topic: string;
}

export interface ITest extends Document {
    userId: mongoose.Types.ObjectId;
    title: string;
    topicId?: string;
    questions: IQuestion[];
    userAnswers: number[];
    score: number;
    totalQuestions: number;
    correctAnswers: number;
    timeSpent: number; // in seconds
    status: 'in-progress' | 'completed';
    createdAt: Date;
    completedAt?: Date;
}

const TestSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    topicId: { type: String },
    questions: [{
        question: { type: String, required: true },
        options: [{ type: String, required: true }],
        correctAnswer: { type: Number, required: true },
        explanation: { type: String, required: true },
        difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard', 'easy', 'medium', 'hard', 'beginner', 'intermediate', 'advanced', 'Beginner', 'Intermediate', 'Advanced'], required: true },
        topic: { type: String, required: true }
    }],
    userAnswers: [{ type: Number }],
    score: { type: Number, default: 0 },
    totalQuestions: { type: Number, required: true },
    correctAnswers: { type: Number, default: 0 },
    timeSpent: { type: Number, default: 0 },
    status: { type: String, enum: ['in-progress', 'completed'], default: 'in-progress' },
    createdAt: { type: Date, default: Date.now },
    completedAt: { type: Date }
});

export default mongoose.model<ITest>('Test', TestSchema);
