'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Search, MapPin, Building2, ArrowRight, X, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { useAppStore, JobProfile } from '@/lib/store';
import { calculateMatch, analyzeGaps } from '@/lib/matching';

const CATEGORIES = ['全部', '技术', '设计', '产品', '数据', '运营', '市场', '人力'];

export default function JobsPage() {
  const [jobs, setJobs] = useState<JobProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('全部');
  const [selectedJob, setSelectedJob] = useState<JobProfile | null>(null);
  const { skills, personality, preference } = useAppStore();

  const userSkills = Object.fromEntries(skills.map((s) => [s.name, s.level]));
  const userPersonality = Object.fromEntries(personality.map((p) => [p.name, p.level]));

  const fetchJobs = useCallback(async () => {
    try {
      const res = await fetch('/api/jobs');
      const json = await res.json();
      if (json.success) {
        setJobs(json.data);
        // If no jobs, seed them
        if (json.data.length === 0) {
          const seedRes = await fetch('/api/seed', { method: 'POST' });
          const seedJson = await seedRes.json();
          if (seedJson.success) {
            const retryRes = await fetch('/api/jobs');
            const retryJson = await retryRes.json();
            if (retryJson.success) setJobs(retryJson.data);
          }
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

  const filteredJobs = jobs.filter((job) => {
    const matchSearch =
      !search ||
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === '全部' || job.category === category;
    return matchSearch && matchCategory;
  });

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
            <Button className="gap-2">
              查看匹配结果 <ArrowRight className="h-4 w-4" />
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
          <h1 className="mb-2 text-2xl font-bold tracking-tight">岗位浏览</h1>
          <p className="mb-6 text-muted-foreground">
            浏览结构化岗位数据，点击卡片查看详情与匹配分析
          </p>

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
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <Badge
                  key={cat}
                  variant={category === cat ? 'default' : 'outline'}
                  className="cursor-pointer transition-colors"
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </Badge>
              ))}
            </div>
          </div>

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
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">没有找到匹配的岗位</p>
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
                    transition={{ delay: index * 0.05, duration: 0.3 }}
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
                            <div className={`text-right ${getScoreColor(score)}`}>
                              <div className="text-2xl font-bold font-mono">{score}</div>
                              <div className="text-xs text-muted-foreground">匹配度</div>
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
        <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
          {selectedJob && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl">{selectedJob.title}</DialogTitle>
              </DialogHeader>
              <div className="space-y-5">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Building2 className="h-4 w-4" />
                  <span>{selectedJob.company}</span>
                  <MapPin className="h-4 w-4 ml-2" />
                  <span>{selectedJob.preference?.city || '不限'}</span>
                  {selectedJob.salary_range && (
                    <>
                      <span className="text-border">|</span>
                      <span>{selectedJob.salary_range}</span>
                    </>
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
                    <div>
                      <h4 className="mb-3 font-semibold">匹配分析</h4>
                      <div className="mb-2 flex items-center gap-3">
                        <span className={`text-3xl font-bold font-mono ${getScoreColor(score)}`}>
                          {score}%
                        </span>
                        <span className="text-sm text-muted-foreground">匹配度</span>
                      </div>
                      <Progress value={score} className="h-2 mb-3" />
                      {gaps.length > 0 && (
                        <div>
                          <h5 className="text-sm font-medium mb-2">差距</h5>
                          <ul className="space-y-1">
                            {gaps.map((gap, i) => (
                              <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="text-amber-500 mt-0.5">•</span>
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
                  <div className="space-y-2">
                    {Object.entries(selectedJob.skills_required).map(([skill, level]) => {
                      const userLevel = userSkills[skill];
                      return (
                        <div key={skill}>
                          <div className="mb-1 flex items-center justify-between text-sm">
                            <span>{skill}</span>
                            <span className="font-mono text-xs text-muted-foreground">
                              要求 {Math.round(level * 100)}%
                              {userLevel !== undefined && ` / 你 ${Math.round(userLevel * 100)}%`}
                            </span>
                          </div>
                          <div className="flex gap-1">
                            <Progress
                              value={level * 100}
                              className="h-1.5 flex-1"
                            />
                          </div>
                          {userLevel !== undefined && (
                            <Progress
                              value={userLevel * 100}
                              className="h-1.5 flex-1 mt-0.5"
                            />
                          )}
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

                <Link href="/result" className="block">
                  <Button className="w-full gap-2">
                    查看完整匹配结果 <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
