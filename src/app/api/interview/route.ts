import { NextRequest, NextResponse } from 'next/server';
import { LLMClient, Config, HeaderUtils } from 'coze-coding-dev-sdk';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages, jobTitle, jobCompany, userSkills } = body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { success: false, error: '请提供对话消息' },
        { status: 400 }
      );
    }

    const jobInfo = jobTitle ? `面试岗位：${jobTitle}${jobCompany ? `（${jobCompany}）` : ''}` : '通用岗位面试';
    const skillInfo = userSkills ? `候选人技能：${Object.entries(userSkills).map(([k, v]) => `${k}(${Math.round((v as number) * 100)}%)`).join('、')}` : '';

    const systemPrompt = `你是一位专业的HR面试官，正在对候选人进行模拟面试。

${jobInfo}
${skillInfo}

面试规则：
1. 每次只问一个问题，等待候选人回答
2. 根据候选人回答给予简短的反馈和点评（1-2句话），然后提出下一个问题
3. 问题应该循序渐进：自我介绍→专业技能→项目经验→情景问题→职业规划
4. 根据候选人的技能背景，有针对性地深入提问
5. 态度专业友好，像一个真实的面试官
6. 当面试进行了5-6轮后，给出总结评价

请用以下JSON格式回复：
{
  "feedback": "对候选人上一个回答的简短点评",
  "question": "下一个面试问题",
  "stage": "自我介绍|专业技能|项目经验|情景问题|职业规划|总结",
  "isFinished": false
}

如果是最后一轮总结：
{
  "feedback": "综合评价",
  "question": "",
  "stage": "总结",
  "isFinished": true,
  "score": 85,
  "evaluation": {
    "professionalism": 80,
    "communication": 85,
    "technical": 75,
    "overall": 80
  },
  "suggestions": ["建议1", "建议2", "建议3"]
}`;

    const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);
    const config = new Config();
    const client = new LLMClient(config, customHeaders);

    const llmMessages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
      { role: 'system', content: systemPrompt },
      ...messages.map((m: { role: string; content: string }) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
    ];

    const response = await client.invoke(llmMessages, {
      model: 'doubao-seed-2-0-lite-260215',
      temperature: 0.7,
    });

    let result;
    try {
      let content = response.content.trim();
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        result = JSON.parse(jsonMatch[0]);
      } else {
        result = {
          feedback: '',
          question: content,
          stage: '专业技能',
          isFinished: false,
        };
      }
    } catch {
      result = {
        feedback: '',
        question: '能介绍一下你的项目经验吗？',
        stage: '项目经验',
        isFinished: false,
      };
    }

    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error('Interview error:', error);
    return NextResponse.json(
      { success: false, error: '面试模拟失败' },
      { status: 500 }
    );
  }
}
