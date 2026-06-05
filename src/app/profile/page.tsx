'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, ArrowRight, Sparkles, User, Brain, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/header';
import { useAppStore, SkillItem, PersonalityItem } from '@/lib/store';

// 预设技能池 - 分类组织
const SKILL_CATEGORIES: { label: string; skills: string[] }[] = [
  { label: '开发语言', skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'Shell', 'SQL'] },
  { label: '前端技术', skills: ['React', 'Vue', 'CSS', 'Node.js', 'HTML5', 'Webpack', 'Next.js'] },
  { label: '后端技术', skills: ['MySQL', 'Redis', '分布式系统', 'Linux', 'DevOps', '数据库', 'Docker'] },
  { label: '设计能力', skills: ['UI设计', 'Figma', 'Sketch', '设计系统', '交互设计', '原型设计'] },
  { label: '数据能力', skills: ['数据分析', '机器学习', '深度学习', '数据可视化', '统计学', '数学建模', 'Excel'] },
  { label: '产品运营', skills: ['项目管理', '需求分析', '用户研究', '文案撰写', '内容策划', '数字营销', '市场分析', '品牌管理', '社群运营', '活动策划'] },
  { label: '通用能力', skills: ['沟通技巧', '招聘管理', '劳动法', '组织发展', '协作'] },
];

// 性格维度
const PERSONALITY_DIMS = [
  '执行', '探索', '沟通', '创意', '细致', '逻辑',
  '决策', '独立', '协作', '领导力', '抗压', '学习',
];

// 工作风格选项
const WORK_STYLES = ['远程', '混合', '适中', '坐班'];

// 城市选项
const CITIES = ['北京', '上海', '深圳', '杭州', '广州', '成都', '南京', '武汉'];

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

  const allPoolSkills = SKILL_CATEGORIES.flatMap((c) => c.skills);

  const filteredSkills = newSkill.trim()
    ? allPoolSkills.filter(
        (s) => !skills.find((sk) => sk.name === s) && s.toLowerCase().includes(newSkill.toLowerCase())
      )
    : [];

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

  const hasMinData = skills.length > 0;

  // Profile completeness calculation
  const completeness = (() => {
    let score = 0;
    if (userName) score += 20;
    if (skills.length >= 3) score += 30;
    else if (skills.length > 0) score += 15;
    if (personality.length >= 2) score += 20;
    else if (personality.length > 0) score += 10;
    if (preference.city) score += 15;
    if (preference.workStyle) score += 15;
    return score;
  })();

  return (
    <div className="min-h-screen bg-background">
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
                className={`flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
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
                {/* Add Skill Search */}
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

                    {/* Search results */}
                    {filteredSkills.length > 0 && (
                      <div className="mb-4 flex flex-wrap gap-2 p-3 rounded-lg bg-muted/50">
                        {filteredSkills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="outline"
                            className="cursor-pointer transition-colors hover:bg-primary/10 hover:text-primary"
                            onClick={() => { handleAddSkill(skill); setNewSkill(''); }}
                          >
                            <Plus className="mr-1 h-3 w-3" />
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    )}

                    {/* Categorized skill pool */}
                    <div className="space-y-2">
                      {SKILL_CATEGORIES.map((cat) => {
                        const available = cat.skills.filter((s) => !skills.find((sk) => sk.name === s));
                        if (available.length === 0 && expandedCategory !== cat.label) return null;
                        return (
                          <div key={cat.label}>
                            <button
                              onClick={() => setExpandedCategory(expandedCategory === cat.label ? null : cat.label)}
                              className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-sm font-medium hover:bg-muted/50"
                            >
                              <span>{cat.label}</span>
                              <span className="text-xs text-muted-foreground">{available.length} 项可添加</span>
                            </button>
                            {(expandedCategory === cat.label || (available.length > 0 && available.length <= 4)) && available.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 px-2 pb-2">
                                {available.map((skill) => (
                                  <Badge
                                    key={skill}
                                    variant="outline"
                                    className="cursor-pointer text-xs transition-colors hover:bg-primary/10 hover:text-primary"
                                    onClick={() => handleAddSkill(skill)}
                                  >
                                    <Plus className="mr-1 h-2.5 w-2.5" />
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Skill List with Sliders */}
                {skills.length > 0 ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-muted-foreground">已添加技能 ({skills.length})</h3>
                      {skills.length > 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-xs text-destructive hover:text-destructive"
                          onClick={() => {
                            skills.forEach((s) => removeSkill(s.name));
                          }}
                        >
                          全部清除
                        </Button>
                      )}
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {skills.map((skill, index) => (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.03 }}
                        >
                          <Card>
                            <CardContent className="pt-4 pb-4">
                              <div className="mb-2 flex items-center justify-between">
                                <span className="font-medium text-sm">{skill.name}</span>
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-sm text-primary">
                                    {Math.round(skill.level * 100)}%
                                  </span>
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
                      <Sparkles className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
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
                    <div className="flex flex-wrap gap-2">
                      {PERSONALITY_DIMS.filter(
                        (d) => !personality.find((p) => p.name === d)
                      ).map((dim) => (
                        <Badge
                          key={dim}
                          variant="outline"
                          className="cursor-pointer transition-colors hover:bg-primary/10 hover:text-primary"
                          onClick={() => addPersonality({ name: dim, level: 0.5 })}
                        >
                          <Plus className="mr-1 h-3 w-3" />
                          {dim}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {personality.length > 0 ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {personality.map((pItem, index) => (
                      <motion.div
                        key={pItem.name}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Card>
                          <CardContent className="pt-4 pb-4">
                            <div className="mb-2 flex items-center justify-between">
                              <span className="font-medium text-sm">{pItem.name}</span>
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
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <Brain className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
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
                          <Badge
                            key={city}
                            variant={preference.city === city ? 'default' : 'outline'}
                            className="cursor-pointer px-3 py-1.5 transition-colors"
                            onClick={() => setPreference({ city: preference.city === city ? '' : city })}
                          >
                            {city}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-3 block text-sm font-medium">工作风格</label>
                      <div className="flex gap-2">
                        {WORK_STYLES.map((style) => (
                          <Badge
                            key={style}
                            variant={preference.workStyle === style ? 'default' : 'outline'}
                            className="cursor-pointer px-3 py-1.5 transition-colors"
                            onClick={() => setPreference({ workStyle: style })}
                          >
                            {style}
                          </Badge>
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
                        <span className="font-mono text-sm font-medium text-primary w-20 text-right">
                          {preference.salaryMin}K/月
                        </span>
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
