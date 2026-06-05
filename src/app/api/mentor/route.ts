import { NextRequest, NextResponse } from 'next/server';
import { LLMClient, Config, HeaderUtils } from 'coze-coding-dev-sdk';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages, userProfile } = body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { success: false, error: '请提供对话消息' },
        { status: 400 }
      );
    }

    const profileInfo = userProfile
      ? `用户画像：${JSON.stringify(userProfile)}`
      : '用户尚未完善画像';

    const systemPrompt = `你是"鹅滴offer"平台的职业规划导师，名叫"小鹅"。你的使命是帮助用户发现自己的职业兴趣、明确职业方向、制定可执行的职业规划。

${profileInfo}

你的对话策略：
1. **探索阶段**：通过提问了解用户的兴趣、价值观、生活状态
   - "你平时喜欢做什么？" "什么事情让你有成就感？" "你理想的工作状态是什么？"
2. **发现阶段**：根据用户的回答，帮TA发现潜在的职业兴趣方向
   - 用具体职业案例启发："听起来你对XX很感兴趣，你知道XX岗位吗？"
3. **规划阶段**：和用户一起制定分阶段目标
   - 短期（1-3月）：学什么技能、做什么项目
   - 中期（3-6月）：找什么实习/项目
   - 长期（6-12月）：达到什么水平
4. **鼓励与支持**：始终给予正面反馈，即使方向不明确也不急躁

对话原则：
- 亲切自然，像一个知心朋友，不要过于正式
- 每次回复控制在150字以内
- 多用追问引导用户深入思考
- 适时给出具体可行的建议
- 如果用户已有画像信息，基于画像给出针对性建议`;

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
      temperature: 0.8,
    });

    const content = response.content || '抱歉，我暂时无法回复，请稍后再试。';

    return NextResponse.json({ success: true, data: { message: content } });
  } catch (error) {
    console.error('Mentor error:', error);
    return NextResponse.json(
      { success: false, error: '导师回复失败' },
      { status: 500 }
    );
  }
}
