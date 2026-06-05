'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, ArrowRight, Sparkles, User, Brain, Settings, Wand2 } from 'lucide-react';
import { Confetti } from '@/components/confetti';
import { PenguinLoader } from '@/components/penguin-loader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Header } from '@/components/header';
import { useAppStore, type SkillItem, type PersonalityItem } from '@/lib/store';

// 丰富的技能池 - 扩展分类
const SKILL_CATEGORIES: { label: string; icon: string; skills: string[] }[] = [
  {
    label: '开发语言',
    icon: '💻',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'Go', 'Rust', 'Shell', 'SQL', 'Kotlin', 'Swift', 'PHP', 'Ruby', 'C#', 'Scala'],
  },
  {
    label: '前端技术',
    icon: '🎨',
    skills: ['React', 'Vue', 'Angular', 'CSS', 'Sass', 'HTML5', 'Webpack', 'Vite', 'Next.js', 'Nuxt.js', 'Tailwind CSS', '小程序开发', 'Electron', 'React Native', 'Flutter'],
  },
  {
    label: '后端技术',
    icon: '⚙️',
    skills: ['Node.js', 'Spring Boot', 'Django', 'Flask', 'Express', 'NestJS', 'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch', 'GraphQL', 'RESTful API', '微服务', 'Kubernetes'],
  },
  {
    label: '基础设施',
    icon: '🏗️',
    skills: ['Docker', 'CI/CD', 'Linux', 'Nginx', 'AWS', 'Azure', 'GCP', 'Terraform', 'DevOps', '监控运维', '网络安全', '分布式系统'],
  },
  {
    label: '设计能力',
    icon: '✏️',
    skills: ['UI设计', 'UX设计', 'Figma', 'Sketch', 'Photoshop', 'Illustrator', '设计系统', '交互设计', '原型设计', '动效设计', '品牌设计', '信息架构'],
  },
  {
    label: '数据能力',
    icon: '📊',
    skills: ['数据分析', '机器学习', '深度学习', '数据可视化', '统计学', '数学建模', 'Excel', 'Tableau', 'Power BI', 'NLP', '计算机视觉', 'A/B测试'],
  },
  {
    label: '产品运营',
    icon: '📱',
    skills: ['项目管理', '需求分析', '用户研究', '文案撰写', '内容策划', '数字营销', '市场分析', '品牌管理', '社群运营', '活动策划', 'SEO/SEM', '增长黑客'],
  },
  {
    label: '商业管理',
    icon: '💼',
    skills: ['战略规划', '财务分析', '商业模式', '投资分析', '风险管理', '供应链管理', '客户关系管理', '商务谈判', '团队管理'],
  },
  {
    label: '人文素养',
    icon: '📚',
    skills: ['跨文化沟通', '外语能力', '写作能力', '演讲能力', '批判性思维', '心理学', '社会学', '哲学思辨', '创意写作'],
  },
  {
    label: '通用能力',
    icon: '🌟',
    skills: ['沟通技巧', '时间管理', '问题解决', '招聘管理', '劳动法', '组织发展', '协作', '自驱力', '适应力', '复盘总结'],
  },
];

// 性格维度 - 扩展
const PERSONALITY_DIMS = [
  { name: '执行', emoji: '⚡', desc: '高效落地，结果导向' },
  { name: '探索', emoji: '🔍', desc: '好奇心强，喜欢尝试新事物' },
  { name: '沟通', emoji: '💬', desc: '善于表达和倾听' },
  { name: '创意', emoji: '💡', desc: '思维活跃，善于创新' },
  { name: '细致', emoji: '🔬', desc: '注重细节，追求精确' },
  { name: '逻辑', emoji: '🧠', desc: '思维严密，推理清晰' },
  { name: '决策', emoji: '⚖️', desc: '果断决策，敢于承担' },
  { name: '独立', emoji: '🦅', desc: '自主性强，独立思考' },
  { name: '协作', emoji: '🤝', desc: '团队精神，善于配合' },
  { name: '领导力', emoji: '👑', desc: '带领团队，推动目标' },
  { name: '抗压', emoji: '💪', desc: '面对压力保持稳定' },
  { name: '学习', emoji: '📖', desc: '快速学习，持续成长' },
  { name: '同理心', emoji: '❤️', desc: '理解他人，换位思考' },
  { name: '坚韧', emoji: '🏔️', desc: '持之以恒，不轻言放弃' },
  { name: '灵活', emoji: '🌊', desc: '适应变化，灵活变通' },
  { name: '责任感', emoji: '🎯', desc: '认真负责，信守承诺' },
];

