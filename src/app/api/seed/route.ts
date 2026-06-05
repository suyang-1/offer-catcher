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
    description: '负责腾讯云控制台、企业级SaaS产品等Web前端开发，使用React/Vue构建高性能交互界面，参与前端工程化体系建设和性能优化。',
    skills_required: { 'JavaScript': 0.9, 'React': 0.8, 'TypeScript': 0.7, 'CSS': 0.8, 'Node.js': 0.5 },
    personality_fit: { '执行': 0.7, '探索': 0.8, '协作': 0.6, '细致': 0.7 },
    preference: { city: '深圳', workStyle: '坐班', salary_range: '20K-35K' },
    category: '技术',
    salary_range: '20K-35K',
  },
  {
    title: '后台开发工程师',
    company: '腾讯',
    description: '负责微信、QQ等核心社交产品后台服务开发，参与高并发分布式系统架构设计，保障亿级用户的服务稳定性和高可用性。',
    skills_required: { 'C++': 0.8, 'Linux': 0.7, '分布式系统': 0.8, 'MySQL': 0.7, '网络编程': 0.7 },
    personality_fit: { '逻辑': 0.9, '执行': 0.8, '细致': 0.8, '探索': 0.6 },
    preference: { city: '深圳', workStyle: '坐班', salary_range: '22K-40K' },
    category: '技术',
    salary_range: '22K-40K',
  },
  {
    title: '游戏客户端开发',
    company: '腾讯',
    description: '参与《王者荣耀》《和平精英》等自研或代理游戏客户端开发，使用Unreal Engine/Unity引擎实现游戏核心玩法和画面表现优化。',
    skills_required: { 'C++': 0.9, 'Unreal Engine': 0.7, 'Unity': 0.6, '图形学': 0.7, '数据结构': 0.8 },
    personality_fit: { '创意': 0.8, '探索': 0.8, '执行': 0.7, '协作': 0.7 },
    preference: { city: '深圳', workStyle: '坐班', salary_range: '25K-45K' },
    category: '技术',
    salary_range: '25K-45K',
  },
  {
    title: '游戏策划',
    company: '腾讯',
    description: '负责腾讯游戏产品的核心玩法设计、数值体系搭建和关卡设计，通过数据分析和用户反馈持续调优游戏体验。',
    skills_required: { '游戏设计': 0.9, '数值设计': 0.7, '数据分析': 0.6, '文案撰写': 0.6, '用户研究': 0.5 },
    personality_fit: { '创意': 0.9, '探索': 0.8, '沟通': 0.7, '逻辑': 0.7 },
    preference: { city: '深圳', workStyle: '坐班', salary_range: '18K-35K' },
    category: '产品',
    salary_range: '18K-35K',
  },
  {
    title: '云计算架构师',
    company: '腾讯',
    description: '负责腾讯云行业解决方案架构设计，为大客户提供上云迁移、混合云部署、微服务改造等技术方案，推动云原生架构落地。',
    skills_required: { '云架构': 0.9, 'Kubernetes': 0.7, '微服务': 0.8, 'Linux': 0.7, '网络': 0.6 },
    personality_fit: { '逻辑': 0.9, '沟通': 0.8, '决策': 0.8, '探索': 0.7 },
    preference: { city: '深圳', workStyle: '混合', salary_range: '30K-55K' },
    category: '技术',
    salary_range: '30K-55K',
  },
  {
    title: '产品经理（微信事业群）',
    company: '腾讯',
    description: '负责微信生态相关产品的规划与迭代，包括小程序平台、支付、搜一搜等核心功能，洞察用户需求推动产品创新。',
    skills_required: { '需求分析': 0.9, '数据驱动': 0.8, '用户研究': 0.7, '项目管理': 0.6, '原型设计': 0.5 },
    personality_fit: { '沟通': 0.9, '探索': 0.9, '决策': 0.8, '执行': 0.7 },
    preference: { city: '广州', workStyle: '坐班', salary_range: '22K-40K' },
    category: '产品',
    salary_range: '22K-40K',
  },
  {
    title: 'AI算法工程师',
    company: '腾讯',
    description: '负责腾讯AI Lab及各业务线大模型/NLP/CV算法研发，推动AI在搜索推荐、内容理解、智能对话等场景的落地应用。',
    skills_required: { 'Python': 0.9, '深度学习': 0.9, 'NLP': 0.7, '数学建模': 0.8, 'PyTorch': 0.8 },
    personality_fit: { '逻辑': 0.9, '探索': 0.9, '细致': 0.8, '独立': 0.7 },
    preference: { city: '深圳', workStyle: '坐班', salary_range: '30K-55K' },
    category: '技术',
    salary_range: '30K-55K',
  },
  {
    title: '安全技术工程师',
    company: '腾讯',
    description: '负责腾讯安全实验室的漏洞挖掘与攻防研究，守护腾讯产品与亿万用户信息安全，参与安全应急响应与威胁情报分析。',
    skills_required: { '网络安全': 0.9, '逆向工程': 0.7, 'Python': 0.7, 'Linux': 0.7, '渗透测试': 0.8 },
    personality_fit: { '逻辑': 0.9, '探索': 0.9, '细致': 0.9, '独立': 0.8 },
    preference: { city: '深圳', workStyle: '坐班', salary_range: '25K-45K' },
    category: '技术',
    salary_range: '25K-45K',
  },
  {
    title: '交互设计师',
    company: '腾讯',
    description: '负责腾讯旗下产品的交互设计，通过用户研究和可用性测试优化操作流程和信息架构，打造流畅易用的产品体验。',
    skills_required: { '交互设计': 0.9, 'Figma': 0.8, '用户研究': 0.7, '原型设计': 0.7, '设计系统': 0.5 },
    personality_fit: { '创意': 0.8, '细致': 0.9, '协作': 0.8, '探索': 0.7 },
    preference: { city: '深圳', workStyle: '混合', salary_range: '18K-30K' },
    category: '设计',
    salary_range: '18K-30K',
  },
  {
    title: '内容运营（腾讯视频）',
    company: '腾讯',
    description: '负责腾讯视频内容运营策略制定与执行，包括影视剧推荐、内容专题策划、用户增长活动等，提升平台用户活跃与留存。',
    skills_required: { '内容策划': 0.9, '数据分析': 0.6, '文案撰写': 0.8, '活动策划': 0.7, '社群运营': 0.5 },
    personality_fit: { '创意': 0.9, '沟通': 0.8, '执行': 0.7, '探索': 0.8 },
    preference: { city: '深圳', workStyle: '混合', salary_range: '12K-22K' },
    category: '运营',
    salary_range: '12K-22K',
  },
  {
    title: '测试开发工程师',
    company: '腾讯',
    description: '负责腾讯核心产品的质量保障工作，包括自动化测试框架开发、性能测试、持续集成流水线建设，确保产品质量与交付效率。',
    skills_required: { 'Python': 0.7, '自动化测试': 0.8, 'Linux': 0.6, 'CI/CD': 0.6, '接口测试': 0.7 },
    personality_fit: { '细致': 0.9, '逻辑': 0.8, '执行': 0.8, '协作': 0.7 },
    preference: { city: '深圳', workStyle: '坐班', salary_range: '18K-32K' },
    category: '技术',
    salary_range: '18K-32K',
  },
  {
    title: '商业分析师',
    company: '腾讯',
    description: '负责腾讯广告及商业化业务的数据分析与策略研究，通过商业洞察驱动营收增长，为业务决策提供数据支撑。',
    skills_required: { '数据分析': 0.9, 'SQL': 0.8, '商业洞察': 0.7, 'Excel': 0.7, 'Python': 0.5 },
    personality_fit: { '逻辑': 0.9, '沟通': 0.8, '决策': 0.8, '细致': 0.7 },
    preference: { city: '深圳', workStyle: '坐班', salary_range: '20K-35K' },
    category: '数据',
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

export async function POST(request: Request) {
  try {
    const client = getSupabaseClient();
    const body = await request.json().catch(() => ({}));
    const forceReset = body.force === true;

    if (forceReset) {
      // Delete all existing data and re-seed
      await client.from('job_profiles').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    } else {
      // Check if data already exists
      const { data: existing } = await client
        .from('job_profiles')
        .select('id')
        .limit(1);

      if (existing && existing.length > 0) {
        return NextResponse.json({
          success: true,
          message: '岗位数据已存在，跳过初始化（传 force: true 可强制重置）',
          count: existing.length,
        });
      }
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
