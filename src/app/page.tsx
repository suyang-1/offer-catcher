'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, type Variants } from 'framer-motion';
import { Target, Briefcase, BarChart3, Sliders, ArrowRight, Sparkles, FileText, MessageSquare, RefreshCw, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Header } from '@/components/header';

// 闭环节点配置 - 7个模块均匀分布在圆周上
const cycleNodes = [
  { icon: Target, title: '画像构建', desc: '定义能力', href: '/profile', gradient: 'from-primary to-primary/60' },
  { icon: FileText, title: '简历分析', desc: 'AI解析', href: '/resume', gradient: 'from-chart-5 to-chart-5/60' },
  { icon: Briefcase, title: '岗位浏览', desc: '真实岗位', href: '/jobs', gradient: 'from-chart-2 to-chart-2/60' },
  { icon: BarChart3, title: '智能匹配', desc: '差距分析', href: '/result', gradient: 'from-chart-3 to-chart-3/60' },
  { icon: Sliders, title: '模拟优化', desc: '实时调整', href: '/simulator', gradient: 'from-chart-4 to-chart-4/60' },
  { icon: MessageSquare, title: '模拟面试', desc: 'HR问答', href: '/interview', gradient: 'from-amber-500 to-amber-400' },
  { icon: Sparkles, title: '职业导师', desc: '规划路径', href: '/mentor', gradient: 'from-chart-1 to-chart-1/60' },
];

// 计算圆周上的位置 (半径200px, 从顶部开始顺时针)
const getNodePosition = (index: number, radius: number = 200) => {
  const angle = (index * 360 / cycleNodes.length) - 90; // 从顶部开始
  const radian = (angle * Math.PI) / 180;
  const x = Math.cos(radian) * radius;
  const y = Math.sin(radian) * radius;
  return { x, y, angle };
};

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

          {/* Dynamic Cycle Flow Diagram */}
          <div className="relative mx-auto max-w-4xl">
            {/* Animated outer ring */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              {/* Multiple rotating rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="h-[450px] w-[450px] rounded-full border-2 border-dashed border-primary/15"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 rounded-full border border-dashed border-chart-2/10"
              />
              {/* Glowing ring pulse */}
              <motion.div
                animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-full border-2 border-primary/20"
              />
            </div>

            {/* Central hub - Penguin mascot with breathing effect */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative flex flex-col items-center"
              >
                {/* Glow rings */}
                <div className="absolute inset-0 h-32 w-32 rounded-full bg-gradient-radial from-primary/30 to-transparent blur-xl animate-pulse" style={{ animationDuration: '3s' }} />
                <div className="relative h-28 w-28 rounded-full bg-gradient-to-br from-primary/25 via-chart-2/15 to-chart-3/10 ring-4 ring-primary/15 backdrop-blur-sm shadow-xl flex items-center justify-center">
                  <Image 
                    src="/mascot.png" 
                    alt="小鹅" 
                    width={80} 
                    height={80}
                    style={{ width: 'auto', height: '80px' }}
                    className="drop-shadow-lg"
                  />
                </div>
                <div className="mt-3 text-center">
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    <Zap className="h-3.5 w-3.5" />
                    持续成长
                  </span>
                </div>
              </motion.div>
            </motion.div>

            {/* Cycle nodes - evenly distributed using trigonometry */}
            <div className="relative h-[450px] w-[450px] mx-auto">
              {cycleNodes.map((node, i) => {
                const { x, y } = getNodePosition(i, 175);
                return (
                  <motion.div
                    key={node.title}
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
                    whileInView={{ opacity: 1, x, y, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 + 0.3, duration: 0.5, type: 'spring', stiffness: 100 }}
                    className="absolute left-1/2 top-1/2"
                    style={{ transform: 'translate(-50%, -50%)' }}
                  >
                    <Link href={node.href} className="group block">
                      <motion.div
                        whileHover={{ scale: 1.15 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                        className="relative flex flex-col items-center text-center"
                      >
                        {/* Node glow pulse */}
                        <motion.div
                          animate={{ opacity: [0.2, 0.4, 0.2] }}
                          transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                          className={`absolute inset-0 h-20 w-20 rounded-full bg-gradient-radial from-primary/40 to-transparent blur-md`}
                        />
                        {/* Node circle */}
                        <div className={`relative h-[72px] w-[72px] rounded-full bg-gradient-to-br ${node.gradient} ring-3 ring-primary/30 shadow-lg transition-all duration-300 group-hover:ring-primary/50 group-hover:shadow-xl backdrop-blur-sm flex items-center justify-center`}>
                          <node.icon className="h-7 w-7 text-white drop-shadow-sm transition-transform group-hover:scale-110" />
                          {/* Step number badge */}
                          <div className="absolute -top-1.5 -right-1.5 h-6 w-6 rounded-full bg-background border-2 border-primary text-xs font-bold text-primary flex items-center justify-center shadow-sm">
                            {i + 1}
                          </div>
                        </div>
                        {/* Label */}
                        <div className="mt-2.5 max-w-[90px]">
                          <p className="text-sm font-semibold">{node.title}</p>
                          <p className="text-xs text-muted-foreground">{node.desc}</p>
                        </div>
                      </motion.div>
                    </Link>
                  </motion.div>
                );
              })}

              {/* Animated flow arrows between nodes */}
              {cycleNodes.map((_, i) => {
                const nextI = (i + 1) % cycleNodes.length;
                const { x: x1, y: y1 } = getNodePosition(i, 175);
                const { x: x2, y: y2 } = getNodePosition(nextI, 175);
                const midX = (x1 + x2) / 2;
                const midY = (y1 + y2) / 2;
                const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);
                
                return (
                  <motion.div
                    key={`arrow-${i}`}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 + 0.6 }}
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                    className="absolute left-1/2 top-1/2"
                    style={{ 
                      transform: `translate(calc(-50% + ${midX}px), calc(-50% + ${midY}px))`,
                    }}
                  >
                    <ArrowRight 
                      className="h-4 w-4 text-primary/50"
                      style={{ transform: `rotate(${angle}deg)` }}
                    />
                  </motion.div>
                );
              })}
            </div>

            {/* Cycle explanation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="mt-10 text-center"
            >
              <div className="inline-flex items-center gap-3 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/5 via-chart-2/5 to-chart-3/5 px-8 py-4 backdrop-blur-sm shadow-lg">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  className="flex items-center justify-center"
                >
                  <RefreshCw className="h-5 w-5 text-primary" />
                </motion.div>
                <div className="flex items-center gap-2.5 text-sm">
                  <span className="text-muted-foreground">完成一轮</span>
                  <motion.div 
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="h-4 w-4 text-primary" />
                  </motion.div>
                  <span className="font-semibold text-chart-2">画像更完善</span>
                  <motion.div 
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                  >
                    <ArrowRight className="h-4 w-4 text-chart-2" />
                  </motion.div>
                  <span className="font-semibold text-chart-3">匹配更精准</span>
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
