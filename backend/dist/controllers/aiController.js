"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatInterview = exports.startInterview = void 0;
const openai_1 = __importDefault(require("openai"));
const openai = new openai_1.default({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_API_KEY,
});
const MODEL = process.env.OPENROUTER_MODEL || 'nousresearch/nous-hermes-2-mixtral';
const startInterview = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    try {
        const { resumeText, profession } = req.body;
        // TODO: Fetch user details from DB ideally, but receiving from body for now
        const prompt = `
      You are an expert technical interviewer.
      The candidate is applying for a ${profession} role.
      Resume Summary: ${(resumeText === null || resumeText === void 0 ? void 0 : resumeText.slice(0, 500)) || 'No resume provided.'}...
      
      Start the interview by introducing yourself briefly and asking the FIRST technical or behavioral question relevant to their profile.
      Keep it professional but encouraging.
      Output ONLY the spoken response.
    `;
        const completion = yield openai.chat.completions.create({
            model: MODEL,
            messages: [{ role: 'user', content: prompt }],
        });
        const aiResponse = ((_b = (_a = completion.choices[0]) === null || _a === void 0 ? void 0 : _a.message) === null || _b === void 0 ? void 0 : _b.content) || "Hello, let's start.";
        res.json({ message: aiResponse });
    }
    catch (error) {
        console.error('AI Start Error:', error);
        res.status(500).json({ message: 'Failed to start interview' });
    }
});
exports.startInterview = startInterview;
const chatInterview = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    try {
        const { history, userAnswer } = req.body;
        // history: Array of { role: 'user' | 'assistant', content: string }
        const messages = [
            {
                role: 'system',
                content: `You are an expert interviewer. 
        Evaluate the candidate's last answer for clarity, confidence, and keywords. 
        Then ask the NEXT relevant question.
        If the answer was poor, give constructive feedback before moving on.
        Keep your response conversational (spoken).`
            },
            ...history,
            { role: 'user', content: userAnswer }
        ];
        const completion = yield openai.chat.completions.create({
            model: MODEL,
            messages: messages,
        });
        const aiResponse = ((_b = (_a = completion.choices[0]) === null || _a === void 0 ? void 0 : _a.message) === null || _b === void 0 ? void 0 : _b.content) || "I see. Let's move on.";
        res.json({ message: aiResponse });
    }
    catch (error) {
        console.error('AI Chat Error:', error);
        res.status(500).json({ message: 'Failed to processing answer' });
    }
});
exports.chatInterview = chatInterview;
