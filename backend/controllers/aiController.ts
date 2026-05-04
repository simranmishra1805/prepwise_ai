import { Request, Response } from 'express';
import OpenAI from 'openai';
import InterviewSession from '../models/InterviewSession';
import { evaluateAnswer } from '../utils/evaluationEngine';

const openai = new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_API_KEY,
});

const MODEL = process.env.OPENROUTER_MODEL || 'nousresearch/nous-hermes-2-mixtral';

export const startInterview = async (req: Request, res: Response) => {
    try {
        const { role, domain, difficulty, userId } = req.body;

        // Create new interview session
        const session = new InterviewSession({
            userId: userId || '000000000000000000000000', // Mock user ID for now
            role,
            domain,
            difficulty,
            questions: [],
            status: 'in-progress'
        });

        await session.save();

        const prompt = `You are an expert ${role} interviewer.
The candidate is preparing for a ${difficulty} level ${domain} interview.

Start the interview by:
1. Briefly introducing yourself as an AI interviewer
2. Asking the FIRST ${difficulty} level question relevant to ${role} and ${domain}

Keep it professional, encouraging, and conversational.
Output ONLY the spoken response (no markdown, no labels).`;

        const completion = await openai.chat.completions.create({
            model: MODEL,
            messages: [{ role: 'user', content: prompt }],
        });

        const aiResponse = completion.choices[0]?.message?.content || "Hello! Let's begin your interview.";

        // Store the first question
        session.questions.push({
            question: aiResponse,
            answer: '',
            evaluation: {} as any,
            timestamp: new Date()
        });
        await session.save();

        res.json({ 
            message: aiResponse,
            sessionId: session._id
        });
    } catch (error) {
        console.error('AI Start Error:', error);
        res.status(500).json({ message: 'Failed to start interview' });
    }
};

export const chatInterview = async (req: Request, res: Response) => {
    try {
        const { sessionId, userAnswer, currentQuestion } = req.body;

        // Find session
        const session = await InterviewSession.findById(sessionId);
        if (!session) {
            return res.status(404).json({ message: 'Session not found' });
        }

        // Evaluate the answer
        const evaluation = evaluateAnswer(userAnswer, session.role, currentQuestion);

        // Generate AI feedback and next question
        const prompt = `You are an expert ${session.role} interviewer conducting a ${session.difficulty} level interview.

Previous Question: ${currentQuestion}
Candidate's Answer: ${userAnswer}

Evaluation Scores:
- Keyword Relevance: ${evaluation.keywordRelevance}/100
- Clarity: ${evaluation.clarity}/100
- Confidence: ${evaluation.confidence}/100
- Structure: ${evaluation.structure}/100
- Overall: ${evaluation.overallScore}/100

Provide:
1. Brief constructive feedback (2-3 sentences)
2. Ask the NEXT relevant question for ${session.domain}

Keep it conversational and encouraging. Output ONLY the spoken response.`;

        const completion = await openai.chat.completions.create({
            model: MODEL,
            messages: [{ role: 'user', content: prompt }],
        });

        const aiResponse = completion.choices[0]?.message?.content || "Thank you. Let's continue.";

        // Update session with answer and evaluation
        const lastQuestion = session.questions[session.questions.length - 1];
        lastQuestion.answer = userAnswer;
        lastQuestion.evaluation = evaluation as any;

        // Add new question
        session.questions.push({
            question: aiResponse,
            answer: '',
            evaluation: {} as any,
            timestamp: new Date()
        });

        // Update overall score
        const totalScore = session.questions
            .filter(q => q.evaluation?.overallScore)
            .reduce((sum, q) => sum + q.evaluation.overallScore, 0);
        session.overallScore = Math.round(totalScore / Math.max(session.questions.filter(q => q.evaluation?.overallScore).length, 1));

        await session.save();

        res.json({ 
            message: aiResponse,
            evaluation: {
                ...evaluation,
                suggestedAnswer: generateSuggestedAnswer(currentQuestion, session.role)
            }
        });
    } catch (error) {
        console.error('AI Chat Error:', error);
        res.status(500).json({ message: 'Failed to process answer' });
    }
};

export const endInterview = async (req: Request, res: Response) => {
    try {
        const { sessionId } = req.body;

        const session = await InterviewSession.findById(sessionId);
        if (!session) {
            return res.status(404).json({ message: 'Session not found' });
        }

        session.status = 'completed';
        session.completedAt = new Date();
        await session.save();

        res.json({ 
            message: 'Interview completed successfully',
            overallScore: session.overallScore,
            totalQuestions: session.questions.filter(q => q.answer).length
        });
    } catch (error) {
        console.error('End Interview Error:', error);
        res.status(500).json({ message: 'Failed to end interview' });
    }
};

export const getSessionHistory = async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;

        const sessions = await InterviewSession.find({ 
            userId: userId || '000000000000000000000000' 
        })
        .sort({ createdAt: -1 })
        .limit(10);

        res.json({ sessions });
    } catch (error) {
        console.error('Get History Error:', error);
        res.status(500).json({ message: 'Failed to fetch history' });
    }
};

export const getSessionDetails = async (req: Request, res: Response) => {
    try {
        const { sessionId } = req.params;

        const session = await InterviewSession.findById(sessionId);
        if (!session) {
            return res.status(404).json({ message: 'Session not found' });
        }

        res.json({ session });
    } catch (error) {
        console.error('Get Session Error:', error);
        res.status(500).json({ message: 'Failed to fetch session' });
    }
};

function generateSuggestedAnswer(question: string, role: string): string {
    return `A strong answer would include specific examples, relevant technical details for ${role}, and follow the STAR method (Situation, Task, Action, Result) for behavioral questions.`;
}
