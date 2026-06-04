'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Plus, X, ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { useAppStore, SkillItem, PersonalityItem } from '@/lib/store';

// 预设技能池
const SKILL_POOL = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'React', 'Vue',
  'Node.js', 'UI设计', 'Figma', 'Sketch', 'CSS', 'SQL', 'MySQL',
  'Redis', '数据分析', '机器学习', '深度学习', 'Excel', '项目管理',
  '需求分析', '用户研究', '文案撰写', '内容策划', '数字营销',
  '市场分析', '品牌管理', '沟通技巧', '招聘管理', '设计系统',
  '交互设计', '原型设计', '社群运营', '活动策划', '数据可视化',
  '统计学', '数学建模', '分布式系统', 'Linux', 'DevOps',
  '数据库', '劳动法', '组织发展', '协作', 'Shell',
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
  const [showSkillPool, setShowSkillPool] = useState(false);
  const [activeTab, setActiveTab] = useState<'skills' | 'personality' | 'preference'>('skills');

  const filteredSkillPool = SKILL_POOL.filter(
    (s) => !skills.find((sk) => sk.name === s) && s.toLowerCase().includes(newSkill.toLowerCase())
  );

  const handleAddSkill = (name: string) => {
    addSkill({ name, level: 0.5 });
    setNewSkill('');
  };

  const handleAddCustomSkill = () => {
    if (newSkill.trim() && !skills.find((s) => s.name === newSkill.trim())) {
      addSkill({ name: newSkill.trim(), level: 0.5 });
      setNewSkill('');
    }
  };

  const hasMinData = skills.length > 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/60">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Target className="h-4 w-4" />
            </div>
            <span className="text-lg font-semibold tracking-tight">Offer捕手</span>
          </Link>
          <Link href={hasMinData ? '/jobs' : '#'}>
            <Button disabled={!hasMinData} className="gap-2">
              浏览岗位 <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="mb-2 text-2xl font-bold tracking-tight">构建你的能力画像</h1>
          <p className="mb-8 text-muted-foreground">
            添加你的技能和熟练度，定义性格维度，设定求职偏好
          </p>

          {/* Name Input */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <label className="mb-2 block text-sm font-medium">你的名字</label>
              <Input
                placeholder="输入你的名字"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="max-w-sm"
              />
            </CardContent>
          </Card>

          {/* Tabs */}
          <div className="mb-6 flex gap-1 rounded-lg border border-border/60 bg-muted/30 p-1">
            {[
              { key: 'skills' as const, label: '技能' },
              { key: 'personality' as const, label: '性格' },
              { key: 'preference' as const, label: '偏好' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === tab.key
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.label}
                {tab.key === 'skills' && skills.length > 0 && (
                  <Badge variant="secondary" className="ml-2 text-xs">{skills.length}</Badge>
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
                {/* Add Skill */}
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle className="text-base">添加技能</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4 flex gap-2">
                      <Input
                        placeholder="搜索或输入自定义技能"
                        value={newSkill}
                        onChange={(e) => {
                          setNewSkill(e.target.value);
                          setShowSkillPool(true);
                        }}
                        onFocus={() => setShowSkillPool(true)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddCustomSkill()}
                        className="flex-1"
                      />
                      <Button onClick={handleAddCustomSkill} size="icon" variant="outline">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>

                    {showSkillPool && filteredSkillPool.length > 0 && (
                      <div className="relative">
                        <div className="absolute right-0 top-0 z-10">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowSkillPool(false)}
                            className="h-6 w-6 p-0"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {filteredSkillPool.map((skill) => (
                            <Badge
                              key={skill}
                              variant="outline"
                              className="cursor-pointer transition-colors hover:bg-primary/10 hover:text-primary"
                              onClick={() => handleAddSkill(skill)}
                            >
                              <Plus className="mr-1 h-3 w-3" />
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Skill List with Sliders */}
                {skills.length > 0 ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {skills.map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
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
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="py-12 text-center">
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
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4 text-sm text-muted-foreground">
                      点击添加性格维度，拖动滑块设定强度
                    </p>
                    <div className="mb-4 flex flex-wrap gap-2">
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
                  <div className="grid gap-4 sm:grid-cols-2">
                    {personality.map((item, index) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Card>
                          <CardContent className="pt-4 pb-4">
                            <div className="mb-2 flex items-center justify-between">
                              <span className="font-medium text-sm">{item.name}</span>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-sm text-primary">
                                  {Math.round(item.level * 100)}%
                                </span>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removePersonality(item.name)}
                                  className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                            <Slider
                              value={[item.level * 100]}
                              onValueChange={([val]) => updatePersonalityLevel(item.name, val / 100)}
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
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <label className="mb-2 block text-sm font-medium">意向城市</label>
                      <div className="flex flex-wrap gap-2">
                        {CITIES.map((city) => (
                          <Badge
                            key={city}
                            variant={preference.city === city ? 'default' : 'outline'}
                            className="cursor-pointer transition-colors"
                            onClick={() => setPreference({ city })}
                          >
                            {city}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium">工作风格</label>
                      <div className="flex gap-2">
                        {WORK_STYLES.map((style) => (
                          <Badge
                            key={style}
                            variant={preference.workStyle === style ? 'default' : 'outline'}
                            className="cursor-pointer transition-colors"
                            onClick={() => setPreference({ workStyle: style })}
                          >
                            {style}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium">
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
                        <span className="font-mono text-sm text-primary w-16 text-right">
                          {preference.salaryMin}K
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
