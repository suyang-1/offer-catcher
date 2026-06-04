import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseClient } from '@/storage/database/supabase-client';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, skills, personality, preference } = body;

    if (!name) {
      return NextResponse.json(
        { success: false, error: '姓名不能为空' },
        { status: 400 }
      );
    }

    const client = getSupabaseClient();
    const { data, error } = await client
      .from('user_profiles')
      .insert({
        name,
        skills: skills || {},
        personality: personality || {},
        preference: preference || {},
      })
      .select('id, name, skills, personality, preference')
      .single();

    if (error) throw new Error(`创建用户画像失败: ${error.message}`);

    return NextResponse.json({ success: true, data });
  } catch (err) {
    const message = err instanceof Error ? err.message : '未知错误';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
