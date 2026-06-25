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

      {/* Closed-loop Cycle Flow */}
      <section className="relative overflow-hidden border-t border-border/60 bg-gradient-to-b from-muted/30 via-background to-muted/20">
        {/* Decorative background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary/3 blur-3xl" />
          <div className="absolute left-1/4 top-1/3 h-48 w-48 rounded-full bg-chart-2/5 blur-2xl animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="absolute right-1/4 bottom-1/3 h-48 w-48 rounded-full bg-chart-3/5 blur-2xl animate-pulse" style={{ animationDuration: '5s' }} />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <div className="mb-4 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary">
              <Sparkles className="mr-2 h-3.5 w-3.5" />
              持续优化的求职闭环
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              从<span className="text-primary">画像</span>到<span className="text-chart-3">offer</span>，再回到<span className="text-chart-2">画像</span>
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              每一步都有收获，每一次循环都更接近理想岗位
            </p>
          </motion.div>

          {/* Cycle Flow Diagram */}
          <div className="relative mx-auto max-w-4xl">
            {/* Central hub - Penguin mascot */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
            >
              <div className="relative flex flex-col items-center">
                <div className="relative h-28 w-28 rounded-full bg-gradient-to-br from-primary/20 to-chart-2/20 ring-4 ring-primary/10 shadow-lg flex items-center justify-center animate-pulse" style={{ animationDuration: '3s' }}>
                  <Image 
                    src="/mascot.png" 
                    alt="小鹅" 
                    width={70} 
                    height={70}
                    style={{ width: 'auto', height: '70px' }}
                    className="drop-shadow-md"
                  />
                </div>
                <div className="mt-2 text-center">
                  <span className="text-sm font-medium text-primary">你</span>
                  <p className="text-xs text-muted-foreground">持续成长</p>
                </div>
              </div>
            </motion.div>

            {/* Outer ring - dashed circle */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full border-2 border-dashed border-primary/20" />
            
            {/* Rotating arrow indicator */}
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px]"
            >
              <div className="absolute left-1/2 top-0 -translate-x-1/2">
                <ArrowRight className="h-5 w-5 text-primary/40 rotate-90" />
              </div>
            </motion.div>

            {/* Cycle nodes - arranged in a circle */}
            <div className="relative h-[420px] w-[420px] mx-auto">
              {[
                {
                  title: '画像构建',
                  desc: '技能·性格·偏好',
                  icon: Target,
                  color: 'primary',
                  href: '/profile',
                  position: { top: '5%', left: '50%', transform: 'translateX(-50%)' },
                  badge: '起点',
                },
                {
                  title: '简历分析',
                  desc: 'AI智能解析',
                  icon: FileText,
                  color: 'chart-5',
                  href: '/resume',
                  position: { top: '25%', right: '5%', transform: 'none' },
                  badge: '02',
                },
                {
                  title: '岗位浏览',
                  desc: '21+真实岗位',
                  icon: Briefcase,
                  color: 'chart-2',
                  href: '/jobs',
                  position: { bottom: '25%', right: '5%', transform: 'none' },
                  badge: '03',
                },
                {
                  title: '智能匹配',
                  desc: '差距分析',
                  icon: BarChart3,
                  color: 'chart-3',
                  href: '/result',
                  position: { bottom: '5%', left: '50%', transform: 'translateX(-50%)' },
                  badge: '04',
                },
                {
                  title: '模拟优化',
                  desc: '实时调整',
                  icon: Sliders,
                  color: 'chart-4',
                  href: '/simulator',
                  position: { bottom: '25%', left: '5%', transform: 'none' },
                  badge: '05',
                },
                {
                  title: '模拟面试',
                  desc: 'HR问答',
                  icon: MessageSquare,
                  color: 'chart-1',
                  href: '/interview',
                  position: { top: '25%', left: '5%', transform: 'none' },
                  badge: '06',
                },
              ].map((node, i) => (
                <motion.div
                  key={node.title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2, duration: 0.4 }}
                  style={node.position}
                  className="absolute"
                >
                  <Link href={node.href} className="group block">
                    <div className="relative flex flex-col items-center text-center">
                      {/* Node circle */}
                      <div className={`relative h-16 w-16 rounded-full bg-gradient-to-br from-${node.color}/15 to-${node.color}/5 ring-2 ring-${node.color}/30 shadow-sm transition-all duration-300 group-hover:ring-${node.color}/60 group-hover:shadow-md group-hover:scale-110 flex items-center justify-center`}>
                        <node.icon className={`h-6 w-6 text-${node.color} transition-transform group-hover:scale-110`} />
                        {/* Badge */}
                        <div className={`absolute -top-1 -right-1 h-6 w-6 rounded-full bg-${node.color} text-xs font-bold text-white flex items-center justify-center shadow-sm`}>
                          {node.badge}
                        </div>
                      </div>
                      {/* Label */}
                      <div className="mt-2 max-w-[80px]">
                        <p className="text-sm font-medium">{node.title}</p>
                        <p className="text-xs text-muted-foreground">{node.desc}</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}

              {/* Return arrow - connecting back to start */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="absolute top-[12%] left-[18%]"
              >
                <div className="flex flex-col items-center">
                  <div className="text-xs text-muted-foreground bg-muted/50 rounded-full px-2 py-0.5 border border-border/50">
                    职业导师反馈
                  </div>
                  <ArrowRight className="h-4 w-4 text-primary/50 rotate-[60deg] mt-1" />
                </div>
              </motion.div>

              {/* Mentor node - special positioned */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, duration: 0.4 }}
                className="absolute top-[15%] left-[8%]"
              >
                <Link href="/mentor" className="group block">
                  <div className="relative flex flex-col items-center text-center">
                    <div className="relative h-14 w-14 rounded-full bg-gradient-to-br from-chart-1/15 to-primary/5 ring-2 ring-chart-1/30 shadow-sm transition-all duration-300 group-hover:ring-chart-1/60 group-hover:shadow-md group-hover:scale-110 flex items-center justify-center">
                      <Sparkles className="h-5 w-5 text-chart-1 transition-transform group-hover:scale-110" />
                      <div className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-chart-1 text-xs font-bold text-white flex items-center justify-center shadow-sm">
                        ✦
                      </div>
                    </div>
                    <div className="mt-1.5 max-w-[70px]">
                      <p className="text-xs font-medium">职业导师</p>
                      <p className="text-xs text-muted-foreground">规划路径</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </div>

            {/* Cycle explanation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1, duration: 0.5 }}
              className="mt-8 text-center"
            >
              <div className="inline-flex items-center gap-4 rounded-xl border border-border/50 bg-muted/30 px-6 py-3">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-sm text-muted-foreground">完成一轮</span>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-chart-2 animate-pulse" style={{ animationDelay: '0.5s' }} />
                  <span className="text-sm font-medium">画像更完善</span>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-chart-3 animate-pulse" style={{ animationDelay: '1s' }} />
                  <span className="text-sm font-medium">匹配更精准</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="mt-16 text-center"
          >
            <Link href="/profile">
              <Button size="lg" className="gap-2 px-10 shadow-lg shadow-primary/20">
                进入闭环 <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">
              开启你的持续优化之旅
            </p>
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
