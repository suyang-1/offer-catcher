'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, type Variants } from 'framer-motion';
import { Target, Briefcase, BarChart3, Sliders, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: Target,
    title: '用户画像构建',
    description: '通过交互式技能卡片，构建你的能力画像，定义技能熟练度与性格维度',
    href: '/profile',
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    icon: Briefcase,
    title: '岗位浏览',
    description: '浏览结构化岗位数据，深入了解每个岗位的技能要求与性格适配',
    href: '/jobs',
    color: 'text-chart-2',
    bg: 'bg-chart-2/10',
  },
  {
    icon: BarChart3,
    title: '匹配分析',
    description: '智能计算你与岗位的匹配程度，获得差距分析与优化建议',
    href: '/result',
    color: 'text-chart-3',
    bg: 'bg-chart-3/10',
  },
  {
    icon: Sliders,
    title: '模拟优化',
    description: '实时调整你的条件参数，观察匹配度变化，找到最优提升路径',
    href: '/simulator',
    color: 'text-chart-4',
    bg: 'bg-chart-4/10',
  },
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/60">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="鹅滴offer"
              width={32}
              height={32}
              className="rounded-lg"
              priority
            />
            <span className="text-lg font-semibold tracking-tight">鹅滴offer</span>
          </Link>
          <nav className="hidden items-center gap-1 sm:flex">
            {features.map((f) => (
              <Link key={f.href} href={f.href}>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  {f.title}
                </Button>
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="relative mx-auto max-w-5xl px-6 pb-20 pt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-16"
          >
            {/* Left: Text content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary">
                <Sparkles className="mr-2 h-3.5 w-3.5" />
                遇见更好的工作
              </div>
              <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
                找到属于你的
                <span className="text-primary">最佳岗位</span>
              </h1>
              <p className="mb-8 text-lg text-muted-foreground">
                构建你的能力画像，匹配最合适的岗位，获取差距分析与优化建议，
                让求职从盲目投递变成精准决策。
              </p>
              <div className="flex items-center justify-center gap-3 lg:justify-start">
                <Link href="/profile">
                  <Button size="lg" className="gap-2 px-8">
                    开始构建画像 <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/jobs">
                  <Button variant="outline" size="lg" className="px-8">
                    浏览岗位
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right: Mascot image */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
              className="flex-shrink-0"
            >
              <div className="relative">
                {/* Decorative glow behind mascot */}
                <div className="absolute inset-0 -m-4 rounded-full bg-primary/10 blur-3xl" />
                <Image
                  src="/mascot.png"
                  alt="鹅滴offer 吉祥物"
                  width={280}
                  height={340}
                  className="relative drop-shadow-2xl"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-6 sm:grid-cols-2"
        >
          {features.map((feature) => (
            <motion.div key={feature.href} variants={item}>
              <Link href={feature.href} className="block h-full">
                <Card className="group h-full transition-all duration-300 hover:border-primary/30 hover:shadow-md">
                  <CardHeader>
                    <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${feature.bg}`}>
                      <feature.icon className={`h-5 w-5 ${feature.color}`} />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How it works */}
      <section className="border-t border-border/60 bg-muted/30">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="mb-12 text-center text-2xl font-semibold tracking-tight">
            工作流程
          </h2>
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { step: '01', title: '构建画像', desc: '添加你的技能、性格维度和求职偏好' },
              { step: '02', title: '智能匹配', desc: '算法计算你与每个岗位的匹配程度' },
              { step: '03', title: '优化提升', desc: '根据差距分析，找到最有效的提升路径' },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 font-mono text-lg font-bold text-primary">
                  {s.step}
                </div>
                <h3 className="mb-2 font-semibold">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-6 sm:flex-row sm:justify-center">
          <Image src="/logo.png" alt="鹅滴offer" width={24} height={24} />
          <span className="text-sm text-muted-foreground">鹅滴offer — 遇见更好的工作</span>
        </div>
      </footer>
    </div>
  );
}
