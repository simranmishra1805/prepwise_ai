import { Response } from 'express';
import Progress from '../models/Progress';
import Test from '../models/Test';
import Syllabus from '../models/Syllabus';
import { AuthRequest } from '../middleware/auth';

export const getProgress = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.userId;

        let progress = await Progress.findOne({ userId });
        
        if (!progress) {
            progress = new Progress({ userId });
            await progress.save();
        }

        res.json({ progress });
    } catch (error) {
        console.error('Get progress error:', error);
        res.status(500).json({ message: 'Failed to fetch progress' });
    }
};

export const getAnalytics = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.userId;

        const progress = await Progress.findOne({ userId });
        const tests = await Test.find({ userId, status: 'completed' }).sort({ createdAt: -1 });
        const syllabi = await Syllabus.find({ userId });

        // Calculate analytics
        const analytics = {
            overview: {
                readinessScore: progress?.readinessScore || 0,
                averageScore: progress?.averageScore || 0,
                testsCompleted: tests.length,
                topicsCompleted: progress?.topicsCompleted.length || 0,
                studyStreak: progress?.studyStreak || 0,
                totalStudyHours: progress?.totalStudyHours || 0
            },
            performance: {
                recentTests: tests.slice(0, 10).map(t => ({
                    title: t.title,
                    score: t.score,
                    date: t.completedAt
                })),
                scoresTrend: calculateScoresTrend(tests),
                topicWiseScores: calculateTopicWiseScores(tests)
            },
            weakAreas: progress?.weakTopics || [],
            strongAreas: progress?.strongTopics || [],
            recommendations: generateRecommendations(progress, tests, syllabi)
        };

        res.json({ analytics });
    } catch (error) {
        console.error('Get analytics error:', error);
        res.status(500).json({ message: 'Failed to fetch analytics' });
    }
};

export const markTopicComplete = async (req: AuthRequest, res: Response) => {
    try {
        const { topic } = req.body;
        const userId = req.userId;

        let progress = await Progress.findOne({ userId });
        
        if (!progress) {
            progress = new Progress({ userId });
        }

        if (!progress.topicsCompleted.includes(topic)) {
            progress.topicsCompleted.push(topic);
        }

        // Remove from in-progress if exists
        progress.topicsInProgress = progress.topicsInProgress.filter(t => t !== topic);

        progress.updatedAt = new Date();
        await progress.save();

        res.json({ progress, message: 'Topic marked as complete' });
    } catch (error) {
        console.error('Mark topic complete error:', error);
        res.status(500).json({ message: 'Failed to mark topic complete' });
    }
};

export const startTopic = async (req: AuthRequest, res: Response) => {
    try {
        const { topic } = req.body;
        const userId = req.userId;

        let progress = await Progress.findOne({ userId });
        
        if (!progress) {
            progress = new Progress({ userId });
        }

        if (!progress.topicsInProgress.includes(topic) && !progress.topicsCompleted.includes(topic)) {
            progress.topicsInProgress.push(topic);
        }

        progress.updatedAt = new Date();
        await progress.save();

        res.json({ progress, message: 'Topic started' });
    } catch (error) {
        console.error('Start topic error:', error);
        res.status(500).json({ message: 'Failed to start topic' });
    }
};

function calculateScoresTrend(tests: any[]) {
    // Get last 10 tests
    const recentTests = tests.slice(0, 10).reverse();
    return recentTests.map(t => ({
        date: t.completedAt,
        score: t.score
    }));
}

function calculateTopicWiseScores(tests: any[]) {
    const topicScores: { [key: string]: { total: number; count: number } } = {};

    tests.forEach(test => {
        if (test.topicId) {
            if (!topicScores[test.topicId]) {
                topicScores[test.topicId] = { total: 0, count: 0 };
            }
            topicScores[test.topicId].total += test.score;
            topicScores[test.topicId].count += 1;
        }
    });

    return Object.entries(topicScores).map(([topic, data]) => ({
        topic,
        averageScore: Math.round(data.total / data.count),
        testsCount: data.count
    }));
}

function generateRecommendations(progress: any, tests: any[], syllabi: any[]) {
    const recommendations = [];

    if (!progress || progress.averageScore < 60) {
        recommendations.push({
            type: 'focus',
            message: 'Focus on fundamentals. Your average score suggests you need more practice on basic concepts.',
            action: 'Review weak topics and take more practice tests'
        });
    }

    if (progress?.weakTopics.length > 0) {
        recommendations.push({
            type: 'weak-areas',
            message: `You need improvement in: ${progress.weakTopics.join(', ')}`,
            action: 'Dedicate extra time to these topics'
        });
    }

    if (tests.length < 5) {
        recommendations.push({
            type: 'practice',
            message: 'Take more practice tests to better assess your readiness',
            action: 'Aim for at least 20 practice tests before your interview'
        });
    }

    if (progress?.studyStreak === 0) {
        recommendations.push({
            type: 'consistency',
            message: 'Build a study streak! Consistent daily practice is key to success',
            action: 'Study for at least 30 minutes every day'
        });
    }

    if (progress?.readinessScore >= 80) {
        recommendations.push({
            type: 'ready',
            message: 'Great job! You\'re well-prepared. Focus on mock interviews now.',
            action: 'Practice explaining your solutions out loud'
        });
    }

    return recommendations;
}
