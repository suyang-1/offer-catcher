'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, Briefcase, Building2, ChevronRight, Loader2, Star, RotateCcw, ArrowRight, Mic, MicOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Header } from '@/components/header';
import { useAppStore } from '@/lib/store';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface InterviewState {
  feedback: string;
  question: string;
  stage: string;
  isFinished: boolean;
  score?: number;
  evaluation?: {
    professionalism: number;
    communication: number;
    technical: number;
    overall: number;
  };
  suggestions?: string[];
}

const STAGE_CONFIG: Record<string, { label: string; icon: string; color: string }> = {
  '自我介绍': { label: '自我介绍', icon: '👋', color: 'bg-chart-1' },
  '专业技能': { label: '专业技能', icon: '💻', color: 'bg-chart-2' },
  '项目经验': { label: '项目经验', icon: '🏗️', color: 'bg-chart-3' },
  '情景问题': { label: '情景问题', icon: '🎯', color: 'bg-chart-4' },
  '职业规划': { label: '职业规划', icon: '🗺️', color: 'bg-chart-5' },
  '总结': { label: '面试总结', icon: '✅', color: 'bg-primary' },
};

export default function InterviewPage() {
  const { skills, personality, preference } = useAppStore();
  const [selectedJob, setSelectedJob] = useState<{ title: string; company: string } | null>(null);
  const [started, setStarted] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState('自我介绍');
  const [interviewResult, setInterviewResult] = useState<InterviewState | null>(null);
  const [round, setRound] = useState(0);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const userSkills = Object.fromEntries(skills.map((s) => [s.name, s.level]));

  const startInterview = (jobTitle?: string, company?: string) => {
    const job = jobTitle ? { title: jobTitle, company: company || '' } : null;
    setSelectedJob(job);
    setStarted(true);
    setMessages([
      {
        role: 'assistant',
        content: `你好！我是今天的面试官${job ? `，很高兴你来面试${job.title}${job.company ? `（${job.company}）` : ''}岗位` : ''}。让我们开始吧！\n\n首先，请简单介绍一下你自己，包括你的教育背景和主要经历。`,
      },
    ]);
    setStage('自我介绍');
    setRound(1);
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');
    const newMessages = [...messages, { role: 'user' as const, content: userMsg }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch('/api/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages,
          jobTitle: selectedJob?.title,
          jobCompany: selectedJob?.company,
          userSkills,
        }),
      });
      const data = await res.json();
      if (data.success) {
        const result = data.data as InterviewState;
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: result.feedback
              ? `${result.feedback}\n\n${result.isFinished ? '' : '---\n**下一个问题：** ' + result.question}`
              : result.question,
          },
        ]);
        setStage(result.stage || stage);
        setRound((prev) => prev + 1);
        if (result.isFinished) {
          setInterviewResult(result);
        }
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: '抱歉，网络出了点问题，请重试。' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setStarted(false);
    setSelectedJob(null);
    setMessages([]);
    setInput('');
    setStage('自我介绍');
    setInterviewResult(null);
    setRound(0);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (started && !interviewResult) {
      inputRef.current?.focus();
    }
  }, [started, interviewResult]);

  if (!started) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-3xl px-6 py-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="mb-8 text-center">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                className="mb-4 inline-block"
              >
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-3xl">
                  💼
                </div>
              </motion.div>
              <h1 className="mb-2 text-2xl font-bold">HR 模拟面试</h1>
              <p className="text-muted-foreground">与AI面试官对话，锻炼面试技巧，获得专业点评</p>
            </div>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-base">选择面试岗位</CardTitle>
                <CardDescription>选择目标岗位开始模拟面试，也可以自由面试</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    { title: '前端工程师', company: '腾讯' },
                    { title: 'UI设计师', company: '字节跳动' },
                    { title: '产品经理', company: '阿里巴巴' },
                    { title: '数据分析师', company: '美团' },
                    { title: '后端工程师', company: '华为' },
                    { title: '运营专员', company: '小红书' },
                  ].map((job, i) => (
                    <motion.div
                      key={job.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Card
                        className="cursor-pointer border-border/60 transition-all hover:border-primary/30 hover:shadow-md"
                        onClick={() => startInterview(job.title, job.company)}
                      >
                        <CardContent className="flex items-center gap-3 py-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                            <Briefcase className="h-5 w-5 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm truncate">{job.title}</div>
                            <div className="text-xs text-muted-foreground flex items-center gap-1">
                              <Building2 className="h-3 w-3" />
                              {job.company}
                            </div>
                          </div>
                          <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-4 text-center">
                  <Button variant="outline" onClick={() => startInterview()} className="gap-2">
                    <MessageSquare className="h-4 w-4" />
                    不选岗位，自由面试
                  </Button>
                </div>
              </CardContent>
            </Card>

            {skills.length > 0 && (
              <Card>
                <CardContent className="pt-6">
                  <p className="mb-2 text-sm text-muted-foreground">你的画像将被用于生成针对性面试问题</p>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.slice(0, 8).map((s) => (
                      <Badge key={s.name} variant="secondary" className="text-xs">
                        {s.name} {Math.round(s.level * 100)}%
                      </Badge>
                    ))}
                    {skills.length > 8 && (
                      <Badge variant="secondary" className="text-xs">+{skills.length - 8}</Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </main>
      </div>
    );
  }

  if (interviewResult) {
    const eval_ = interviewResult.evaluation;
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-3xl px-6 py-8">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="mb-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                className="mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-4xl"
              >
                {eval_ && eval_.overall >= 80 ? '🎉' : eval_ && eval_.overall >= 60 ? '👍' : '💪'}
              </motion.div>
              <h1 className="mb-2 text-2xl font-bold">面试结束</h1>
              {selectedJob && (
                <p className="text-muted-foreground">
                  {selectedJob.title}{selectedJob.company ? ` @ ${selectedJob.company}` : ''}
                </p>
              )}
            </div>

            {eval_ && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-center">
                    <span className="font-mono text-4xl font-bold text-primary">{interviewResult.score || eval_.overall}</span>
                    <span className="text-lg text-muted-foreground">分</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { label: '专业度', value: eval_.professionalism, icon: '💼' },
                    { label: '沟通力', value: eval_.communication, icon: '💬' },
                    { label: '技术力', value: eval_.technical, icon: '🧠' },
                    { label: '综合', value: eval_.overall, icon: '⭐' },
                  ].map((item) => (
                    <div key={item.label} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="flex items-center gap-1.5">
                          <span>{item.icon}</span>
                          {item.label}
                        </span>
                        <span className="font-mono font-medium">{item.value}分</span>
                      </div>
                      <Progress value={item.value} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {interviewResult.suggestions && interviewResult.suggestions.length > 0 && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Star className="h-5 w-5 text-chart-1" />
                    优化建议
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {interviewResult.suggestions.map((s, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-2 text-sm"
                      >
                        <span className="mt-0.5 shrink-0 text-primary">•</span>
                        {s}
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            <div className="flex gap-3 justify-center">
              <Button onClick={reset} className="gap-2">
                <RotateCcw className="h-4 w-4" />
                再来一场
              </Button>
              <Button variant="outline" onClick={reset} className="gap-2">
                <ArrowRight className="h-4 w-4" />
                返回选择
              </Button>
            </div>
          </motion.div>
        </main>
      </div>
    );
  }

  const stageConfig = STAGE_CONFIG[stage] || STAGE_CONFIG['专业技能'];

  return (
    <div className="flex h-screen flex-col bg-background">
      <Header />

      {/* Stage indicator */}
      <div className="border-b border-border/60 bg-muted/30 px-6 py-2">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-lg">{stageConfig.icon}</span>
            <span className="font-medium">{stageConfig.label}</span>
          </div>
          <div className="flex-1">
            <div className="flex gap-1">
              {Object.entries(STAGE_CONFIG).slice(0, 6).map(([key, cfg]) => (
                <div
                  key={key}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    stage === key ? cfg.color : stage === '总结' ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              ))}
            </div>
          </div>
          <Badge variant="secondary" className="text-xs">第 {round} 轮</Badge>
        </div>
      </div>

      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <div className="mx-auto max-w-3xl space-y-4">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground'
                  }`}
                >
                  {msg.role === 'assistant' && (
                    <div className="mb-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span>🤖</span> 面试官
                    </div>
                  )}
                  <div className="whitespace-pre-wrap">{msg.content}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="rounded-2xl bg-muted px-4 py-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  思考中...
                </div>
              </div>
            </motion.div>
          )}
          <div ref={chatEndRef} />
        </div>
      </div>

      {/* Input area */}
      <div className="border-t border-border/60 bg-background px-6 py-4">
        <div className="mx-auto flex max-w-3xl gap-2">
          <input
            ref={inputRef}
            type="text"
            placeholder="输入你的回答..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
            disabled={loading}
            className="flex-1 rounded-xl border border-border/60 bg-muted/30 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
          />
          <Button
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            size="icon"
            className="h-11 w-11 shrink-0 rounded-xl"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
