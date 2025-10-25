import { GoogleGenerativeAI } from '@google/generative-ai';

export interface SkillsSummary {
  skills: string;
  personality: string;
}

export interface SkillsData {
  year1: {
    technical: number;
    creativity: number;
    entrepreneurialMindset: number;
    communityEngagement: number;
    personalGrowth: number;
  };
  year2: {
    technical: number;
    creativity: number;
    entrepreneurialMindset: number;
    communityEngagement: number;
    personalGrowth: number;
  };
  year3: {
    technical: number;
    creativity: number;
    entrepreneurialMindset: number;
    communityEngagement: number;
    personalGrowth: number;
  };
}

export async function generateSkillsSummary(
  skillsData: SkillsData,
  apiKey: string
): Promise<SkillsSummary> {
  if (!apiKey) {
    throw new Error('Gemini API key is not configured');
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

  const prompt = `
You are analyzing a student's skills development across three years of university. The student has tracked their progress in five key areas:

Year 1 Skills:
- Technical: ${skillsData.year1.technical}/100
- Creativity: ${skillsData.year1.creativity}/100
- Entrepreneurial Mindset: ${skillsData.year1.entrepreneurialMindset}/100
- Community Engagement: ${skillsData.year1.communityEngagement}/100
- Personal Growth & Wellbeing: ${skillsData.year1.personalGrowth}/100

Year 2 Skills:
- Technical: ${skillsData.year2.technical}/100
- Creativity: ${skillsData.year2.creativity}/100
- Entrepreneurial Mindset: ${skillsData.year2.entrepreneurialMindset}/100
- Community Engagement: ${skillsData.year2.communityEngagement}/100
- Personal Growth & Wellbeing: ${skillsData.year2.personalGrowth}/100

Year 3 Skills:
- Technical: ${skillsData.year3.technical}/100
- Creativity: ${skillsData.year3.creativity}/100
- Entrepreneurial Mindset: ${skillsData.year3.entrepreneurialMindset}/100
- Community Engagement: ${skillsData.year3.communityEngagement}/100
- Personal Growth & Wellbeing: ${skillsData.year3.personalGrowth}/100

Please provide two concise summaries (2-3 sentences each):

1. SKILLS SUMMARY: Analyze their strongest skills, areas of improvement, and overall skill trajectory across the three years.

2. PERSONALITY INSIGHTS: Based on their skill distribution, describe their personality traits, strengths, and what kind of person they appear to be (e.g., technically-minded, creative, community-focused, balanced, entrepreneurial, etc.).

Format your response as JSON:
{
  "skills": "Your skills summary here",
  "personality": "Your personality insights here"
}
`;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    // Extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid response format from Gemini AI');
    }

    const summary: SkillsSummary = JSON.parse(jsonMatch[0]);
    return summary;
  } catch (error) {
    console.error('Error generating summary:', error);
    throw new Error('Failed to generate skills summary');
  }
}
