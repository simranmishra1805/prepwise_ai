import mongoose, { Schema, Document } from 'mongoose';

export interface IInterviewSession extends Document {
  userId: mongoose.Types.ObjectId;
  role: string;
  domain: string;
  difficulty: string;
  questions: Array<{
    question: string;
    answer: string;
    evaluation: {
      keywordRelevance: number;
      clarity: number;
      confidence: number;
      structure: number;
      overallScore: number;
      feedback: string;
      strengths: string[];
      weaknesses: string[];
      suggestedAnswer: string;
    };
    timestamp: Date;
  }>;
  overallScore: number;
  status: 'in-progress' | 'completed';
  createdAt: Date;
  completedAt?: Date;
}

const InterviewSessionSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  role: { type: String, required: true },
  domain: { type: String, required: true },
  difficulty: { type: String, required: true },
  questions: [{
    question: String,
    answer: String,
    evaluation: {
      keywordRelevance: Number,
      clarity: Number,
      confidence: Number,
      structure: Number,
      overallScore: Number,
      feedback: String,
      strengths: [String],
      weaknesses: [String],
      suggestedAnswer: String
    },
    timestamp: { type: Date, default: Date.now }
  }],
  overallScore: { type: Number, default: 0 },
  status: { type: String, enum: ['in-progress', 'completed'], default: 'in-progress' },
  createdAt: { type: Date, default: Date.now },
  completedAt: Date
});

export default mongoose.model<IInterviewSession>('InterviewSession', InterviewSessionSchema);
