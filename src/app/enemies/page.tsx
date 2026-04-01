"use client";

import Link from "next/link";
import { ArrowLeft, Skull, AlertTriangle, Flame, Users, Shield } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import enemies from "@/data/enemies.json";

export default function EnemiesPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} className="relative">
      {/* 全屏Hero区 */}
      <div className="h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-900/10 via-[#0a0a0f] to-[#0a0a0f]" />
        
        <motion.div 
          style={{ opacity: useTransform(scrollYProgress, [0, 0.2], [1, 0]) }}
          className="relative z-10 text-center px-4"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#6b6b7b] hover:text-red-400 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回首页</span>
          </Link>
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Skull className="w-24 h-24 text-red-400 mx-auto mb-8" />
          </motion.div>
          
          <h1 className="font-serif text-6xl md:text-8xl font-bold text-white mb-6">
            威胁
          </h1>
          <p className="text-xl md:text-2xl text-red-400/80 max-w-2xl mx-auto">
            虫草菌感染摧毁了文明，人类和怪物之间，界限已变得模糊
          </p>
        </motion.div>

        {/* 滚动提示 */}
        <motion.div 
          style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-red-400/50 rounded-full flex justify-center">
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 h-3 bg-red-400 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </div>

      {/* 感染信息区 */}
      <section className="min-h-screen flex items-center py-24 px-4">
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-6 h-6 text-red-400" />
                <span className="text-red-400 font-medium">警告</span>
              </div>
              
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
                虫草菌感染
              </h2>
              <p className="text-lg text-[#a0a0b0] leading-relaxed mb-8">
                {enemies.infection_info.origin}
              </p>

              <div className="space-y-4">
                <h3 className="text-white font-medium mb-4">传播途径</h3>
                {enemies.infection_info.transmission.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-2 h-2 bg-red-400 rounded-full" />
                    <span className="text-[#a0a0b0]">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-red-400/5 border border-red-400/20 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-white mb-8 text-center">感染阶段</h3>
                <div className="space-y-6">
                  {[
                    { stage: "奔跑者", time: "0-2天", color: "bg-yellow-400" },
                    { stage: "潜行者", time: "2周-1年", color: "bg-orange-400" },
                    { stage: "点击者", time: "1年以上", color: "bg-red-400" },
                    { stage: "肿胀者", time: "数年", color: "bg-red-600" },
                  ].map((item, index) => (
                    <motion.div
                      key={item.stage}
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15 }}
                      className="flex items-center gap-4"
                    >
                      <div className={`w-4 h-4 ${item.color} rounded-full`} />
                      <div className="flex-1 h-0.5 bg-[#2a2a3a]" />
                      <div className="text-right">
                        <div className="text-white font-medium">{item.stage}</div>
                        <div className="text-sm text-[#6b6b7b]">{item.time}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 感染者展示 */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Skull className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <h2 className="font-serif text-4xl font-bold text-white mb-4">感染者</h2>
            <p className="text-[#6b6b7b]">曾经的人类，现在的怪物</p>
          </div>

          <div className="space-y-32">
            {enemies.enemy_types.map((enemy, index) => (
              <EnemyShowcase 
                key={enemy.id} 
                enemy={enemy} 
                index={index}
                reverse={index % 2 === 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 人类敌人 */}
      <section className="py-24 px-4 bg-[#12121a]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Users className="w-12 h-12 text-[#c9a45c] mx-auto mb-4" />
            <h2 className="font-serif text-4xl font-bold text-white mb-4">人类敌人</h2>
            <p className="text-[#6b6b7b]">有时，活人比死人更可怕</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {enemies.human_enemies.map((enemy, index) => (
              <motion.div
                key={enemy.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#0a0a0f] border border-[#2a2a3a] rounded-2xl p-8 hover:border-[#c9a45c]/50 transition-colors"
              >
                <h3 className="text-2xl font-bold text-white mb-4">{enemy.name}</h3>
                <p className="text-[#a0a0b0] mb-6">{enemy.description}</p>

                {enemy.behavior && (
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-[#6b6b7b] mb-3">行为特征</h4>
                    <div className="flex flex-wrap gap-2">
                      {enemy.behavior.map((b) => (
                        <span
                          key={b}
                          className="px-3 py-1 bg-[#1a1a24] text-[#a0a0b0] rounded-full text-sm"
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {enemy.weaknesses && (
                  <div>
                    <h4 className="text-sm font-medium text-green-400 mb-3">弱点</h4>
                    <div className="flex flex-wrap gap-2">
                      {enemy.weaknesses.map((w) => (
                        <span
                          key={w}
                          className="px-3 py-1 bg-green-400/10 text-green-400 rounded-full text-sm"
                        >
                          {w}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 战斗技巧 */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Shield className="w-12 h-12 text-[#c9a45c] mx-auto mb-4" />
            <h2 className="font-serif text-4xl font-bold text-white mb-4">生存指南</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <CombatTipsCard
              title="通用技巧"
              icon={Shield}
              tips={enemies.combat_tips.general}
              color="text-[#c9a45c]"
            />
            <CombatTipsCard
              title="对抗感染者"
              icon={Skull}
              tips={enemies.combat_tips.infected}
              color="text-red-400"
            />
            <CombatTipsCard
              title="对抗人类"
              icon={Users}
              tips={enemies.combat_tips.humans}
              color="text-blue-400"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

// 感染者展示组件
function EnemyShowcase({ 
  enemy, 
  index,
  reverse 
}: { 
  enemy: typeof enemies.enemy_types[0]; 
  index: number;
  reverse: boolean;
}) {
  const threatColors: Record<string, string> = {
    "中等": "text-yellow-400",
    "高": "text-orange-400",
    "非常高": "text-red-400",
    "极高": "text-red-500",
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}
    >
      {/* 内容区 */}
      <div className={reverse ? 'lg:order-2' : ''}>
        <div className="flex items-center gap-4 mb-6">
          <span className="text-6xl font-bold text-[#1a1a24]">0{index + 1}</span>
          <div>
            <h3 className="text-4xl font-bold text-white mb-2">{enemy.name}</h3>
            <p className="text-[#6b6b7b]">{enemy.english_name}</p>
          </div>
        </div>

        <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium mb-6 ${threatColors[enemy.threat_level || ""] || "text-gray-400"} bg-[#1a1a24]`}>
          威胁等级: {enemy.threat_level}
        </div>

        <p className="text-lg text-[#a0a0b0] leading-relaxed mb-8">
          {enemy.description}
        </p>

        <div className="grid grid-cols-2 gap-6">
          {enemy.appearance && enemy.appearance.length > 0 && (
            <div>
              <h4 className="text-white font-medium mb-3">外观特征</h4>
              <ul className="space-y-2">
                {enemy.appearance.map((item) => (
                  <li key={item} className="text-sm text-[#6b6b7b] flex items-start gap-2">
                    <span className="w-1 h-1 bg-red-400 rounded-full mt-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {enemy.weaknesses && enemy.weaknesses.length > 0 && (
            <div>
              <h4 className="text-green-400 font-medium mb-3">弱点</h4>
              <ul className="space-y-2">
                {enemy.weaknesses.map((item) => (
                  <li key={item} className="text-sm text-[#6b6b7b] flex items-start gap-2">
                    <span className="w-1 h-1 bg-green-400 rounded-full mt-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {enemy.strategy && (
          <div className="mt-8 p-6 bg-[#12121a] border border-[#2a2a3a] rounded-xl">
            <h4 className="text-[#c9a45c] font-medium mb-2">应对策略</h4>
            <p className="text-[#a0a0b0]">{enemy.strategy}</p>
          </div>
        )}
      </div>

      {/* 视觉区 - 占位符 */}
      <div className={reverse ? 'lg:order-1' : ''}>
        <div className="aspect-square bg-[#12121a] border border-[#2a2a3a] rounded-3xl flex items-center justify-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-red-400/5 to-transparent" />
          <Skull className="w-32 h-32 text-[#2a2a3a] group-hover:text-red-400/20 transition-colors duration-500" />
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#0a0a0f] to-transparent">
            <p className="text-sm text-[#6b6b7b]">{enemy.infection_time}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// 战斗技巧卡片
function CombatTipsCard({ 
  title, 
  icon: Icon, 
  tips,
  color 
}: { 
  title: string; 
  icon: typeof Shield; 
  tips: string[];
  color: string;
}) {
  return (
    <div className="bg-[#12121a] border border-[#2a2a3a] rounded-2xl p-8">
      <div className="flex items-center gap-3 mb-6">
        <Icon className={`w-6 h-6 ${color}`} />
        <h3 className="text-xl font-bold text-white">{title}</h3>
      </div>
      
      <ul className="space-y-4">
        {tips.map((tip, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start gap-3"
          >
            <span className={`w-1.5 h-1.5 ${color.replace('text-', 'bg-')} rounded-full mt-2`} />
            <span className="text-[#a0a0b0]">{tip}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
