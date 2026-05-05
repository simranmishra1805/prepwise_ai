import { evaluateAnswer } from '../utils/evaluationEngine';

describe('Evaluation Engine', () => {
    describe('evaluateAnswer', () => {
        it('should return high scores for quality answers', () => {
            const answer = `In my previous role as a software engineer, I implemented a caching layer using Redis 
            to improve API performance. First, I analyzed the bottlenecks and identified frequently accessed data. 
            Then, I designed the caching strategy with appropriate TTL values. Finally, the result was a 60% 
            reduction in response time and improved user experience.`;
            
            const result = evaluateAnswer(answer, 'Software Engineer', 'Tell me about a performance optimization you implemented');
            
            expect(result.overallScore).toBeGreaterThan(60);
            expect(result.keywordRelevance).toBeGreaterThan(0);
            expect(result.clarity).toBeGreaterThan(0);
            expect(result.confidence).toBeGreaterThan(0);
            expect(result.structure).toBeGreaterThan(0);
            expect(result.feedback).toBeTruthy();
            expect(result.strengths).toBeInstanceOf(Array);
            expect(result.weaknesses).toBeInstanceOf(Array);
        });

        it('should return lower scores for poor answers with filler words', () => {
            const answer = 'Um, like, I think, you know, I basically did some stuff with, uh, code and stuff.';
            
            const result = evaluateAnswer(answer, 'Software Engineer', 'Tell me about your experience');
            
            expect(result.confidence).toBeLessThan(70);
            expect(result.keywordRelevance).toBeLessThan(50);
        });

        it('should detect STAR method indicators', () => {
            const answer = `The situation was that our API was slow. My task was to optimize it. 
            The action I took was implementing caching. The result was 50% faster response times.`;
            
            const result = evaluateAnswer(answer, 'Software Engineer', 'Tell me about a challenge');
            
            expect(result.structure).toBeGreaterThan(70);
        });

        it('should handle empty answers gracefully', () => {
            const result = evaluateAnswer('', 'Software Engineer', 'Test question');
            
            expect(result.overallScore).toBeLessThan(50);
            expect(result.weaknesses.length).toBeGreaterThan(0);
        });

        it('should use role-specific keywords', () => {
            const frontendAnswer = 'I built a React component with state management using hooks and CSS styling';
            const backendAnswer = 'I designed a REST API with database queries and authentication';
            
            const frontendResult = evaluateAnswer(frontendAnswer, 'Frontend Developer', 'Describe your work');
            const backendResult = evaluateAnswer(backendAnswer, 'Backend Developer', 'Describe your work');
            
            expect(frontendResult.keywordRelevance).toBeGreaterThan(0);
            expect(backendResult.keywordRelevance).toBeGreaterThan(0);
        });
    });
});
