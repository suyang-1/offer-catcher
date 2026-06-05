'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, type Variants } from 'framer-motion';
import { Target, Briefcase, BarChart3, Sliders, ArrowRight, Sparkles, FileText, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Header } from '@/components/header';

const features = [
  {
    icon: FileText,
    title: '简历分析',
    description: 'AI智能解析简历，自动提取技能画像，提供专业简历优化建议',
    href: '/resume',
    color: 'text-chart-5',
    bg: 'bg-chart-5/10',
  },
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
  {
    icon: MessageSquare,
    title: 'HR模拟面试',
    description: '与AI面试官对话，模拟真实面试场景，获得专业反馈和评分',
    href: '/interview',
    color: 'text-chart-5',
    bg: 'bg-chart-5/10',
  },
  {
    icon: Sparkles,
    title: '职业规划导师',
    description: '与AI导师对话，发现职业兴趣，制定可执行的职业规划',
    href: '/mentor',
    color: 'text-primary',
    bg: 'bg-primary/10',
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
      <Header />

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
              <h1 className="mb-2 text-4xl font-bold tracking-tight sm:text-5xl">
                鹅滴offer
                <span className="text-primary">在哪里？</span>
              </h1>
              <p className="mb-2 text-xl font-medium text-primary/80 sm:text-2xl">
                我们帮你找到它
              </p>
              <p className="mb-8 text-muted-foreground">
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
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Image
                    src="/mascot.png"
                    alt="鹅滴offer 吉祥物"
                    width={280}
                    height={340}
                    style={{ width: 'auto', height: 'auto' }}
                    className="relative drop-shadow-2xl"
                    priority
                  />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-6 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            全方位求职<span className="text-primary">智能引擎</span>
          </h2>
          <p className="mt-2 text-muted-foreground">从画像构建到拿到offer，每一步都有AI助力</p>
        </motion.div>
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
      <section className="relative overflow-hidden border-t border-border/60 bg-muted/30">
        {/* Decorative background elements */}
        <div className="absolute left-1/4 top-0 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-48 w-48 rounded-full bg-chart-2/5 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center"
          >
            <div className="mb-4 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary">
              <Target className="mr-2 h-3.5 w-3.5" />
              四步开启求职新旅程
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              你的<span className="text-primary">offer</span>之路
            </h2>
          </motion.div>

          {/* Timeline steps */}
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-primary/30 via-primary/10 to-transparent lg:block" />

            <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-4 lg:gap-6">
              {[
                {
                  step: '01',
                  title: '构建画像',
                  desc: '上传简历或手动添加技能、性格和偏好，AI帮你智能补全',
                  icon: Target,
                  accent: 'from-chart-5 to-chart-5/60',
                  ring: 'ring-chart-5/20',
                },
                {
                  step: '02',
                  title: '智能匹配',
                  desc: '多维度算法计算你与每个岗位的匹配程度，量化差距',
                  icon: BarChart3,
                  accent: 'from-chart-2 to-chart-2/60',
                  ring: 'ring-chart-2/20',
                },
                {
                  step: '03',
                  title: '模拟面试',
                  desc: '与AI面试官对话，模拟真实面试场景，获得反馈评分',
                  icon: MessageSquare,
                  accent: 'from-chart-3 to-chart-3/60',
                  ring: 'ring-chart-3/20',
                },
                {
                  step: '04',
                  title: '规划提升',
                  desc: '导师帮你发现职业兴趣，制定可执行的成长路径',
                  icon: Sparkles,
                  accent: 'from-primary to-primary/60',
                  ring: 'ring-primary/20',
                },
              ].map((s, i) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="group relative"
                >
                  <div className="flex flex-col items-center text-center">
                    {/* Step number + icon */}
                    <div className={`relative mb-6 flex h-20 w-20 items-center justify-center`}>
                      {/* Outer glow ring */}
                      <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${s.accent} opacity-15 blur-xl transition-all duration-500 group-hover:opacity-30 group-hover:blur-2xl`} />
                      {/* Main circle */}
                      <div className={`relative flex h-16 w-16 items-center justify-center rounded-full border-2 ring-4 ${s.ring} bg-background shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:shadow-md`}>
                        <s.icon className="h-7 w-7 text-foreground/80 transition-colors group-hover:text-primary" />
                      </div>
                      {/* Step badge */}
                      <div className={`absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br ${s.accent} text-xs font-bold text-white shadow-sm`}>
                        {s.step}
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
                    <p className="max-w-[200px] text-sm leading-relaxed text-muted-foreground">
                      {s.desc}
                    </p>
                  </div>

                  {/* Arrow between steps (hidden on last) */}
                  {i < 3 && (
                    <div className="absolute right-0 top-10 hidden -translate-x-1/2 text-muted-foreground/30 lg:block">
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-16 text-center"
          >
            <Link href="/profile">
              <Button size="lg" className="gap-2 px-10">
                立即开始 <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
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
