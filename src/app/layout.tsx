import type { Metadata } from 'next';
import { HydrationGuard } from '@/components/hydration-guard';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Offer捕手 | 智能求职匹配平台',
    template: '%s | Offer捕手',
  },
  description: '通过结构化建模用户能力与岗位需求，结合匹配算法与交互设计，实现可解释、可优化的求职决策平台。',
  keywords: ['求职', '匹配', 'Offer', '能力画像', '岗位分析', '职业规划'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-background font-sans antialiased">
        <HydrationGuard>{children}</HydrationGuard>
      </body>
    </html>
  );
}
