'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Target, Briefcase, BarChart3, Sliders, ArrowRight, Sparkles, FileText, MessageSquare, RefreshCw, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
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

;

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

      {/* Dynamic Cycle Flow - Main Module Entry */}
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
          <div className="relative mx-auto h-[500px] w-[500px]">
            {/* 轨道圆环 */}
            <div className="absolute inset-0">
              {/* 外圈虚线轨道 */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20"
              />
              {/* 内圈虚线 */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-[16px] rounded-full border border-dashed border-chart-2/10"
              />
              {/* 发光环 */}
              <motion.div
                animate={{ scale: [1, 1.02, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-full border-2 border-primary/30"
              />
            </div>

            {/* 中心企鹅 */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                animate={{ scale: [1, 1.08, 1] }}
                className="relative flex flex-col items-center"
              >
                <div className="absolute inset-0 h-32 w-32 rounded-full bg-gradient-radial from-primary/30 to-transparent blur-xl animate-pulse" style={{ animationDuration: '3s' }} />
                <div className="relative h-24 w-24 rounded-full bg-gradient-to-br from-primary/25 via-chart-2/15 to-chart-3/10 ring-4 ring-primary/15 backdrop-blur-sm shadow-xl flex items-center justify-center">
                  <Image 
                    src="/mascot.png" 
                    alt="小鹅" 
                    width={70} 
                    height={70}
                    style={{ width: 'auto', height: '70px' }}
                    className="drop-shadow-lg"
                  />
                </div>
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  <Zap className="h-3 w-3" />
                  持续成长
                </span>
              </motion.div>
            </div>

            {/* 7个节点 - 均匀分布在轨道上 */}
            {/* 轨道半径 = 250px (500/2)，节点位于轨道外缘 */}
            {cycleNodes.map((node, i) => {
              // 7个节点均匀分布，每个间隔 360/7 ≈ 51.43度
              // 从顶部(-90度)开始顺时针排列
              const deg = (i * 360 / 7) - 90;
              // 轨道半径250px，节点向外延伸，让节点中心在轨道线上
              const radius = 250;
              // 计算节点中心的绝对位置
              const nodeX = 250 + Math.cos(deg * Math.PI / 180) * radius;
              const nodeY = 250 + Math.sin(deg * Math.PI / 180) * radius;
              
              return (
                <motion.div
                  key={node.title}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3, duration: 0.5, type: 'spring' }}
                  className="absolute"
                  style={{
                    left: `${nodeX}px`,
                    top: `${nodeY}px`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <Link href={node.href} className="group block">
                    <motion.div
                      whileHover={{ scale: 1.15 }}
                      className="relative flex flex-col items-center text-center"
                    >
                      {/* 节点发光 */}
                      <motion.div
                        animate={{ opacity: [0.2, 0.4, 0.2] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                        className="absolute h-16 w-16 rounded-full bg-primary/30 blur-lg"
                      />
                      {/* 节点圆形 */}
                      <div className={`relative h-14 w-14 rounded-full bg-gradient-to-br ${node.gradient} ring-2 ring-white/30 shadow-lg flex items-center justify-center transition-all group-hover:shadow-xl group-hover:ring-white/50`}>
                        <node.icon className="h-6 w-6 text-white drop-shadow" />
                        {/* 序号 */}
                        <div className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-background border-2 border-primary text-xs font-bold text-primary flex items-center justify-center">
                          {i + 1}
                        </div>
                      </div>
                      {/* 标签 */}
                      <div className="mt-1.5">
                        <p className="text-xs font-semibold">{node.title}</p>
                        <p className="text-xs text-muted-foreground">{node.desc}</p>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })}

            {/* 流动箭头 */}
            {cycleNodes.map((_, i) => {
              const nextI = (i + 1) % 7;
              const deg1 = (i * 360 / 7) - 90;
              const deg2 = (nextI * 360 / 7) - 90;
              const radius = 250;
              
              // 两个节点位置
              const x1 = 250 + Math.cos(deg1 * Math.PI / 180) * radius;
              const y1 = 250 + Math.sin(deg1 * Math.PI / 180) * radius;
              const x2 = 250 + Math.cos(deg2 * Math.PI / 180) * radius;
              const y2 = 250 + Math.sin(deg2 * Math.PI / 180) * radius;
              
              // 中点位置
              const midX = (x1 + x2) / 2;
              const midY = (y1 + y2) / 2;
              // 箭头角度
              const arrowDeg = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
              
              return (
                <motion.div
                  key={`arrow-${i}`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
                  className="absolute"
                  style={{
                    left: `${midX}px`,
                    top: `${midY}px`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <ArrowRight 
                    className="h-4 w-4 text-primary/50"
                    style={{ transform: `rotate(${arrowDeg}deg)` }}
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
