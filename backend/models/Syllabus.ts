import mongoose, { Schema, Document } from 'mongoose';

export interface ITopic {
    name: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced' | 'Beginner' | 'Intermediate' | 'Advanced';
    estimatedHours: number;
    prerequisites: string[];
    status: 'not-started' | 'in-progress' | 'completed';
    resources: {
        title: string;
        type: 'article' | 'video' | 'documentation' | 'tutorial' | 'book' | 'course' | 'tool' | 'website';
        url: string;
    }[];
    keyPoints: string[];
}

export interface ISyllabus extends Document {
    userId: mongoose.Types.ObjectId;
    role: string;
    skillLevel: 'beginner' | 'intermediate' | 'advanced' | 'Beginner' | 'Intermediate' | 'Advanced';
    topics: ITopic[];
    createdAt: Date;
    updatedAt: Date;
}

const SyllabusSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    role: { type: String, required: true },
    skillLevel: { type: String, enum: ['beginner', 'intermediate', 'advanced', 'Beginner', 'Intermediate', 'Advanced'], required: true },
    topics: [{
        name: { type: String, required: true },
        difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced', 'Beginner', 'Intermediate', 'Advanced'], required: true },
        estimatedHours: { type: Number, required: true },
        prerequisites: [String],
        status: { type: String, enum: ['not-started', 'in-progress', 'completed'], default: 'not-started' },
        resources: [{
            title: String,
            type: { type: String, enum: ['article', 'video', 'documentation', 'tutorial', 'book', 'course', 'tool', 'website'] },
            url: String
        }],
        keyPoints: [String]
    }],
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model<ISyllabus>('Syllabus', SyllabusSchema);
