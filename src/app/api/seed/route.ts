import { NextResponse } from 'next/server';
import { getSupabaseClient } from '@/storage/database/supabase-client';

const SEED_JOBS = [
  {
    title: 'UI设计师',
    company: '字节跳动',
    description: '负责公司产品的UI设计工作，与产品经理和开发团队紧密协作，打造优秀的用户体验。',
    skills_required: { 'UI设计': 0.9, 'Figma': 0.8, 'Sketch': 0.6, '设计系统': 0.5, '交互设计': 0.7 },
    personality_fit: { '执行': 0.8, '探索': 0.6, '协作': 0.7, '细致': 0.9 },
    preference: { city: '上海', workStyle: '混合', salary_range: '15K-25K' },
    category: '设计',
    salary_range: '15K-25K',
  },
  {
    title: '前端工程师',
    company: '腾讯',
    description: '负责Web前端开发，使用React/Vue等框架构建高性能的用户界面，持续优化用户体验。',
    skills_required: { 'JavaScript': 0.9, 'React': 0.8, 'TypeScript': 0.7, 'CSS': 0.8, 'Node.js': 0.5 },
    personality_fit: { '执行': 0.7, '探索': 0.8, '协作': 0.6, '细致': 0.7 },
    preference: { city: '深圳', workStyle: '坐班', salary_range: '20K-35K' },
    category: '技术',
    salary_range: '20K-35K',
  },
  {
    title: '产品经理',
    company: '阿里巴巴',
    description: '负责产品规划与需求分析，推动产品从0到1的落地，对用户需求有敏锐洞察力。',
    skills_required: { '需求分析': 0.8, '数据驱动': 0.7, '项目管理': 0.6, '用户研究': 0.7, '原型设计': 0.5 },
    personality_fit: { '沟通': 0.9, '探索': 0.8, '决策': 0.7, '执行': 0.6 },
    preference: { city: '杭州', workStyle: '混合', salary_range: '18K-30K' },
    category: '产品',
    salary_range: '18K-30K',
  },
  {
    title: '数据分析师',
    company: '美团',
    description: '通过数据挖掘与分析，为业务决策提供数据支持，构建数据监控体系。',
    skills_required: { 'Python': 0.8, 'SQL': 0.9, '数据可视化': 0.7, '统计学': 0.6, 'Excel': 0.7 },
    personality_fit: { '细致': 0.9, '执行': 0.7, '探索': 0.6, '逻辑': 0.9 },
    preference: { city: '北京', workStyle: '坐班', salary_range: '15K-25K' },
    category: '数据',
    salary_range: '15K-25K',
  },
  {
    title: '后端工程师',
    company: '百度',
    description: '负责服务端架构设计与开发，保障系统高可用和高性能，参与技术方案评审。',
    skills_required: { 'Java': 0.8, 'MySQL': 0.7, 'Redis': 0.6, '分布式系统': 0.7, 'Linux': 0.6 },
    personality_fit: { '执行': 0.8, '逻辑': 0.9, '细致': 0.8, '探索': 0.5 },
    preference: { city: '北京', workStyle: '坐班', salary_range: '22K-38K' },
    category: '技术',
    salary_range: '22K-38K',
  },
  {
    title: '运营专员',
    company: '小红书',
    description: '负责社区内容运营，策划线上活动，提升用户活跃度和社区氛围。',
    skills_required: { '内容策划': 0.8, '数据分析': 0.5, '社群运营': 0.7, '文案撰写': 0.8, '活动策划': 0.7 },
    personality_fit: { '沟通': 0.8, '创意': 0.9, '执行': 0.7, '探索': 0.8 },
    preference: { city: '上海', workStyle: '混合', salary_range: '10K-18K' },
    category: '运营',
    salary_range: '10K-18K',
  },
  {
    title: '算法工程师',
    company: '华为',
    description: '负责AI算法研发与优化，推动算法在业务场景的落地应用。',
    skills_required: { 'Python': 0.9, '机器学习': 0.8, '深度学习': 0.7, '数学建模': 0.8, 'C++': 0.5 },
    personality_fit: { '逻辑': 0.9, '探索': 0.8, '细致': 0.8, '执行': 0.6 },
    preference: { city: '深圳', workStyle: '坐班', salary_range: '25K-45K' },
    category: '技术',
    salary_range: '25K-45K',
  },
  {
    title: '市场营销专员',
    company: '宝洁',
    description: '负责品牌营销策略制定与执行，管理市场预算，提升品牌知名度和市场份额。',
    skills_required: { '市场分析': 0.7, '品牌管理': 0.6, '数字营销': 0.7, '文案撰写': 0.6, '数据分析': 0.5 },
    personality_fit: { '沟通': 0.9, '创意': 0.8, '决策': 0.7, '探索': 0.7 },
    preference: { city: '广州', workStyle: '混合', salary_range: '12K-20K' },
    category: '市场',
    salary_range: '12K-20K',
  },
  {
    title: '全栈工程师',
    company: '创业公司',
    description: '独立负责产品的前后端开发，快速迭代，推动MVP上线。',
    skills_required: { 'JavaScript': 0.8, 'React': 0.7, 'Node.js': 0.7, '数据库': 0.6, 'DevOps': 0.5 },
    personality_fit: { '执行': 0.9, '探索': 0.8, '独立': 0.8, '细致': 0.6 },
    preference: { city: '上海', workStyle: '远程', salary_range: '18K-30K' },
    category: '技术',
    salary_range: '18K-30K',
  },
  {
    title: '人力资源专员',
    company: '网易',
    description: '负责招聘、培训及员工关系管理，协助构建企业文化与人才发展体系。',
    skills_required: { '沟通技巧': 0.8, '招聘管理': 0.7, '劳动法': 0.5, '组织发展': 0.5, '数据分析': 0.4 },
    personality_fit: { '沟通': 0.9, '协作': 0.9, '细致': 0.7, '决策': 0.5 },
    preference: { city: '杭州', workStyle: '坐班', salary_range: '10K-16K' },
    category: '人力',
    salary_range: '10K-16K',
  },
];

export async function POST() {
  try {
    const client = getSupabaseClient();

    // Check if data already exists
    const { data: existing } = await client
      .from('job_profiles')
      .select('id')
      .limit(1);

    if (existing && existing.length > 0) {
      return NextResponse.json({
        success: true,
        message: '岗位数据已存在，跳过初始化',
        count: existing.length,
      });
    }

    // Insert seed data
    const { data, error } = await client
      .from('job_profiles')
      .insert(SEED_JOBS)
      .select('id, title');

    if (error) throw new Error(`初始化岗位数据失败: ${error.message}`);

    return NextResponse.json({
      success: true,
      message: `成功初始化 ${data?.length || 0} 条岗位数据`,
      count: data?.length || 0,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : '未知错误';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
