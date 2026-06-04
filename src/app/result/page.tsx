'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Target, ArrowRight, ArrowLeft, TrendingUp, AlertTriangle, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useAppStore, JobProfile, MatchResult } from '@/lib/store';
import { calculateMatch, analyzeGaps, generateSuggestions } from '@/lib/matching';

export default function ResultPage() {
  const [jobs, setJobs] = useState<JobProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const { skills, personality, preference, setMatchResults, matchResults } = useAppStore();

  const userSkills = Object.fromEntries(skills.map((s) => [s.name, s.level]));
  const userPersonality = Object.fromEntries(personality.map((p) => [p.name, p.level]));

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

  // Calculate match results when jobs are loaded
  useEffect(() => {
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
  }, [jobs, userSkills, userPersonality, preference, setMatchResults]);

  const hasProfile = skills.length > 0;

  const getScoreColor = (score: number): string => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-primary';
    if (score >= 40) return 'text-amber-600';
    return 'text-red-500';
  };

  const getScoreLabel = (score: number): string => {
    if (score >= 80) return '高度匹配';
    if (score >= 60) return '较好匹配';
    if (score >= 40) return '一般匹配';
    return '匹配度较低';
  };

  const getProgressClass = (score: number): string => {
    if (score >= 80) return '[&>div]:bg-green-600';
    if (score >= 60) return '[&>div]:bg-primary';
    if (score >= 40) return '[&>div]:bg-amber-500';
    return '[&>div]:bg-red-500';
  };

  if (!hasProfile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="py-12 text-center">
            <Target className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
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
      {/* Header */}
      <header className="border-b border-border/60">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Target className="h-4 w-4" />
            </div>
            <span className="text-lg font-semibold tracking-tight">Offer捕手</span>
          </Link>
          <Link href="/simulator">
            <Button className="gap-2">
              模拟优化 <ArrowRight className="h-4 w-4" />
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
          <h1 className="mb-2 text-2xl font-bold tracking-tight">匹配结果</h1>
          <p className="mb-8 text-muted-foreground">
            基于你的能力画像，以下是最匹配的岗位排名
          </p>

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
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">暂无匹配结果</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {matchResults.map((result, index) => (
                <motion.div
                  key={result.jobId}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.3 }}
                >
                  <Card className="transition-all duration-300 hover:shadow-md">
                    <CardContent className="py-6">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                        {/* Score */}
                        <div className="flex flex-col items-center justify-center sm:w-28 shrink-0">
                          <span className={`text-4xl font-bold font-mono ${getScoreColor(result.score)}`}>
                            {result.score}
                          </span>
                          <span className="text-xs text-muted-foreground mt-1">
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
                          <div className="grid grid-cols-3 gap-4 mb-4">
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-muted-foreground">技能匹配</span>
                                <span className="text-xs font-mono">{result.skillScore}%</span>
                              </div>
                              <Progress value={result.skillScore} className={`h-1.5 ${getProgressClass(result.skillScore)}`} />
                            </div>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-muted-foreground">性格匹配</span>
                                <span className="text-xs font-mono">{result.personalityScore}%</span>
                              </div>
                              <Progress value={result.personalityScore} className={`h-1.5 ${getProgressClass(result.personalityScore)}`} />
                            </div>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-muted-foreground">偏好匹配</span>
                                <span className="text-xs font-mono">{result.preferenceScore}%</span>
                              </div>
                              <Progress value={result.preferenceScore} className={`h-1.5 ${getProgressClass(result.preferenceScore)}`} />
                            </div>
                          </div>

                          {/* Gaps */}
                          {result.gaps.length > 0 && (
                            <div className="mb-3">
                              <div className="flex items-center gap-1 mb-1.5">
                                <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                                <span className="text-xs font-medium text-muted-foreground">差距</span>
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {result.gaps.slice(0, 3).map((gap, i) => (
                                  <Badge key={i} variant="outline" className="text-xs text-amber-600 border-amber-200">
                                    {gap}
                                  </Badge>
                                ))}
                                {result.gaps.length > 3 && (
                                  <Badge variant="outline" className="text-xs text-muted-foreground">
                                    +{result.gaps.length - 3}
                                  </Badge>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Suggestions */}
                          {result.suggestions.length > 0 && (
                            <div>
                              <div className="flex items-center gap-1 mb-1.5">
                                <Lightbulb className="h-3.5 w-3.5 text-primary" />
                                <span className="text-xs font-medium text-muted-foreground">建议</span>
                              </div>
                              <ul className="space-y-0.5">
                                {result.suggestions.slice(0, 2).map((suggestion, i) => (
                                  <li key={i} className="text-xs text-muted-foreground flex items-start gap-1.5">
                                    <TrendingUp className="h-3 w-3 text-primary mt-0.5 shrink-0" />
                                    {suggestion}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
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