// 工作风格选项
const WORK_STYLES = ['远程', '混合', '适中', '坐班'];

// 城市选项 - 扩展
const CITIES = ['北京', '上海', '深圳', '杭州', '广州', '成都', '南京', '武汉', '苏州', '西安', '长沙', '厦门', '青岛', '大连', '海外'];

// 行业选项
const INDUSTRIES = ['互联网', '金融', '教育', '医疗健康', '电商', '游戏', '人工智能', '新能源', '制造业', '咨询', '媒体', '房地产', '物流', '其他'];

// 公司规模偏好
const COMPANY_SIZES = ['初创(1-50人)', '中小型(50-500人)', '中大型(500-5000人)', '大型(5000人+)'];

export default function ProfilePage() {
  const {
    userName, setUserName,
    skills, addSkill, removeSkill, updateSkillLevel,
    personality, addPersonality, removePersonality, updatePersonalityLevel,
    preference, setPreference,
  } = useAppStore();

  const [newSkill, setNewSkill] = useState('');
  const [expandedCategory, setExpandedCategory] = useState<string | null>('开发语言');
  const [activeTab, setActiveTab] = useState<'skills' | 'personality' | 'preference'>('skills');

  // 智能打标
  const [smartInput, setSmartInput] = useState('');
  const [smartLoading, setSmartLoading] = useState(false);
  const [smartResult, setSmartResult] = useState<{
    skills: string[];
    personality: string[];
    preference: Record<string, string>;
    reasoning: string;
  } | null>(null);

  const allPoolSkills = useMemo(() => SKILL_CATEGORIES.flatMap((c) => c.skills), []);

  const filteredSkills = useMemo(() => {
    if (!newSkill.trim()) return [];
    return allPoolSkills.filter(
      (s) => !skills.find((sk) => sk.name === s) && s.toLowerCase().includes(newSkill.toLowerCase())
    );
  }, [newSkill, allPoolSkills, skills]);

  const handleAddSkill = (name: string) => {
    addSkill({ name, level: 0.5 });
  };

  const handleAddCustomSkill = () => {
    const trimmed = newSkill.trim();
    if (trimmed && !skills.find((s) => s.name === trimmed)) {
      addSkill({ name: trimmed, level: 0.5 });
      setNewSkill('');
    }
  };

  const handleSmartTag = async () => {
    if (!smartInput.trim()) return;
    setSmartLoading(true);
    setSmartResult(null);
    try {
      const res = await fetch('/api/smart-tags', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: smartInput,
          existingSkills: skills.map((s) => s.name),
          existingPersonality: personality.map((p) => p.name),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSmartResult(data.data);
      }
    } catch {
      // ignore
    } finally {
      setSmartLoading(false);
    }
  };

  const handleApplySmartTags = () => {
    if (!smartResult) return;
    smartResult.skills.forEach((s: string) => {
      if (!skills.find((sk) => sk.name === s)) {
        addSkill({ name: s, level: 0.5 });
      }
    });
    smartResult.personality.forEach((p: string) => {
      if (!personality.find((pi) => pi.name === p)) {
        addPersonality({ name: p, level: 0.5 });
      }
    });
    if (smartResult.preference?.city) {
      setPreference({ city: smartResult.preference.city });
    }
    if (smartResult.preference?.workStyle) {
      setPreference({ workStyle: smartResult.preference.workStyle });
    }
    if (smartResult.preference?.industry) {
      setPreference({ industry: smartResult.preference.industry });
    }
    setSmartResult(null);
    setSmartInput('');
  };

  const hasMinData = skills.length > 0;

  const completeness = useMemo(() => {
    let score = 0;
    if (userName) score += 15;
    if (skills.length >= 3) score += 25;
    else if (skills.length > 0) score += 12;
    if (personality.length >= 3) score += 20;
    else if (personality.length > 0) score += 10;
    if (preference.city) score += 10;
    if (preference.workStyle) score += 10;
    if (preference.industry) score += 10;
    if (preference.salaryMin > 0) score += 10;
    return score;
  }, [userName, skills.length, personality.length, preference]);

  return (
    <div className="min-h-screen bg-background">
      <Confetti active={completeness === 100} duration={3000} />
      <Header />

      <main className="mx-auto max-w-4xl px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-6 flex items-start justify-between">
            <div>
              <h1 className="mb-1 text-2xl font-bold tracking-tight">构建你的能力画像</h1>
              <p className="text-muted-foreground">
                添加你的技能和熟练度，定义性格维度，设定求职偏好
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-3">
              <Link href="/resume">
                <Button variant="outline" className="gap-2">
                  <Sparkles className="h-4 w-4" />
                  从简历导入
                </Button>
              </Link>
              <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-muted/30 px-3 py-2">
                <span className="text-xs text-muted-foreground">完成度</span>
                <span className="font-mono text-sm font-bold text-primary">{completeness}%</span>
              </div>
              <Link href={hasMinData ? '/jobs' : '#'}>
                <Button disabled={!hasMinData} className="gap-2">
                  浏览岗位 <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* 智能打标卡 */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="mb-6 border-primary/20 bg-primary/5">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Wand2 className="h-5 w-5 text-primary" />
                  AI 智能打标
                </CardTitle>
                <CardDescription>描述你的经历、兴趣或擅长的事，AI自动推荐技能和性格标签</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Textarea
                    placeholder="比如：我喜欢研究新技术，经常做side project，擅长团队沟通，对产品设计有感觉..."
                    value={smartInput}
                    onChange={(e) => setSmartInput(e.target.value)}
                    className="min-h-[60px] flex-1 resize-none bg-background"
                  />
                  <Button
                    onClick={handleSmartTag}
                    disabled={smartLoading || !smartInput.trim()}
                    className="shrink-0 self-end gap-2"
                  >
                    {smartLoading ? <PenguinLoader context="smart-tags" size="sm" inline /> : <Wand2 className="h-4 w-4" />}
                    智能推荐
                  </Button>
                </div>
                {smartResult && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-4 rounded-lg border border-border/60 bg-background p-4"
                  >
                    {smartResult.reasoning && (
                      <p className="mb-3 text-sm text-muted-foreground">{smartResult.reasoning}</p>
                    )}
                    {smartResult.skills.length > 0 && (
                      <div className="mb-3">
                        <span className="text-xs font-medium text-muted-foreground">推荐技能</span>
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          {smartResult.skills.map((s) => (
                            <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    {smartResult.personality.length > 0 && (
                      <div className="mb-3">
                        <span className="text-xs font-medium text-muted-foreground">推荐性格</span>
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          {smartResult.personality.map((p) => (
                            <Badge key={p} variant="secondary" className="text-xs">{p}</Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="flex gap-2">
                      <Button size="sm" onClick={handleApplySmartTags} className="gap-1">
                        <Plus className="h-3 w-3" />
                        一键添加全部
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setSmartResult(null)}>
                        忽略
                      </Button>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Name Input */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-primary shrink-0" />
                <div className="flex-1">
                  <label className="mb-1 block text-sm font-medium">你的名字</label>
                  <Input
                    placeholder="输入你的名字"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="max-w-sm"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <div className="mb-6 flex gap-1 rounded-lg border border-border/60 bg-muted/30 p-1">
            {[
              { key: 'skills' as const, label: '技能', icon: Sparkles, count: skills.length },
              { key: 'personality' as const, label: '性格', icon: Brain, count: personality.length },
              { key: 'preference' as const, label: '偏好', icon: Settings, count: 0 },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-all ${
                  activeTab === tab.key
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
                {tab.count > 0 && (
                  <Badge variant="secondary" className="text-xs ml-0.5">{tab.count}</Badge>
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'skills' && (
              <motion.div
                key="skills"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="mb-6">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">添加技能</CardTitle>
                    <CardDescription>从技能池选择或自定义添加，拖动滑块设定熟练度</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4 flex gap-2">
                      <Input
                        placeholder="搜索技能名称..."
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddCustomSkill()}
                        className="flex-1"
                      />
                      <Button onClick={handleAddCustomSkill} size="icon" variant="outline" disabled={!newSkill.trim()}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>

                    {filteredSkills.length > 0 && (
                      <div className="mb-4 flex flex-wrap gap-2 p-3 rounded-lg bg-muted/50">
                        {filteredSkills.map((skill) => (
                          <motion.div
                            key={skill}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Badge
                              variant="outline"
                              className="cursor-pointer transition-colors hover:bg-primary/10 hover:text-primary"
                              onClick={() => { handleAddSkill(skill); setNewSkill(''); }}
                            >
                              <Plus className="mr-1 h-3 w-3" />
                              {skill}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    )}

                    <div className="space-y-2">
                      {SKILL_CATEGORIES.map((cat) => {
                        const available = cat.skills.filter((s) => !skills.find((sk) => sk.name === s));
                        if (available.length === 0 && expandedCategory !== cat.label) return null;
                        return (
                          <div key={cat.label}>
                            <button
                              onClick={() => setExpandedCategory(expandedCategory === cat.label ? null : cat.label)}
                              className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-sm font-medium hover:bg-muted/50 transition-colors"
                            >
                              <span className="flex items-center gap-1.5">
                                <span>{cat.icon}</span>
                                {cat.label}
                              </span>
                              <span className="text-xs text-muted-foreground">{available.length} 项可添加</span>
                            </button>
                            <AnimatePresence>
                              {(expandedCategory === cat.label || (available.length > 0 && available.length <= 4)) && available.length > 0 && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="flex flex-wrap gap-1.5 px-2 pb-2">
                                    {available.map((skill) => (
                                      <motion.div
                                        key={skill}
                                        whileHover={{ scale: 1.08 }}
                                        whileTap={{ scale: 0.92 }}
                                      >
                                        <Badge
                                          variant="outline"
                                          className="cursor-pointer text-xs transition-colors hover:bg-primary/10 hover:text-primary"
                                          onClick={() => handleAddSkill(skill)}
                                        >
                                          <Plus className="mr-1 h-2.5 w-2.5" />
                                          {skill}
                                        </Badge>
                                      </motion.div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                {skills.length > 0 ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-muted-foreground">已添加技能 ({skills.length})</h3>
                      {skills.length > 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-xs text-destructive hover:text-destructive"
                          onClick={() => skills.forEach((s) => removeSkill(s.name))}
                        >
                          全部清除
                        </Button>
                      )}
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {skills.map((skill, index) => (
                        <motion.div
                          key={skill.name}
                          layout
                          initial={{ opacity: 0, scale: 0.9, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.9, y: -10 }}
                          transition={{ delay: index * 0.03, type: 'spring', stiffness: 300, damping: 25 }}
                          whileHover={{ y: -2, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                        >
                          <Card className="transition-shadow">
                            <CardContent className="pt-4 pb-4">
                              <div className="mb-2 flex items-center justify-between">
                                <span className="font-medium text-sm">{skill.name}</span>
                                <div className="flex items-center gap-2">
                                  <motion.span
                                    key={Math.round(skill.level * 100)}
                                    initial={{ scale: 1.3, color: 'var(--primary)' }}
                                    animate={{ scale: 1 }}
                                    className="font-mono text-sm text-primary"
                                  >
                                    {Math.round(skill.level * 100)}%
                                  </motion.span>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeSkill(skill.name)}
                                    className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                                  >
                                    <X className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                              <Slider
                                value={[skill.level * 100]}
                                onValueChange={([val]) => updateSkillLevel(skill.name, val / 100)}
                                min={0}
                                max={100}
                                step={5}
                                className="w-full"
                              />
                              <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
                                <span>入门</span>
                                <span>熟练</span>
                                <span>精通</span>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                      >
                        <Sparkles className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
                      </motion.div>
                      <p className="text-muted-foreground">还没有添加技能，从上方技能池选择或自定义添加</p>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            )}

            {activeTab === 'personality' && (
              <motion.div
                key="personality"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle className="text-base">性格维度</CardTitle>
                    <CardDescription>点击添加性格维度，拖动滑块设定强度</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {PERSONALITY_DIMS.filter(
                        (d) => !personality.find((p) => p.name === d.name)
                      ).map((dim) => (
                        <motion.div
                          key={dim.name}
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Badge
                            variant="outline"
                            className="cursor-pointer transition-all hover:bg-primary/10 hover:text-primary w-full py-2 justify-center gap-1"
                            onClick={() => addPersonality({ name: dim.name, level: 0.5 })}
                          >
                            <span>{dim.emoji}</span>
                            {dim.name}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {personality.length > 0 ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {personality.map((pItem, index) => {
                      const dim = PERSONALITY_DIMS.find((d) => d.name === pItem.name);
                      return (
                        <motion.div
                          key={pItem.name}
                          layout
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ delay: index * 0.05, type: 'spring', stiffness: 300, damping: 25 }}
                          whileHover={{ y: -2, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                        >
                          <Card className="transition-shadow">
                            <CardContent className="pt-4 pb-4">
                              <div className="mb-1 flex items-center justify-between">
                                <span className="font-medium text-sm flex items-center gap-1.5">
                                  {dim?.emoji && <span>{dim.emoji}</span>}
                                  {pItem.name}
                                </span>
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-sm text-primary">
                                    {Math.round(pItem.level * 100)}%
                                  </span>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removePersonality(pItem.name)}
                                    className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                                  >
                                    <X className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                              {dim?.desc && (
                                <p className="mb-2 text-xs text-muted-foreground">{dim.desc}</p>
                              )}
                              <Slider
                                value={[pItem.level * 100]}
                                onValueChange={([val]) => updatePersonalityLevel(pItem.name, val / 100)}
                                min={0}
                                max={100}
                                step={5}
                                className="w-full"
                              />
                            </CardContent>
                          </Card>
                        </motion.div>
                      );
                    })}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <motion.div
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                      >
                        <Brain className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
                      </motion.div>
                      <p className="text-muted-foreground">还没有添加性格维度，从上方选择</p>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            )}

            {activeTab === 'preference' && (
              <motion.div
                key="preference"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">求职偏好</CardTitle>
                    <CardDescription>设定你的求职目标，影响偏好匹配得分</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <div>
                      <label className="mb-3 block text-sm font-medium">意向城市</label>
                      <div className="flex flex-wrap gap-2">
                        {CITIES.map((city) => (
                          <motion.div key={city} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}>
                            <Badge
                              variant={preference.city === city ? 'default' : 'outline'}
                              className="cursor-pointer px-3 py-1.5 transition-all"
                              onClick={() => setPreference({ city: preference.city === city ? '' : city })}
                            >
                              {city}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-3 block text-sm font-medium">工作风格</label>
                      <div className="flex gap-2">
                        {WORK_STYLES.map((style) => (
                          <motion.div key={style} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}>
                            <Badge
                              variant={preference.workStyle === style ? 'default' : 'outline'}
                              className="cursor-pointer px-3 py-1.5 transition-all"
                              onClick={() => setPreference({ workStyle: style })}
                            >
                              {style}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-3 block text-sm font-medium">意向行业</label>
                      <div className="flex flex-wrap gap-2">
                        {INDUSTRIES.map((ind) => (
                          <motion.div key={ind} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Badge
                              variant={preference.industry === ind ? 'default' : 'outline'}
                              className="cursor-pointer px-3 py-1.5 transition-all"
                              onClick={() => setPreference({ industry: preference.industry === ind ? '' : ind })}
                            >
                              {ind}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-3 block text-sm font-medium">公司规模偏好</label>
                      <div className="flex flex-wrap gap-2">
                        {COMPANY_SIZES.map((size) => (
                          <motion.div key={size} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Badge
                              variant={preference.companySize === size ? 'default' : 'outline'}
                              className="cursor-pointer px-3 py-1.5 transition-all"
                              onClick={() => setPreference({ companySize: preference.companySize === size ? '' : size })}
                            >
                              {size}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-3 block text-sm font-medium">
                        最低薪资期望（K/月）
                      </label>
                      <div className="flex items-center gap-4">
                        <Slider
                          value={[preference.salaryMin]}
                          onValueChange={([val]) => setPreference({ salaryMin: val })}
                          min={0}
                          max={50}
                          step={1}
                          className="max-w-xs flex-1"
                        />
                        <motion.span
                          key={preference.salaryMin}
                          initial={{ scale: 1.2 }}
                          animate={{ scale: 1 }}
                          className="font-mono text-sm font-medium text-primary w-20 text-right"
                        >
                          {preference.salaryMin}K/月
                        </motion.span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>
    </div>
  );
}
