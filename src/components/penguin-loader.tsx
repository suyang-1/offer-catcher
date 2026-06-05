'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

interface PenguinLoaderProps {
  /** 语境：不同场景使用不同的鼓励语 */
  context?: 'resume' | 'interview' | 'mentor' | 'smart-tags' | 'matching' | 'general';
  /** 尺寸变体 */
  size?: 'sm' | 'md' | 'lg';
  /** 是否显示在聊天气泡内（更紧凑） */
  inline?: boolean;
}

const messages: Record<string, string[]> = {
  resume: [
    '小鹅正在仔细阅读你的简历...',
    '逐字逐句分析中，放心交给小鹅吧！',
    '发现了不少亮点呢~',
    '正在整理技能和经历...',
    '快好了，小鹅在最后检查！',
    '你的简历比想象中更有料！',
  ],
  interview: [
    '面试官正在思考下一个问题...',
    '别紧张，深呼吸~',
    '小鹅相信你回答得很好！',
    '面试官对你的回答很感兴趣',
    '组织语言中，稍等一下~',
    '放轻松，当做聊天就好！',
  ],
  mentor: [
    '小鹅正在思考如何帮你...',
    '让我好好想想你的方向~',
    '每个人的路都独一无二！',
    '小鹅想给你最好的建议...',
    '慢慢来，我们一起探索~',
    '你的潜力比想象的大！',
  ],
  'smart-tags': [
    '小鹅正在理解你的描述...',
    '从你的描述中寻找闪光点~',
    '发现了一些适合你的标签！',
    '正在匹配最佳技能标签...',
    '小鹅的直觉很准的！',
  ],
  matching: [
    '小鹅正在计算匹配度...',
    '正在对比技能和岗位要求~',
    '逐项分析中，请稍候...',
    '匹配算法努力工作中！',
    '结果马上出来啦~',
  ],
  general: [
    '小鹅努力工作中...',
    '企鹅虽小，效率很高！',
    '请稍候，马上就好~',
    '加载中，别走开！',
    '小鹅在拼命赶路...',
  ],
};

export function PenguinLoader({ context = 'general', size = 'md', inline = false }: PenguinLoaderProps) {
  const [msgIndex, setMsgIndex] = useState(0);
  const contextMessages = messages[context] || messages.general;

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % contextMessages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [contextMessages.length]);

  const sizeMap = {
    sm: { penguin: 40, text: 'text-xs', gap: 'gap-2' },
    md: { penguin: 64, text: 'text-sm', gap: 'gap-3' },
    lg: { penguin: 96, text: 'text-base', gap: 'gap-4' },
  };

  const s = sizeMap[size];

  if (inline) {
    return (
      <div className="flex items-center gap-2">
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
          className="shrink-0"
        >
          <Image
            src="/mascot.png"
            alt="小鹅"
            width={28}
            height={28}
            style={{ width: 'auto', height: '28px' }}
          />
        </motion.div>
        <AnimatePresence mode="wait">
          <motion.span
            key={msgIndex}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="text-xs text-muted-foreground"
          >
            {contextMessages[msgIndex]}
          </motion.span>
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center ${s.gap}`}>
      {/* Penguin with floating animation */}
      <motion.div
        animate={{
          y: [0, -8, 0],
          rotate: [0, 2, -2, 0],
        }}
        transition={{
          y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
          rotate: { repeat: Infinity, duration: 3, ease: 'easeInOut' },
        }}
        className="relative"
      >
        <Image
          src="/mascot.png"
          alt="小鹅"
          width={s.penguin}
          height={s.penguin}
          style={{ width: 'auto', height: `${s.penguin}px` }}
        />
        {/* Shadow */}
        <motion.div
          animate={{ scale: [1, 0.85, 1], opacity: [0.15, 0.08, 0.15] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3/4 h-2 rounded-full bg-foreground"
        />
      </motion.div>

      {/* Rotating encouragement messages */}
      <div className="h-6 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={msgIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className={`${s.text} text-muted-foreground text-center`}
          >
            {contextMessages[msgIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Animated dots indicator */}
      <div className="flex gap-1.5">
        {contextMessages.map((_, i) => (
          <motion.div
            key={i}
            animate={{
              scale: msgIndex === i ? 1.3 : 0.7,
              opacity: msgIndex === i ? 1 : 0.3,
            }}
            transition={{ duration: 0.3 }}
            className="w-1.5 h-1.5 rounded-full bg-primary"
          />
        ))}
      </div>
    </div>
  );
}
