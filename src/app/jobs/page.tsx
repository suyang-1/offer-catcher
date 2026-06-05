'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Building2, ArrowRight, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { Header } from '@/components/header';
import { useAppStore, JobProfile } from '@/lib/store';
import { calculateMatch, analyzeGaps } from '@/lib/matching';
import Link from 'next/link';

const CATEGORIES = ['全部', '技术', '设计', '产品', '数据', '运营', '市场', '人力'];

export default function JobsPage() {
  const [jobs, setJobs] = useState<JobProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('全部');
  const [selectedJob, setSelectedJob] = useState<JobProfile | null>(null);
  const [sortBy, setSortBy] = useState<'default' | 'match'>('default');
  const { skills, personality, preference } = useAppStore();

  const userSkills = useMemo(() => Object.fromEntries(skills.map((s) => [s.name, s.level])), [skills]);
  const userPersonality = useMemo(() => Object.fromEntries(personality.map((p) => [p.name, p.level])), [personality]);

  const fetchJobs = useCallback(async () => {
    try {
      const res = await fetch('/api/jobs');
      const json = await res.json();
      if (json.success) {
        if (json.data.length === 0) {
          const seedRes = await fetch('/api/seed', { method: 'POST' });
          const seedJson = await seedRes.json();
          if (seedJson.success) {
            const retryRes = await fetch('/api/jobs');
            const retryJson = await retryRes.json();
            if (retryJson.success) setJobs(retryJson.data);
          }
        } else {
          setJobs(json.data);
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

  const getMatchScore = (job: JobProfile): number => {
    if (Object.keys(userSkills).length === 0) return -1;
    const result = calculateMatch(
      userSkills,
      userPersonality,
      preference,
      job.skills_required,
      job.personality_fit,
      job.preference
    );
    return result.score;
  };

  const filteredJobs = jobs
    .filter((job) => {
      const matchSearch =
        !search ||
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === '全部' || job.category === category;
      return matchSearch && matchCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'match') {
        return getMatchScore(b) - getMatchScore(a);
      }
      return 0;
    });

  const getScoreColor = (score: number): string => {
    if (score >= 80) return 'text-chart-2';
    if (score >= 60) return 'text-primary';
    if (score >= 40) return 'text-chart-4';
    return 'text-destructive';
  };

  const getScoreLabel = (score: number): string => {
    if (score >= 80) return '高度匹配';
    if (score >= 60) return '较好匹配';
    if (score >= 40) return '一般匹配';
    return '匹配较低';
  };

  const hasProfile = Object.keys(userSkills).length > 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-6xl px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-2 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">岗位浏览</h1>
              <p className="text-muted-foreground">
                浏览结构化岗位数据，点击卡片查看详情与匹配分析
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">
                共 {filteredJobs.length} 个岗位
              </span>
              <Link href={hasProfile ? '/result' : '/profile'}>
                <Button className="gap-2">
                  {hasProfile ? '查看匹配结果' : '先构建画像'} <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Filters */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="搜索岗位名称或公司"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex items-center gap-2">
              {hasProfile && (
                <Badge
                  variant={sortBy === 'match' ? 'default' : 'outline'}
                  className="cursor-pointer transition-colors px-3 py-1.5"
                  onClick={() => setSortBy(sortBy === 'match' ? 'default' : 'match')}
                >
                  按匹配度排序
                </Badge>
              )}
            </div>
          </div>

          {/* Category tabs */}
          <div className="mb-6 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <Badge
                key={cat}
                variant={category === cat ? 'default' : 'outline'}
                className="cursor-pointer transition-colors px-3 py-1.5"
                onClick={() => setCategory(cat)}
              >
                {cat}
              </Badge>
            ))}
          </div>

          {/* No profile warning */}
          {!hasProfile && (
            <Card className="mb-6 border-primary/20 bg-primary/5">
              <CardContent className="flex items-center justify-between py-4">
                <div className="text-sm">
                  <span className="font-medium text-primary">还没有构建画像？</span>
                  <span className="text-muted-foreground ml-2">先完善你的技能画像，才能查看匹配度</span>
                </div>
                <Link href="/profile">
                  <Button size="sm" variant="outline">去构建</Button>
                </Link>
              </CardContent>
            </Card>
          )}

          {/* Job Grid */}
          {loading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <div className="h-5 w-24 rounded bg-muted" />
                    <div className="h-4 w-32 rounded bg-muted" />
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="h-3 w-full rounded bg-muted" />
                      <div className="h-3 w-3/4 rounded bg-muted" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredJobs.length === 0 ? (
            <Card>
              <CardContent className="py-16 text-center">
                <Search className="mx-auto mb-3 h-10 w-10 text-muted-foreground/50" />
                <p className="text-muted-foreground text-lg font-medium">没有找到匹配的岗位</p>
                <p className="text-sm text-muted-foreground mt-1">尝试更换筛选条件或搜索关键词</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredJobs.map((job, index) => {
                const score = getMatchScore(job);
                return (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.3 }}
                  >
                    <Card
                      className="group cursor-pointer transition-all duration-300 hover:border-primary/30 hover:shadow-md"
                      onClick={() => setSelectedJob(job)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-base">{job.title}</CardTitle>
                            <CardDescription className="flex items-center gap-1 mt-1">
                              <Building2 className="h-3 w-3" />
                              {job.company}
                            </CardDescription>
                          </div>
                          {score >= 0 && (
                            <div className="text-right">
                              <div className={`text-2xl font-bold font-mono ${getScoreColor(score)}`}>
                                {score}
                              </div>
                              <div className="text-[10px] text-muted-foreground">{getScoreLabel(score)}</div>
                            </div>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {job.preference?.city || '不限'}
                          {job.salary_range && (
                            <>
                              <span className="text-border">|</span>
                              <span>{job.salary_range}</span>
                            </>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {Object.keys(job.skills_required)
                            .slice(0, 4)
                            .map((skill) => (
                              <Badge key={skill} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          {Object.keys(job.skills_required).length > 4 && (
                            <Badge variant="secondary" className="text-xs">
                              +{Object.keys(job.skills_required).length - 4}
                            </Badge>
                          )}
                        </div>
                        {score >= 0 && (
                          <div className="mt-3">
                            <Progress value={score} className="h-1.5" />
                          </div>
                        )}
                        <div className="mt-3 flex items-center text-sm text-primary opacity-0 transition-opacity group-hover:opacity-100">
                          查看详情 <ChevronRight className="h-3 w-3" />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      </main>

      {/* Job Detail Dialog */}
      <Dialog open={!!selectedJob} onOpenChange={() => setSelectedJob(null)}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
          {selectedJob && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl">{selectedJob.title}</DialogTitle>
                <DialogDescription className="sr-only">{selectedJob.company} - {selectedJob.title}岗位详情</DialogDescription>
              </DialogHeader>
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Building2 className="h-3.5 w-3.5" />
                    {selectedJob.company}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {selectedJob.preference?.city || '不限'}
                  </span>
                  {selectedJob.salary_range && (
                    <Badge variant="secondary">{selectedJob.salary_range}</Badge>
                  )}
                  {selectedJob.category && (
                    <Badge variant="outline">{selectedJob.category}</Badge>
                  )}
                </div>

                {selectedJob.description && (
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedJob.description}
                  </p>
                )}

                {/* Match Score */}
                {(() => {
                  const score = getMatchScore(selectedJob);
                  if (score < 0) return null;
                  const gaps = analyzeGaps(userSkills, selectedJob.skills_required);
                  return (
                    <div className="rounded-lg border border-border/60 p-4">
                      <h4 className="mb-3 font-semibold">匹配分析</h4>
                      <div className="mb-3 flex items-center gap-3">
                        <span className={`text-4xl font-bold font-mono ${getScoreColor(score)}`}>
                          {score}%
                        </span>
                        <div>
                          <div className="font-medium">{getScoreLabel(score)}</div>
                          <div className="text-xs text-muted-foreground">综合匹配度</div>
                        </div>
                      </div>
                      <Progress value={score} className="h-2 mb-3" />
                      {gaps.length > 0 && (
                        <div>
                          <h5 className="text-sm font-medium mb-2">主要差距</h5>
                          <ul className="space-y-1">
                            {gaps.slice(0, 5).map((gap, i) => (
                              <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="text-chart-4 mt-0.5 shrink-0">•</span>
                                {gap}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* Skills Required */}
                <div>
                  <h4 className="mb-3 font-semibold">技能要求</h4>
                  <div className="space-y-3">
                    {Object.entries(selectedJob.skills_required).map(([skill, level]) => {
                      const userLevel = userSkills[skill];
                      const meetsRequirement = userLevel !== undefined && userLevel >= level;
                      return (
                        <div key={skill}>
                          <div className="mb-1 flex items-center justify-between text-sm">
                            <span className="flex items-center gap-1.5">
                              {skill}
                              {meetsRequirement && (
                                <span className="text-xs text-chart-2">✓ 达标</span>
                              )}
                              {userLevel !== undefined && !meetsRequirement && (
                                <span className="text-xs text-chart-4">需提升</span>
                              )}
                              {userLevel === undefined && hasProfile && (
                                <span className="text-xs text-destructive">缺少</span>
                              )}
                            </span>
                            <span className="font-mono text-xs text-muted-foreground">
                              要求 {Math.round(level * 100)}%
                              {userLevel !== undefined && ` / 你 ${Math.round(userLevel * 100)}%`}
                            </span>
                          </div>
                          <div className="relative">
                            <Progress
                              value={level * 100}
                              className="h-2"
                            />
                            {userLevel !== undefined && (
                              <div
                                className="absolute top-0 left-0 h-2 rounded-full bg-primary/40"
                                style={{ width: `${Math.min(userLevel * 100, 100)}%` }}
                              />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Personality Fit */}
                {Object.keys(selectedJob.personality_fit).length > 0 && (
                  <div>
                    <h4 className="mb-3 font-semibold">性格适配</h4>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(selectedJob.personality_fit).map(([dim, level]) => (
                        <Badge key={dim} variant="outline">
                          {dim} {Math.round(level * 100)}%
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <Link href="/result" className="flex-1">
                    <Button className="w-full gap-2">
                      查看完整匹配结果 <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/simulator" className="flex-1">
                    <Button variant="outline" className="w-full gap-2">
                      模拟优化
                    </Button>
                  </Link>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
