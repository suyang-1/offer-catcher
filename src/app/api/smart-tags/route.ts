import { NextRequest, NextResponse } from 'next/server';
import { LLMClient, Config, HeaderUtils } from 'coze-coding-dev-sdk';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, existingSkills, existingPersonality } = body;

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: '请提供描述内容' },
        { status: 400 }
      );
    }

    const prompt = `你是一个职业能力分析专家。根据用户的自我描述，智能推荐适合的技能标签、性格特质标签和求职偏好。

用户现有技能：${existingSkills?.join('、') || '无'}
用户现有性格：${existingPersonality?.join('、') || '无'}
用户描述：${text}

请分析用户的描述，推荐最适合的标签。严格按以下JSON格式返回，不要多余文字：
{
  "skills": ["技能名1", "技能名2", ...],
  "personality": ["性格特质1", "性格特质2", ...],
  "preference": {
    "city": "推荐城市",
    "workStyle": "远程|混合|适中|坐班",
    "industry": "推荐行业"
  },
  "reasoning": "简要分析依据"
}

注意：
- skills只推荐用户描述中隐含但尚未添加的技能，最多8个
- personality只推荐描述中体现但尚未添加的性格特质，最多5个
- 只返回用户没有的标签，已有标签不要重复推荐`;

    const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);
    const config = new Config();
    const client = new LLMClient(config, customHeaders);

    const llmMessages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
      { role: 'system', content: '你是职业能力分析专家，善于从用户描述中识别潜在技能和特质。只返回JSON，不要其他文字。' },
      { role: 'user', content: prompt },
    ];

    const response = await client.invoke(llmMessages, {
      model: 'doubao-seed-2-0-lite-260215',
      temperature: 0.5,
    });

    let result;
    try {
      const content = response.content.trim();
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        result = JSON.parse(jsonMatch[0]);
      } else {
        result = { skills: [], personality: [], preference: {}, reasoning: '分析完成' };
      }
    } catch {
      result = { skills: [], personality: [], preference: {}, reasoning: '解析失败' };
    }

    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error('Smart tags error:', error);
    return NextResponse.json(
      { success: false, error: '智能标签推荐失败' },
      { status: 500 }
    );
  }
}
