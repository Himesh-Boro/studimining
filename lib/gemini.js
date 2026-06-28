import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const ANALYSIS_PROMPT = `You are StudiMining AI — an expert academic analyst and study coach.

Analyze the provided syllabus (text or image) and return a VALID JSON object with EXACTLY this structure. Do not include any markdown, code blocks, or extra text — only raw JSON.

{
  "summary": "2-3 sentence overview of what this syllabus covers",
  "topics": [
    {
      "name": "Topic name",
      "score": 95,
      "reason": "Why this topic is high-scoring (exams, weightage, complexity)",
      "priority": "critical",
      "subtopics": ["subtopic 1", "subtopic 2", "subtopic 3"]
    }
  ],
  "qa": [
    {
      "question": "Important exam question",
      "answer": "Detailed, accurate answer",
      "difficulty": "easy",
      "topic": "Topic name"
    }
  ],
  "flashcards": [
    {
      "front": "Key term or short question",
      "back": "Definition or concise answer",
      "topic": "Topic name"
    }
  ]
}

Rules:
- Generate at least 6 topics, ordered by score (highest first)
- Score is 0-100 based on exam importance/frequency
- priority must be exactly: "critical" (80-100), "important" (50-79), or "review" (0-49)
- Generate at least 15 Q&A pairs — mix of easy, medium, hard difficulties
- Generate at least 20 flashcards covering key terms, definitions, formulas, concepts
- Make Q&A answers thorough (3-6 sentences)
- Keep flashcard fronts concise (under 10 words), backs clear (1-3 sentences)
- Focus on what examiners actually ask in real exams
- If the input seems invalid or not a syllabus, still try your best to extract study content`;

export async function analyzeSyllabus({ text, imageBase64, mimeType }) {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  let parts = [];

  if (imageBase64) {
    parts.push({
      inlineData: {
        mimeType: mimeType || 'image/jpeg',
        data: imageBase64,
      },
    });
  }

  parts.push({ text: ANALYSIS_PROMPT + (text ? `\n\nSyllabus Content:\n${text}` : '\n\nAnalyze the syllabus shown in the image above.') });

  const result = await model.generateContent({ contents: [{ role: 'user', parts }] });
  const response = await result.response;
  const rawText = response.text();

  // Strip markdown code fences if present
  const cleaned = rawText
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```\s*$/, '')
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    // Attempt to extract JSON from the response
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) {
      return JSON.parse(match[0]);
    }
    throw new Error('Failed to parse Gemini response as JSON');
  }
}
