import { Response } from 'express';
import OpenAI from 'openai';
import Test from '../models/Test';
import Progress from '../models/Progress';
import { AuthRequest } from '../middleware/auth';

const openai = new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_API_KEY,
});

const MODEL = process.env.OPENROUTER_MODEL || 'deepseek/deepseek-chat-v3-0324';

export const generateTest = async (req: AuthRequest, res: Response) => {
    try {
        const { topic, difficulty, questionCount = 10 } = req.body;
        const userId = req.userId;

        const prompt = `Generate ${questionCount} multiple-choice questions for interview preparation.

Topic: ${topic}
Difficulty: ${difficulty}

For each question, provide:
- A clear, technical question
- 4 options (A, B, C, D)
- The correct answer (0-3 index)
- A detailed explanation

Return ONLY a valid JSON array in this exact format:
[
  {
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": 0,
    "explanation": "Detailed explanation here",
    "difficulty": "${difficulty}",
    "topic": "${topic}"
  }
]`;

        const completion = await openai.chat.completions.create({
            model: MODEL,
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.7,
        });

        const aiResponse = completion.choices[0]?.message?.content || '[]';
        
        let questions;
        try {
            const jsonMatch = aiResponse.match(/\[[\s\S]*\]/);
            questions = JSON.parse(jsonMatch ? jsonMatch[0] : aiResponse);
        } catch (error) {
            console.error('Failed to parse AI response:', error);
            return res.status(500).json({ message: 'Failed to generate questions' });
        }

        const test = new Test({
            userId,
            title: `${topic} - ${difficulty} Test`,
            topicId: topic,
            questions,
            totalQuestions: questions.length,
            status: 'in-progress'
        });

        await test.save();

        // Return test without correct answers
        const testForUser = {
            ...test.toObject(),
            questions: test.questions.map(q => ({
                question: q.question,
                options: q.options,
                difficulty: q.difficulty,
                topic: q.topic
            }))
        };

        res.status(201).json({ test: testForUser, message: 'Test generated successfully' });
    } catch (error) {
        console.error('Generate test error:', error);
        res.status(500).json({ message: 'Failed to generate test' });
    }
};

export const submitTest = async (req: AuthRequest, res: Response) => {
    try {
        const { testId, answers, timeSpent } = req.body;
        const userId = req.userId;

        const test = await Test.findOne({ _id: testId, userId });
        if (!test) {
            return res.status(404).json({ message: 'Test not found' });
        }

        if (test.status === 'completed') {
            return res.status(400).json({ message: 'Test already completed' });
        }

        // Calculate score
        let correctAnswers = 0;
        test.questions.forEach((question, index) => {
            if (answers[index] === question.correctAnswer) {
                correctAnswers++;
            }
        });

        const score = Math.round((correctAnswers / test.totalQuestions) * 100);

        test.userAnswers = answers;
        test.correctAnswers = correctAnswers;
        test.score = score;
        test.timeSpent = timeSpent;
        test.status = 'completed';
        test.completedAt = new Date();

        await test.save();

        // Update progress
        if (userId) {
            await updateUserProgress(userId, test);
        }

        res.json({ 
            test,
            score,
            correctAnswers,
            totalQuestions: test.totalQuestions,
            message: 'Test submitted successfully'
        });
    } catch (error) {
        console.error('Submit test error:', error);
        res.status(500).json({ message: 'Failed to submit test' });
    }
};

export const getTests = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.userId;
        const { status, topic } = req.query;

        const query: any = { userId };
        if (status) query.status = status;
        if (topic) query.topicId = topic;

        const tests = await Test.find(query).sort({ createdAt: -1 });

        res.json({ tests });
    } catch (error) {
        console.error('Get tests error:', error);
        res.status(500).json({ message: 'Failed to fetch tests' });
    }
};

export const getTestDetails = async (req: AuthRequest, res: Response) => {
    try {
        const { testId } = req.params;
        const userId = req.userId;

        const test = await Test.findOne({ _id: testId, userId });
        if (!test) {
            return res.status(404).json({ message: 'Test not found' });
        }

        res.json({ test });
    } catch (error) {
        console.error('Get test details error:', error);
        res.status(500).json({ message: 'Failed to fetch test details' });
    }
};

async function updateUserProgress(userId: string, test: any) {
    try {
        let progress = await Progress.findOne({ userId });
        
        if (!progress) {
            progress = new Progress({ userId });
        }

        // Add test to completed tests
        progress.testsCompleted.push(test._id);

        // Update average score
        const allTests = await Test.find({ userId, status: 'completed' });
        const totalScore = allTests.reduce((sum, t) => sum + t.score, 0);
        progress.averageScore = Math.round(totalScore / allTests.length);

        // Identify weak and strong topics
        const topicScores: { [key: string]: number[] } = {};
        allTests.forEach(t => {
            if (t.topicId) {
                if (!topicScores[t.topicId]) topicScores[t.topicId] = [];
                topicScores[t.topicId].push(t.score);
            }
        });

        progress.weakTopics = [];
        progress.strongTopics = [];

        Object.entries(topicScores).forEach(([topic, scores]) => {
            const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
            if (avgScore < 60) {
                progress.weakTopics.push(topic);
            } else if (avgScore >= 80) {
                progress.strongTopics.push(topic);
            }
        });

        // Calculate readiness score
        progress.readinessScore = calculateReadinessScore(progress);

        // Update study streak
        const today = new Date().setHours(0, 0, 0, 0);
        const lastStudy = progress.lastStudyDate ? new Date(progress.lastStudyDate).setHours(0, 0, 0, 0) : 0;
        const daysDiff = Math.floor((today - lastStudy) / (1000 * 60 * 60 * 24));

        if (daysDiff === 1) {
            progress.studyStreak += 1;
        } else if (daysDiff > 1) {
            progress.studyStreak = 1;
        }

        progress.lastStudyDate = new Date();
        progress.updatedAt = new Date();

        await progress.save();
    } catch (error) {
        console.error('Update progress error:', error);
    }
}

function calculateReadinessScore(progress: any): number {
    let score = 0;

    // Average score contributes 50%
    score += (progress.averageScore || 0) * 0.5;

    // Topics completed contributes 30%
    const topicsScore = Math.min(100, (progress.topicsCompleted.length / 10) * 100);
    score += topicsScore * 0.3;

    // Tests completed contributes 20%
    const testsScore = Math.min(100, (progress.testsCompleted.length / 20) * 100);
    score += testsScore * 0.2;

    return Math.round(score);
}
