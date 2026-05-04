// NLP-based evaluation logic for interview answers

interface EvaluationResult {
  keywordRelevance: number;
  clarity: number;
  confidence: number;
  structure: number;
  overallScore: number;
  feedback: string;
  strengths: string[];
  weaknesses: string[];
}

// Role-specific keywords
const roleKeywords: Record<string, string[]> = {
  'Software Engineer': ['algorithm', 'data structure', 'api', 'database', 'testing', 'code', 'design', 'scalability', 'performance'],
  'Frontend Developer': ['react', 'javascript', 'css', 'html', 'component', 'state', 'ui', 'responsive', 'accessibility'],
  'Backend Developer': ['api', 'database', 'server', 'authentication', 'rest', 'microservices', 'sql', 'nosql'],
  'Data Scientist': ['machine learning', 'model', 'data', 'analysis', 'python', 'statistics', 'algorithm', 'feature'],
  'Product Manager': ['roadmap', 'stakeholder', 'user', 'feature', 'priority', 'metrics', 'agile', 'requirements'],
  'HR': ['communication', 'team', 'conflict', 'leadership', 'motivation', 'culture', 'feedback']
};

export function evaluateAnswer(answer: string, role: string, question: string): EvaluationResult {
  const answerLower = answer.toLowerCase();
  const words = answer.split(/\s+/);
  const sentences = answer.split(/[.!?]+/).filter(s => s.trim().length > 0);

  // 1. Keyword Relevance (0-100)
  const keywords = roleKeywords[role] || roleKeywords['Software Engineer'];
  const matchedKeywords = keywords.filter(kw => answerLower.includes(kw.toLowerCase()));
  const keywordRelevance = Math.min(100, (matchedKeywords.length / Math.max(keywords.length * 0.3, 1)) * 100);

  // 2. Clarity (0-100) - based on sentence structure and length
  const avgWordsPerSentence = words.length / Math.max(sentences.length, 1);
  const clarityScore = avgWordsPerSentence > 10 && avgWordsPerSentence < 25 ? 85 : 65;
  const clarity = Math.min(100, clarityScore + (sentences.length > 2 ? 10 : 0));

  // 3. Confidence (0-100) - detect filler words
  const fillerWords = ['um', 'uh', 'like', 'you know', 'basically', 'actually', 'literally'];
  const fillerCount = fillerWords.reduce((count, filler) => {
    const regex = new RegExp(`\\b${filler}\\b`, 'gi');
    return count + (answerLower.match(regex) || []).length;
  }, 0);
  const confidence = Math.max(50, 100 - (fillerCount * 10));

  // 4. Structure (0-100) - STAR method indicators
  const structureIndicators = ['first', 'then', 'finally', 'because', 'result', 'impact', 'situation', 'task', 'action'];
  const structureMatches = structureIndicators.filter(ind => answerLower.includes(ind));
  const structure = Math.min(100, 60 + (structureMatches.length * 8));

  // Overall Score
  const overallScore = Math.round((keywordRelevance * 0.3 + clarity * 0.25 + confidence * 0.25 + structure * 0.2));

  // Generate feedback
  const strengths: string[] = [];
  const weaknesses: string[] = [];

  if (keywordRelevance > 70) strengths.push('Strong use of relevant technical keywords');
  else weaknesses.push('Include more role-specific terminology');

  if (clarity > 75) strengths.push('Clear and well-structured sentences');
  else weaknesses.push('Try to structure your thoughts more clearly');

  if (confidence > 75) strengths.push('Confident delivery with minimal filler words');
  else weaknesses.push('Reduce filler words to sound more confident');

  if (structure > 70) strengths.push('Good logical flow in your answer');
  else weaknesses.push('Use frameworks like STAR method for better structure');

  const feedback = generateFeedback(overallScore, strengths, weaknesses);

  return {
    keywordRelevance: Math.round(keywordRelevance),
    clarity: Math.round(clarity),
    confidence: Math.round(confidence),
    structure: Math.round(structure),
    overallScore,
    feedback,
    strengths,
    weaknesses
  };
}

function generateFeedback(score: number, strengths: string[], weaknesses: string[]): string {
  let feedback = '';
  
  if (score >= 80) {
    feedback = 'Excellent answer! ';
  } else if (score >= 60) {
    feedback = 'Good effort! ';
  } else {
    feedback = 'Keep practicing! ';
  }

  if (strengths.length > 0) {
    feedback += `Your strengths: ${strengths.join(', ')}. `;
  }

  if (weaknesses.length > 0) {
    feedback += `Areas to improve: ${weaknesses.join(', ')}.`;
  }

  return feedback;
}
