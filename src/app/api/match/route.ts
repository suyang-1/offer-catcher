import { NextRequest, NextResponse } from 'next/server';
import {
  calculateMatch,
  analyzeGaps,
  generateSuggestions,
} from '@/lib/matching';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userSkills, userPersonality, userPreference, jobSkills, jobPersonality, jobPreference } = body;

    if (!userSkills || !jobSkills) {
      return NextResponse.json(
        { success: false, error: '缺少必要的用户或岗位数据' },
        { status: 400 }
      );
    }

    const result = calculateMatch(
      userSkills,
      userPersonality || {},
      userPreference || {},
      jobSkills,
      jobPersonality || {},
      jobPreference || {}
    );

    const gaps = analyzeGaps(userSkills, jobSkills);
    const suggestions = generateSuggestions(
      userSkills,
      jobSkills,
      userPersonality || {},
      jobPersonality || {}
    );

    return NextResponse.json({
      success: true,
      data: {
        score: result.score,
        skillScore: result.skillScore,
        personalityScore: result.personalityScore,
        preferenceScore: result.preferenceScore,
        gaps,
        suggestions,
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : '未知错误';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
