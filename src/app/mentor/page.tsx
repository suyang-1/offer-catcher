'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, RotateCcw, Loader2, Sparkles, Compass, Lightbulb, Target, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/header';
import { useAppStore } from '@/lib/store';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

const QUICK_QUESTIONS = [
  { icon: Compass, text: '我不知道自己适合什么方向', color: 'text-chart-1' },
  { icon: Lightbulb, text: '帮我发现我的职业兴趣', color: 'text-chart-2' },
  { icon: Target, text: '帮我制定职业规划', color: 'text-chart-4' },
  { icon: BookOpen, text: '我该怎么提升竞争力', color: 'text-chart-3' },
];

export default function MentorPage() {
  const { skills, personality, preference, userName } = useAppStore();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const userProfile = {
    name: userName,
    skills: Object.fromEntries(skills.map((s) => [s.name, s.level])),
    personality: Object.fromEntries(personality.map((p) => [p.name, p.level])),
    preference,
  };

  const sendMessage = async (text?: string) => {
    const content = text || input.trim();
    if (!content || loading) return;
    setInput('');
    if (!started) setStarted(true);

    const newMessages: ChatMessage[] = [
      ...messages,
      { role: 'user', content, timestamp: Date.now() },
    ];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch('/api/mentor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
          userProfile,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: data.data.message, timestamp: Date.now() },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: '抱歉，我暂时无法回复，请稍后再试。', timestamp: Date.now() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setMessages([]);
    setInput('');
    setStarted(false);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    if (started) inputRef.current?.focus();
  }, [started]);

  return (
    <div className="flex h-screen flex-col bg-background">
      <Header />

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="mx-auto max-w-3xl space-y-4">
          {!started && messages.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-8"
            >
              <div className="mb-8 text-center">
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                  className="mb-4 inline-block"
                >
                  <div className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-4xl">
                    🐧
                  </div>
                </motion.div>
                <h1 className="mb-2 text-2xl font-bold">职业规划导师 · 小鹅</h1>
                <p className="text-muted-foreground max-w-md mx-auto">
                  我是你的职业规划伙伴，帮你发现职业兴趣、明确方向、制定可执行的规划
                </p>
              </div>

              {skills.length > 0 && (
                <Card className="mb-6 mx-auto max-w-lg">
                  <CardContent className="pt-4 pb-4">
                    <p className="mb-2 text-xs text-muted-foreground text-center">我将基于你的画像给出针对性建议</p>
                    <div className="flex flex-wrap gap-1.5 justify-center">
                      {skills.slice(0, 6).map((s) => (
                        <Badge key={s.name} variant="secondary" className="text-xs">
                          {s.name}
                        </Badge>
                      ))}
                      {personality.slice(0, 4).map((p) => (
                        <Badge key={p.name} variant="outline" className="text-xs">
                          {p.name}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="grid gap-3 sm:grid-cols-2 max-w-lg mx-auto">
                {QUICK_QUESTIONS.map((q, i) => (
                  <motion.div
                    key={q.text}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card
                      className="cursor-pointer border-border/60 transition-all hover:border-primary/30 hover:shadow-md"
                      onClick={() => sendMessage(q.text)}
                    >
                      <CardContent className="flex items-center gap-3 py-3 px-4">
                        <q.icon className={`h-5 w-5 shrink-0 ${q.color}`} />
                        <span className="text-sm">{q.text}</span>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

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
                    <div className="mb-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span>🐧</span> 小鹅导师
                    </div>
                  )}
                  <div className="whitespace-pre-wrap leading-relaxed">{msg.content}</div>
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
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  >
                    🐧
                  </motion.div>
                  小鹅正在思考...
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
          <textarea
            ref={inputRef}
            placeholder="和导师聊聊你的想法..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            disabled={loading}
            rows={1}
            className="flex-1 resize-none rounded-xl border border-border/60 bg-muted/30 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
          />
          <div className="flex flex-col gap-1">
            <Button
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              size="icon"
              className="h-11 w-11 shrink-0 rounded-xl"
            >
              <Send className="h-4 w-4" />
            </Button>
            {started && (
              <Button
                onClick={reset}
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0 rounded-lg text-muted-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
