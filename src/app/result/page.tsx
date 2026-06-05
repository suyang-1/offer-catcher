'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, ArrowLeft, TrendingUp, AlertTriangle, Lightbulb, Trophy, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Header } from '@/components/header';
import { useAppStore, JobProfile, MatchResult } from '@/lib/store';
import { calculateMatch, analyzeGaps, generateSuggestions } from '@/lib/matching';

export default function ResultPage() {
  const [jobs, setJobs] = useState<JobProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { skills, personality, preference, setMatchResults, matchResults } = useAppStore();

  const fetchJobs = useCallback(async () => {
    try {
      const res = await fetch('/api/jobs');
      const json = await res.json();
      if (json.success) {
        if (json.data.length === 0) {
          await fetch('/api/seed', { method: 'POST' });
          const retryRes = await fetch('/api/jobs');
          const retryJson = await retryRes.json();
          if (retryJson.success) setJobs(retryJson.data);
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

  // Calculate match results when jobs are loaded
  useEffect(() => {
    const userSkills = Object.fromEntries(skills.map((s) => [s.name, s.level]));
    const userPersonality = Object.fromEntries(personality.map((p) => [p.name, p.level]));

    if (jobs.length === 0 || Object.keys(userSkills).length === 0) return;

    const results: MatchResult[] = jobs.map((job) => {
      const match = calculateMatch(
        userSkills,
        userPersonality,
        preference,
        job.skills_required,
        job.personality_fit,
        job.preference
      );
      const gaps = analyzeGaps(userSkills, job.skills_required);
      const suggestions = generateSuggestions(
        userSkills,
        job.skills_required,
        userPersonality,
        job.personality_fit
      );

      return {
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        score: match.score,
        skillScore: match.skillScore,
        personalityScore: match.personalityScore,
        preferenceScore: match.preferenceScore,
        gaps,
        suggestions: suggestions.map((s) => s.text),
      };
    });

    results.sort((a, b) => b.score - a.score);
    setMatchResults(results);
  }, [jobs, skills, personality, preference, setMatchResults]);

  const hasProfile = skills.length > 0;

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
    return '匹配度较低';
  };

  const getProgressClass = (score: number): string => {
    if (score >= 80) return '[&>div]:bg-chart-2';
    if (score >= 60) return '[&>div]:bg-primary';
    if (score >= 40) return '[&>div]:bg-chart-4';
    return '[&>div]:bg-destructive';
  };

  // Stats
  const topMatch = matchResults[0];
  const avgScore = matchResults.length > 0
    ? Math.round(matchResults.reduce((sum, r) => sum + r.score, 0) / matchResults.length)
    : 0;
  const highMatchCount = matchResults.filter((r) => r.score >= 60).length;

  if (!hasProfile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="py-12 text-center">
            <Image
              src="/mascot.png"
              alt="鹅滴offer"
              width={120}
              height={146}
              style={{ width: 'auto', height: 'auto' }}
              className="mx-auto mb-4"
            />
            <h2 className="mb-2 text-lg font-semibold">请先构建用户画像</h2>
            <p className="mb-6 text-sm text-muted-foreground">
              你需要先添加技能和偏好信息，才能进行匹配分析
            </p>
            <Link href="/profile">
              <Button className="gap-2">
                去构建画像 <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-5xl px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold tracking-tight">匹配结果</h1>
            <Link href="/simulator">
              <Button className="gap-2">
                模拟优化 <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <p className="mb-6 text-muted-foreground">
            基于你的能力画像，以下是最匹配的岗位排名
          </p>

          {/* Summary Stats */}
          {!loading && matchResults.length > 0 && (
            <div className="mb-6 grid grid-cols-3 gap-4">
              <Card>
                <CardContent className="py-4 text-center">
                  <div className={`text-3xl font-bold font-mono ${getScoreColor(topMatch.score)}`}>
                    {topMatch.score}%
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">最高匹配</div>
                  <div className="text-sm font-medium">{topMatch.jobTitle}</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="py-4 text-center">
                  <div className={`text-3xl font-bold font-mono ${getScoreColor(avgScore)}`}>
                    {avgScore}%
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">平均匹配</div>
                  <div className="text-sm font-medium">所有岗位</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="py-4 text-center">
                  <div className="text-3xl font-bold font-mono text-primary">{highMatchCount}</div>
                  <div className="text-xs text-muted-foreground mt-1">较好及以上</div>
                  <div className="text-sm font-medium">匹配度 ≥ 60%</div>
                </CardContent>
              </Card>
            </div>
          )}

          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="py-6">
                    <div className="h-6 w-48 rounded bg-muted" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : matchResults.length === 0 ? (
            <Card>
              <CardContent className="py-16 text-center">
                <Trophy className="mx-auto mb-3 h-10 w-10 text-muted-foreground/50" />
                <p className="text-muted-foreground text-lg font-medium">暂无匹配结果</p>
                <p className="text-sm text-muted-foreground mt-1">请确认已有岗位数据</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {matchResults.map((result, index) => {
                const isExpanded = expandedId === result.jobId;
                const rank = index + 1;
                return (
                  <motion.div
                    key={result.jobId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06, duration: 0.3 }}
                  >
                    <Card className={`transition-all duration-300 hover:shadow-md ${rank <= 3 ? 'border-primary/20' : ''}`}>
                      <CardContent className="py-5">
                        <div
                          className="flex flex-col gap-4 sm:flex-row sm:items-start cursor-pointer"
                          onClick={() => setExpandedId(isExpanded ? null : result.jobId)}
                        >
                          {/* Rank + Score */}
                          <div className="flex flex-col items-center justify-center sm:w-28 shrink-0">
                            <div className="flex items-center gap-2 mb-1">
                              {rank <= 3 && (
                                <span className="text-sm">
                                  {rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉'}
                                </span>
                              )}
                              <span className={`text-3xl font-bold font-mono ${getScoreColor(result.score)}`}>
                                {result.score}
                              </span>
                            </div>
                            <span className="text-xs text-muted-foreground">
                              {getScoreLabel(result.score)}
                            </span>
                          </div>

                          {/* Details */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-3">
                              <h3 className="text-lg font-semibold">{result.jobTitle}</h3>
                              <Badge variant="secondary">{result.company}</Badge>
                            </div>

                            {/* Score Breakdown */}
                            <div className="grid grid-cols-3 gap-4 mb-3">
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-xs text-muted-foreground">技能</span>
                                  <span className="text-xs font-mono">{result.skillScore}%</span>
                                </div>
                                <Progress value={result.skillScore} className={`h-1.5 ${getProgressClass(result.skillScore)}`} />
                              </div>
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-xs text-muted-foreground">性格</span>
                                  <span className="text-xs font-mono">{result.personalityScore}%</span>
                                </div>
                                <Progress value={result.personalityScore} className={`h-1.5 ${getProgressClass(result.personalityScore)}`} />
                              </div>
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-xs text-muted-foreground">偏好</span>
                                  <span className="text-xs font-mono">{result.preferenceScore}%</span>
                                </div>
                                <Progress value={result.preferenceScore} className={`h-1.5 ${getProgressClass(result.preferenceScore)}`} />
                              </div>
                            </div>

                            {/* Quick Gaps Preview */}
                            {!isExpanded && result.gaps.length > 0 && (
                              <div className="flex flex-wrap gap-1.5">
                                {result.gaps.slice(0, 2).map((gap, i) => (
                                  <Badge key={i} variant="outline" className="text-xs text-chart-4 border-chart-4/30">
                                    {gap}
                                  </Badge>
                                ))}
                                {result.gaps.length > 2 && (
                                  <Badge variant="outline" className="text-xs text-muted-foreground">
                                    +{result.gaps.length - 2}
                                  </Badge>
                                )}
                              </div>
                            )}
                          </div>

                          {/* Expand toggle */}
                          <div className="shrink-0 self-center">
                            {isExpanded ? (
                              <ChevronUp className="h-5 w-5 text-muted-foreground" />
                            ) : (
                              <ChevronDown className="h-5 w-5 text-muted-foreground" />
                            )}
                          </div>
                        </div>

                        {/* Expanded Content */}
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            transition={{ duration: 0.2 }}
                            className="mt-4 border-t border-border/60 pt-4"
                          >
                            {/* Full Gaps */}
                            {result.gaps.length > 0 && (
                              <div className="mb-4">
                                <div className="flex items-center gap-1 mb-2">
                                  <AlertTriangle className="h-3.5 w-3.5 text-chart-4" />
                                  <span className="text-sm font-medium">差距分析</span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {result.gaps.map((gap, i) => (
                                    <Badge key={i} variant="outline" className="text-xs text-chart-4 border-chart-4/30">
                                      {gap}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Full Suggestions */}
                            {result.suggestions.length > 0 && (
                              <div className="mb-4">
                                <div className="flex items-center gap-1 mb-2">
                                  <Lightbulb className="h-3.5 w-3.5 text-primary" />
                                  <span className="text-sm font-medium">优化建议</span>
                                </div>
                                <ul className="space-y-1.5">
                                  {result.suggestions.map((suggestion, i) => (
                                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                      <TrendingUp className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
                                      {suggestion}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            <div className="flex gap-3">
                              <Link href="/simulator" className="flex-1">
                                <Button variant="outline" className="w-full gap-2">
                                  模拟优化此岗位
                                </Button>
                              </Link>
                              <Link href="/jobs" className="flex-1">
                                <Button variant="outline" className="w-full gap-2">
                                  查看岗位详情
                                </Button>
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Bottom Actions */}
          <div className="mt-8 flex items-center justify-between">
            <Link href="/jobs">
              <Button variant="outline" className="gap-2">
                <ArrowLeft className="h-4 w-4" /> 返回岗位列表
              </Button>
            </Link>
            <Link href="/simulator">
              <Button className="gap-2">
                模拟优化 <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
