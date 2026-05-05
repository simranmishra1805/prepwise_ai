import { Response } from 'express';
import OpenAI from 'openai';
import Syllabus from '../models/Syllabus';
import User from '../models/User';
import { AuthRequest } from '../middleware/auth';

const openai = new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_API_KEY,
});

const MODEL = process.env.OPENROUTER_MODEL || 'deepseek/deepseek-chat-v3-0324';

export const generateSyllabus = async (req: AuthRequest, res: Response) => {
    try {
        const { role, skillLevel } = req.body;
        const userId = req.userId;

        // Get user profile for personalization
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Check if syllabus already exists
        let syllabus = await Syllabus.findOne({ userId, role });
        
        if (syllabus) {
            return res.json({ syllabus, message: 'Existing syllabus found' });
        }

        // Generate syllabus using AI
        const prompt = `You are an expert career coach and technical interviewer.

Generate a comprehensive interview preparation syllabus for:
- Role: ${role}
- Skill Level: ${skillLevel}
- User Background: ${user.profession || 'Not specified'}
- Interests: ${user.interests?.join(', ') || 'Not specified'}

Create a structured syllabus with 8-12 topics covering:
1. Core technical concepts
2. Problem-solving skills
3. System design (if applicable)
4. Behavioral questions
5. Company-specific preparation

For each topic, provide:
- Topic name
- Difficulty level (Beginner/Intermediate/Advanced)
- Estimated hours to master
- Prerequisites (if any)
- 3-5 key points to learn
- 2-3 learning resources (with realistic URLs)

Return ONLY a valid JSON array of topics in this exact format:
[
  {
    "name": "Topic Name",
    "difficulty": "Beginner|Intermediate|Advanced",
    "estimatedHours": number,
    "prerequisites": ["prerequisite1"],
    "keyPoints": ["point1", "point2"],
    "resources": [
      {"title": "Resource Title", "type": "article|video|documentation|tutorial|book|course|website", "url": "https://example.com"}
    ]
  }
]

IMPORTANT: The "type" field in resources must be one of: article, video, documentation, tutorial, book, course, or website. Do not use any other values.`;

        const completion = await openai.chat.completions.create({
            model: MODEL,
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.7,
        });

        const aiResponse = completion.choices[0]?.message?.content || '[]';
        
        // Parse AI response
        let topics;
        try {
            // Extract JSON from response (in case AI adds extra text)
            const jsonMatch = aiResponse.match(/\[[\s\S]*\]/);
            topics = JSON.parse(jsonMatch ? jsonMatch[0] : aiResponse);
        } catch (error) {
            console.error('Failed to parse AI response:', error);
            // Fallback to default syllabus
            topics = getDefaultSyllabus(role, skillLevel);
        }

        // Create syllabus
        syllabus = new Syllabus({
            userId,
            role,
            skillLevel,
            topics: topics.map((topic: any) => ({
                ...topic,
                status: 'not-started'
            }))
        });

        await syllabus.save();

        res.status(201).json({ syllabus, message: 'Syllabus generated successfully' });
    } catch (error) {
        console.error('Generate syllabus error:', error);
        res.status(500).json({ message: 'Failed to generate syllabus' });
    }
};

export const getSyllabus = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.userId;
        const { role } = req.query;

        const query: any = { userId };
        if (role) query.role = role;

        const syllabi = await Syllabus.find(query).sort({ createdAt: -1 });

        res.json({ syllabi });
    } catch (error) {
        console.error('Get syllabus error:', error);
        res.status(500).json({ message: 'Failed to fetch syllabus' });
    }
};

export const updateTopicStatus = async (req: AuthRequest, res: Response) => {
    try {
        const { syllabusId, topicName, status } = req.body;
        const userId = req.userId;

        const syllabus = await Syllabus.findOne({ _id: syllabusId, userId });
        if (!syllabus) {
            return res.status(404).json({ message: 'Syllabus not found' });
        }

        const topic = syllabus.topics.find(t => t.name === topicName);
        if (!topic) {
            return res.status(404).json({ message: 'Topic not found' });
        }

        topic.status = status;
        syllabus.updatedAt = new Date();
        await syllabus.save();

        res.json({ syllabus, message: 'Topic status updated' });
    } catch (error) {
        console.error('Update topic status error:', error);
        res.status(500).json({ message: 'Failed to update topic status' });
    }
};

function getDefaultSyllabus(role: string, skillLevel: string) {
    // Fallback syllabus if AI fails
    const basicsTopics = [
        {
            name: 'Data Structures Fundamentals',
            difficulty: 'Beginner',
            estimatedHours: 15,
            prerequisites: [],
            keyPoints: ['Arrays', 'Linked Lists', 'Stacks', 'Queues', 'Hash Tables'],
            resources: [
                { title: 'Data Structures Tutorial', type: 'tutorial', url: 'https://www.geeksforgeeks.org/data-structures/' },
                { title: 'Visualizing Data Structures', type: 'video', url: 'https://visualgo.net/' }
            ]
        },
        {
            name: 'Algorithm Basics',
            difficulty: 'Beginner',
            estimatedHours: 12,
            prerequisites: ['Data Structures Fundamentals'],
            keyPoints: ['Sorting', 'Searching', 'Recursion', 'Time Complexity', 'Space Complexity'],
            resources: [
                { title: 'Algorithm Fundamentals', type: 'article', url: 'https://www.geeksforgeeks.org/fundamentals-of-algorithms/' }
            ]
        }
    ];

    return basicsTopics;
}
