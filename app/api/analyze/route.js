import { analyzeSyllabus } from '@/lib/gemini';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const body = await request.json();
    const { text, imageBase64, mimeType } = body;

    if (!text && !imageBase64) {
      return Response.json(
        { error: 'Please provide either text or an image.' },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return Response.json(
        { error: 'GEMINI_API_KEY is not configured. Please add it to your .env.local file.' },
        { status: 500 }
      );
    }

    const result = await analyzeSyllabus({ text, imageBase64, mimeType });

    return Response.json(result);
  } catch (error) {
    console.error('Analysis error:', error);
    return Response.json(
      { error: error.message || 'Failed to analyze syllabus. Please try again.' },
      { status: 500 }
    );
  }
}
