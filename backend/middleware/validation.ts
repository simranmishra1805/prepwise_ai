import { Request, Response, NextFunction } from 'express';

export const validateSignup = (req: Request, res: Response, next: NextFunction) => {
    const { name, email, password } = req.body;

    if (!name || name.trim().length < 2) {
        return res.status(400).json({ message: 'Name must be at least 2 characters long' });
    }

    if (!email || !isValidEmail(email)) {
        return res.status(400).json({ message: 'Valid email is required' });
    }

    if (!password || password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    next();
};

export const validateLogin = (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;

    if (!email || !isValidEmail(email)) {
        return res.status(400).json({ message: 'Valid email is required' });
    }

    if (!password) {
        return res.status(400).json({ message: 'Password is required' });
    }

    next();
};

export const validateInterviewStart = (req: Request, res: Response, next: NextFunction) => {
    const { role, domain, difficulty } = req.body;

    const validRoles = ['Software Engineer', 'Frontend Developer', 'Backend Developer', 'Data Scientist', 'Product Manager', 'HR'];
    const validDomains = ['Web Development', 'Mobile Development', 'Machine Learning', 'Cloud Computing', 'DevOps', 'Data Engineering'];
    const validDifficulties = ['Easy', 'Medium', 'Hard'];

    if (!role || !validRoles.includes(role)) {
        return res.status(400).json({ message: 'Invalid role selected' });
    }

    if (!domain || !validDomains.includes(domain)) {
        return res.status(400).json({ message: 'Invalid domain selected' });
    }

    if (!difficulty || !validDifficulties.includes(difficulty)) {
        return res.status(400).json({ message: 'Invalid difficulty selected' });
    }

    next();
};

export const validateInterviewChat = (req: Request, res: Response, next: NextFunction) => {
    const { sessionId, userAnswer, currentQuestion } = req.body;

    if (!sessionId || !isValidObjectId(sessionId)) {
        return res.status(400).json({ message: 'Valid session ID is required' });
    }

    if (!userAnswer || userAnswer.trim().length < 10) {
        return res.status(400).json({ message: 'Answer must be at least 10 characters long' });
    }

    if (!currentQuestion) {
        return res.status(400).json({ message: 'Current question is required' });
    }

    next();
};

function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidObjectId(id: string): boolean {
    return /^[0-9a-fA-F]{24}$/.test(id);
}
