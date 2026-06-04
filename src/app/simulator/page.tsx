'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Target, ArrowLeft, ArrowRight, Plus, X, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAppStore, JobProfile, SkillItem } from '@/lib/store';
import { calculateMatch, analyzeGaps, generateSuggestions, generatePath } from '@/lib/matching';

const EXTRA_SKILLS = [
  'Figma', 'Sketch', '设计系统', '交互设计', '原型设计',
  '项目管理', 'DevOps', 'Redis', '分布式系统', 'Shell',
  '统计学', '数据可视化', '数学建模', 'C++', '深度学习',
  '机器学习', '劳动法', '组织发展', '招聘管理', '品牌管理',
];

export default function SimulatorPage() {
  const [jobs, setJobs] = useState<JobProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJobId, setSelectedJobId] = useState<string>('');
  const [simSkills, setSimSkills] = useState<SkillItem[]>([]);
  const [newSkill, setNewSkill] = useState('');

  const { skills, personality, preference } = useAppStore();

  const fetchJobs = useCallback(async () => {
    try {
      const res = await fetch('/api/jobs');
      const json = await res.json();
      if (json.success) {
        setJobs(json.data);
        if (json.data.length === 0) {
          await fetch('/api/seed', { method: 'POST' });
          const retryRes = await fetch('/api/jobs');
          const retryJson = await retryRes.json();
          if (retryJson.success) setJobs(retryJson.data);
        }
      }
    } catch (err) {
      console.error('Failed to fetch jobs:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  // Initialize sim skills from user profile
  useEffect(() => {
    setSimSkills([...skills]);
  }, [skills]);

  const selectedJob = jobs.find((j) => j.id === selectedJobId);

  const userSkills = Object.fromEntries(skills.map((s) => [s.name, s.level]));
  const userPersonality = Object.fromEntries(personality.map((p) => [p.name, p.level]));

  const simSkillsMap = Object.fromEntries(simSkills.map((s) => [s.name, s.level]));

  // Original match score
  const originalMatch = useMemo(() => {
    if (!selectedJob || Object.keys(userSkills).length === 0) return null;
    return calculateMatch(
      userSkills,
      userPersonality,
      preference,
      selectedJob.skills_required,
      selectedJob.personality_fit,
      selectedJob.preference
    );
  }, [selectedJob, userSkills, userPersonality, preference]);

  // Simulated match score
  const simMatch = useMemo(() => {
    if (!selectedJob || Object.keys(simSkillsMap).length === 0) return null;
    return calculateMatch(
      simSkillsMap,
      userPersonality,
      preference,
      selectedJob.skills_required,
      selectedJob.personality_fit,
      selectedJob.preference
    );
  }, [selectedJob, simSkillsMap, userPersonality, preference]);

  const simGaps = useMemo(() => {
    if (!selectedJob) return [];
    return analyzeGaps(simSkillsMap, selectedJob.skills_required);
  }, [selectedJob, simSkillsMap]);

  const simSuggestions = useMemo(() => {
    if (!selectedJob) return [];
    return generateSuggestions(simSkillsMap, selectedJob.skills_required, userPersonality, selectedJob.personality_fit);
  }, [selectedJob, simSkillsMap, userPersonality]);

  const growthPath = useMemo(() => {
    if (!selectedJob) return [];
    return generatePath(simSkillsMap, selectedJob.skills_required, selectedJob.title);
  }, [selectedJob, simSkillsMap]);

  const scoreDiff = simMatch && originalMatch ? simMatch.score - originalMatch.score : 0;

  const addSimSkill = (name: string) => {
    if (!simSkills.find((s) => s.name === name)) {
      setSimSkills([...simSkills, { name, level: 0.5 }]);
    }
  };

  const removeSimSkill = (name: string) => {
    setSimSkills(simSkills.filter((s) => s.name !== name));
  };

  const updateSimSkillLevel = (name: string, level: number) => {
    setSimSkills(simSkills.map((s) => (s.name === name ? { ...s, level } : s)));
  };

  const availableSkills = EXTRA_SKILLS.filter(
    (s) => !simSkills.find((sk) => sk.name === s) && !skills.find((sk) => sk.name === s)
  );

  const getScoreColor = (score: number): string => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-primary';
    if (score >= 40) return 'text-amber-600';
    return 'text-red-500';
  };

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
          <Link href="/result">
            <Button variant="outline" className="gap-2">
              返回匹配结果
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
          <h1 className="mb-2 text-2xl font-bold tracking-tight">模拟优化</h1>
          <p className="mb-6 text-muted-foreground">
            调整你的技能参数，实时观察匹配度变化，找到最优提升路径
          </p>

          {skills.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="mb-4 text-muted-foreground">请先构建用户画像</p>
                <Link href="/profile">
                  <Button>去构建画像</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <>
              {/* Job Selector */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-base">选择目标岗位</CardTitle>
                  <CardDescription>选择你想优化的岗位，查看模拟效果</CardDescription>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <div className="h-10 w-64 animate-pulse rounded bg-muted" />
                  ) : (
                    <Select value={selectedJobId} onValueChange={setSelectedJobId}>
                      <SelectTrigger className="max-w-sm">
                        <SelectValue placeholder="选择目标岗位" />
                      </SelectTrigger>
                      <SelectContent>
                        {jobs.map((job) => (
                          <SelectItem key={job.id} value={job.id}>
                            {job.title} - {job.company}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </CardContent>
              </Card>

              {selectedJob && (
                <div className="grid gap-6 lg:grid-cols-5">
                  {/* Left: Sim Controls */}
                  <div className="lg:col-span-3 space-y-4">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base">模拟技能调整</CardTitle>
                          <Badge variant="secondary" className="font-mono">
                            {simSkills.length} 个技能
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        {/* Add skill */}
                        <div className="mb-4 flex gap-2">
                          <Input
                            placeholder="添加新技能进行模拟"
                            value={newSkill}
                            onChange={(e) => setNewSkill(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && newSkill.trim()) {
                                addSimSkill(newSkill.trim());
                                setNewSkill('');
                              }
                            }}
                            className="flex-1"
                          />
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => {
                              if (newSkill.trim()) {
                                addSimSkill(newSkill.trim());
                                setNewSkill('');
                              }
                            }}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>

                        {/* Quick add from recommended skills */}
                        {availableSkills.length > 0 && (
                          <div className="mb-4">
                            <p className="mb-2 text-xs text-muted-foreground">推荐添加</p>
                            <div className="flex flex-wrap gap-1.5">
                              {availableSkills.slice(0, 10).map((skill) => (
                                <Badge
                                  key={skill}
                                  variant="outline"
                                  className="cursor-pointer text-xs hover:bg-primary/10 hover:text-primary"
                                  onClick={() => addSimSkill(skill)}
                                >
                                  <Plus className="mr-1 h-2.5 w-2.5" />
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Skill sliders */}
                        <div className="space-y-3">
                          {simSkills.map((skill) => {
                            const isOriginal = skills.find((s) => s.name === skill.name);
                            const originalLevel = isOriginal?.level || 0;
                            const hasChanged = Math.abs(skill.level - originalLevel) > 0.01;
                            const isRequired = selectedJob.skills_required[skill.name] !== undefined;

                            return (
                              <div key={skill.name} className="group">
                                <div className="mb-1 flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-medium">{skill.name}</span>
                                    {isRequired && (
                                      <Badge variant="secondary" className="text-[10px] px-1 py-0">
                                        岗位需要
                                      </Badge>
                                    )}
                                    {!isOriginal && (
                                      <Badge className="text-[10px] px-1 py-0 bg-primary/10 text-primary border-0">
                                        新增
                                      </Badge>
                                    )}
                                    {hasChanged && isOriginal && (
                                      <Badge className="text-[10px] px-1 py-0 bg-amber-100 text-amber-700 border-0">
                                        已修改
                                      </Badge>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-mono text-sm text-primary">
                                      {Math.round(skill.level * 100)}%
                                    </span>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => removeSimSkill(skill.name)}
                                      className="h-5 w-5 p-0 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive"
                                    >
                                      <X className="h-3 w-3" />
                                    </Button>
                                  </div>
                                </div>
                                <Slider
                                  value={[skill.level * 100]}
                                  onValueChange={([val]) => updateSimSkillLevel(skill.name, val / 100)}
                                  min={0}
                                  max={100}
                                  step={5}
                                  className="w-full"
                                />
                              </div>
                            );
                          })}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Right: Match Feedback */}
                  <div className="lg:col-span-2 space-y-4">
                    {/* Score Comparison */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">匹配度变化</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-around">
                          <div className="text-center">
                            <p className="text-xs text-muted-foreground mb-1">原始匹配</p>
                            <p className={`text-3xl font-bold font-mono ${originalMatch ? getScoreColor(originalMatch.score) : 'text-muted-foreground'}`}>
                              {originalMatch?.score ?? '--'}
                            </p>
                          </div>
                          <div className="flex flex-col items-center">
                            <ArrowRight className="h-5 w-5 text-muted-foreground" />
                            {scoreDiff !== 0 && (
                              <Badge
                                variant={scoreDiff > 0 ? 'default' : 'destructive'}
                                className="mt-1 font-mono text-xs"
                              >
                                {scoreDiff > 0 ? '+' : ''}{scoreDiff}
                              </Badge>
                            )}
                          </div>
                          <div className="text-center">
                            <p className="text-xs text-muted-foreground mb-1">模拟匹配</p>
                            <p className={`text-3xl font-bold font-mono ${simMatch ? getScoreColor(simMatch.score) : 'text-muted-foreground'}`}>
                              {simMatch?.score ?? '--'}
                            </p>
                          </div>
                        </div>

                        {simMatch && (
                          <div className="mt-4 space-y-2">
                            <div>
                              <div className="flex justify-between text-xs mb-1">
                                <span className="text-muted-foreground">技能</span>
                                <span className="font-mono">{simMatch.skillScore}%</span>
                              </div>
                              <Progress value={simMatch.skillScore} className="h-2" />
                            </div>
                            <div>
                              <div className="flex justify-between text-xs mb-1">
                                <span className="text-muted-foreground">性格</span>
                                <span className="font-mono">{simMatch.personalityScore}%</span>
                              </div>
                              <Progress value={simMatch.personalityScore} className="h-2" />
                            </div>
                            <div>
                              <div className="flex justify-between text-xs mb-1">
                                <span className="text-muted-foreground">偏好</span>
                                <span className="font-mono">{simMatch.preferenceScore}%</span>
                              </div>
                              <Progress value={simMatch.preferenceScore} className="h-2" />
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    {/* Current Gaps */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">剩余差距</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {simGaps.length === 0 ? (
                          <p className="text-sm text-green-600">所有技能要求已满足</p>
                        ) : (
                          <ul className="space-y-1.5">
                            {simGaps.map((gap, i) => (
                              <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="text-amber-500 mt-0.5">•</span>
                                {gap}
                              </li>
                            ))}
                          </ul>
                        )}
                      </CardContent>
                    </Card>

                    {/* Growth Path */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">成长路径</CardTitle>
                        <CardDescription>推荐提升步骤</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="relative pl-6">
                          <div className="absolute left-2 top-1 bottom-2 w-px bg-border" />
                          {growthPath.map((step, i) => (
                            <div key={step.id} className="relative mb-4 last:mb-0">
                              <div className={`absolute -left-[18px] top-1 h-3 w-3 rounded-full border-2 ${
                                step.type === 'skill' ? 'border-primary bg-primary/20' :
                                step.type === 'project' ? 'border-chart-2 bg-chart-2/20' :
                                step.type === 'internship' ? 'border-chart-3 bg-chart-3/20' :
                                'border-chart-4 bg-chart-4/20'
                              }`} />
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium">{step.title}</span>
                                  <Badge variant="outline" className="text-[10px]">
                                    +{step.impact}%
                                  </Badge>
                                </div>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                  {step.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
            </>
          )}
        </motion.div>
      </main>
    </div>
  );
}
