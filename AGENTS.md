# AGENTS.md - 鹅滴offer

## 项目概述

鹅滴offer是一个智能求职匹配平台，通过结构化建模用户能力与岗位需求，结合匹配算法与交互设计，实现可解释、可优化的求职决策。同时集成AI面试模拟和职业规划导师功能，提供全方位求职支持。

## 技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI 组件**: shadcn/ui (基于 Radix UI)
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand (persist middleware)
- **Animation**: Framer Motion
- **Charts**: Progress bars (shadcn/ui Progress)
- **Database**: Supabase (PostgreSQL)
- **AI**: coze-coding-dev-sdk (LLM/FetchUrl/S3Storage)

## 目录结构

```
├── src/
│   ├── app/
│   │   ├── page.tsx              # 首页 - 功能入口
│   │   ├── layout.tsx            # 全局布局
│   │   ├── globals.css           # 全局样式与主题变量
│   │   ├── profile/page.tsx      # 用户画像构建页
│   │   ├── jobs/page.tsx         # 岗位浏览页
│   │   ├── result/page.tsx       # 匹配结果页
│   │   ├── simulator/page.tsx    # 模拟优化页
│   │   ├── resume/page.tsx       # 简历分析页
│   │   ├── interview/page.tsx    # HR模拟面试页
│   │   ├── mentor/page.tsx       # 职业规划导师页
│   │   └── api/
│   │       ├── jobs/route.ts     # GET /api/jobs
│   │       ├── user/route.ts     # POST /api/user
│   │       ├── match/route.ts    # POST /api/match
│   │       ├── seed/route.ts     # POST /api/seed
│   │       ├── resume/route.ts   # POST /api/resume
│   │       ├── interview/route.ts # POST /api/interview
│   │       ├── mentor/route.ts   # POST /api/mentor
│   │       └── smart-tags/route.ts # POST /api/smart-tags
│   ├── components/
│   │   ├── ui/                   # Shadcn UI 组件库
│   │   ├── header.tsx            # 共享导航栏
│   │   ├── confetti.tsx          # 撒花动画组件
│   │   └── hydration-guard.tsx   # SSR/Client 水合保护
│   ├── lib/
│   │   ├── store.ts              # Zustand 全局状态
│   │   ├── matching.ts           # 匹配算法核心
│   │   └── utils.ts              # 工具函数
│   └── storage/database/
│       ├── shared/schema.ts      # Drizzle 数据库表定义
│       └── supabase-client.ts    # Supabase 客户端
```

## API 接口

| 接口 | 方法 | 说明 |
|------|------|------|
| `/api/jobs` | GET | 获取岗位列表 |
| `/api/user` | POST | 创建用户画像 |
| `/api/match` | POST | 计算匹配结果 |
| `/api/seed` | POST | 初始化岗位种子数据 |
| `/api/resume` | POST | AI简历分析（LLM） |
| `/api/smart-tags` | POST | AI智能打标签（LLM） |
| `/api/interview` | POST | HR模拟面试（LLM流式） |
| `/api/mentor` | POST | 职业规划导师对话（LLM流式） |

## 匹配算法

```
MatchScore = 0.5 × 技能匹配 + 0.3 × 性格匹配 + 0.2 × 偏好匹配
```

- 技能匹配 = 0.4 × 覆盖率 + 0.6 × 匹配度
- 性格匹配 = 余弦相似度
- 偏好匹配 = 城市/工作风格加权

## 数据库表

- `user_profiles` - 用户画像 (skills/personality/preference 为 JSONB)
- `job_profiles` - 岗位数据 (skills_required/personality_fit/preference 为 JSONB)
- `match_records` - 匹配记录

## 包管理

仅使用 pnpm，禁止 npm/yarn。

## 开发规范

- 所有组件使用 TypeScript strict 模式
- 使用 shadcn/ui 语义化主题变量，禁止硬编码颜色
- Zustand store 使用 persist middleware 持久化到 localStorage
- HydrationGuard 组件处理 SSR/Client 水合问题
