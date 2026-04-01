"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { 
  ArrowRight, Users, Sword, Shield, Map as MapIcon, Search, BookOpen, 
  ChevronDown, Flame, Skull, Target, Heart 
} from "lucide-react";
import { SearchBar } from "@/components/search-bar";

// Import data
import gameInfo from "@/data/game_info.json";
import characters from "@/data/characters.json";
import weapons from "@/data/weapons.json";
import enemies from "@/data/enemies.json";
import locations from "@/data/locations.json";

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // 视差效果
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.3], [0, 100]);
  const statsY = useTransform(scrollYProgress, [0, 0.3], [0, 50]);

  // 平滑滚动
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  interface StatItem {
    icon: React.ComponentType<{ className?: string }>;
    label: string;
    value: number;
    color: string;
  }

  const stats: StatItem[] = [
    { icon: Users, label: "角色", value: characters.characters.length, color: "from-[#c9a45c] to-[#d4b76a]" },
    { icon: Sword, label: "武器", value: weapons.weapons.length + weapons.melee_weapons.length, color: "from-red-400 to-red-500" },
    { icon: Skull, label: "敌人", value: enemies.enemy_types.length + enemies.human_enemies.length, color: "from-purple-400 to-purple-500" },
    { icon: MapIcon, label: "章节", value: locations.chapters.length, color: "from-blue-400 to-blue-500" },
  ];

  const features = [
    {
      title: "角色档案",
      description: "深入了解乔尔、艾莉等14位主要角色的背景故事与关系网络",
      icon: Users,
      href: "/characters",
      color: "bg-[#c9a45c]",
      size: "large"
    },
    {
      title: "武器装备",
      description: "全武器数据与升级路线",
      icon: Sword,
      href: "/weapons",
      color: "bg-red-400",
      size: "medium"
    },
    {
      title: "敌人图鉴",
      description: "感染者与人类敌人的详细资料",
      icon: Shield,
      href: "/enemies",
      color: "bg-purple-400",
      size: "medium"
    },
    {
      title: "章节攻略",
      description: "12个章节的完整流程",
      icon: MapIcon,
      href: "/chapters",
      color: "bg-blue-400",
      size: "medium"
    },
    {
      title: "全收集指南",
      description: "85+遗物、30个萤火虫吊坠、14本漫画书",
      icon: BookOpen,
      href: "/collectibles",
      color: "bg-green-400",
      size: "medium"
    },
    {
      title: "智能搜索",
      description: "快速查找任何游戏内容",
      icon: Search,
      href: "/search",
      color: "bg-pink-400",
      size: "small"
    },
  ];

  return (
    <div ref={containerRef} className="relative">
      {/* Hero Section - 全屏视差 */}
      <motion.section 
        className="h-screen flex items-center justify-center relative overflow-hidden"
        style={{ y: heroY, opacity: heroOpacity }}
      >
        {/* 动态背景层 */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#12121a] to-[#0a0a0f]" />
          
          {/* 漂浮粒子效果 */}
          <Particles />
          
          {/* 径向光晕 */}
          <motion.div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.03, 0.05, 0.03]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="w-full h-full bg-[#c9a45c] rounded-full blur-[150px]" />
          </motion.div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          {/* 主标题动画 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ y: textY }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-6"
            >
              <Flame className="w-16 h-16 text-[#c9a45c] mx-auto" />
            </motion.div>
            
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold text-white mb-6 tracking-tight">
              {"最后生还者".split("").map((char, charIndex) => (
                <motion.span
                  key={charIndex}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.5 + charIndex * 0.1,
                    ease: [0.215, 0.61, 0.355, 1]
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="text-xl md:text-2xl text-[#c9a45c] mb-4 font-serif tracking-[0.3em] uppercase"
            >
              The Last of Us Part I
            </motion.p>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="text-lg text-[#a0a0b0] max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            在虫草菌疫情摧毁文明的20年后，走私者乔尔受萤火虫组织委托，
            护送对感染免疫的14岁少女艾莉穿越疫情后的美国
          </motion.p>
          
          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
            className="mb-16"
          >
            <SearchBar />
          </motion.div>

          {/* Stats - 悬浮效果 */}
          <motion.div 
            style={{ y: statsY }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2 + index * 0.1 }}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                className="group cursor-pointer"
              >
                <div className="relative bg-[#12121a]/80 backdrop-blur border border-[#2a2a3a] rounded-2xl p-6 hover:border-[#c9a45c]/50 transition-all duration-300">
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity`} />
                  <div className="relative">
                    <motion.div 
                      className="flex justify-center mb-3"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <stat.icon className="w-8 h-8 text-[#c9a45c]" />
                    </motion.div>
                    <motion.div 
                      className="text-4xl font-bold text-white mb-1"
                      whileHover={{ scale: 1.1 }}
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-sm text-[#6b6b7b]">{stat.label}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* 滚动提示 */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-8 h-8 text-[#6b6b7b]" />
        </motion.div>
      </motion.section>

      {/* 故事背景区 - 视差 */}
      <StorySection />

      {/* Features Bento Grid */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
              探索指南
            </h2>
            <p className="text-[#6b6b7b] max-w-2xl mx-auto">
              最完整的《最后生还者1》攻略资源
            </p>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`
                  ${feature.size === "large" ? "md:col-span-2 md:row-span-2" : ""}
                  ${feature.size === "small" ? "md:col-span-1" : ""}
                `}
              >
                <Link href={feature.href}>
                  <motion.div
                    whileHover={{ scale: 0.98 }}
                    className={`
                      relative h-full bg-[#12121a] border border-[#2a2a3a] rounded-3xl p-8
                      overflow-hidden group cursor-pointer
                      hover:border-[#c9a45c]/50 transition-colors
                    `}
                  >
                    {/* 背景渐变 */}
                    <div className={`absolute inset-0 ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                    
                    {/* 装饰圆圈 */}
                    <motion.div
                      className={`absolute -right-12 -top-12 w-48 h-48 ${feature.color} rounded-full opacity-20 blur-3xl`}
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.3, 0.2]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />

                    <div className="relative h-full flex flex-col">
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                        className={`
                          w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6
                        `}
                      >
                        <feature.icon className="w-7 h-7 text-white" />
                      </motion.div>

                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#c9a45c] transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-[#6b6b7b] flex-grow">
                        {feature.description}
                      </p>

                      <motion.div
                        className="flex items-center text-[#c9a45c] mt-4"
                        initial={{ x: 0 }}
                        whileHover={{ x: 10 }}
                      >
                        <span className="text-sm font-medium">探索</span>
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </motion.div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 游戏特色展示 */}
      <FeaturesShowcase />

      {/* CTA Section */}
      <motion.section 
        className="py-32 px-4 relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#c9a45c]/5 to-transparent" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-6xl font-bold text-white mb-6"
          >
            开始你的旅程
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#a0a0b0] mb-12 max-w-2xl mx-auto text-lg"
          >
            从波士顿隔离区到盐湖城萤火虫实验室，
            <br />探索这段跨越美国的史诗旅程
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              href="/chapters"
              className="group inline-flex items-center gap-3 px-10 py-5 bg-[#c9a45c] text-[#0a0a0f] font-bold rounded-full hover:bg-[#d4b76a] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#c9a45c]/25"
            >
              <span>查看章节攻略</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}

// 漂浮粒子组件
function Particles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 1,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-[#c9a45c]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
}

// 故事背景区 - 视差滚动
function StorySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);

  return (
    <section ref={sectionRef} className="py-32 px-4 relative overflow-hidden">
      <motion.div 
        style={{ y, opacity }}
        className="max-w-5xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div style={{ scale }}>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
              故事背景
            </h2>
            <p className="text-lg text-[#a0a0b0] leading-relaxed mb-8">
              {gameInfo.game.story.premise}
            </p>
            <div className="flex flex-wrap gap-3">
              {gameInfo.game.story.themes.map((theme: string, index: number) => (
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="px-4 py-2 bg-[#1a1a24] border border-[#2a2a3a] text-[#c9a45c] rounded-full text-sm hover:border-[#c9a45c]/50 transition-colors cursor-default"
                >
                  {theme}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-[#c9a45c]/10 to-transparent rounded-full blur-3xl"
            />
            <div className="relative bg-[#12121a] border border-[#2a2a3a] rounded-3xl p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-[#0a0a0f] rounded-2xl">
                  <div className="text-3xl font-bold text-[#c9a45c] mb-2">2033</div>
                  <div className="text-sm text-[#6b6b7b]">故事开始</div>
                </div>
                <div className="text-center p-4 bg-[#0a0a0f] rounded-2xl">
                  <div className="text-3xl font-bold text-[#c9a45c] mb-2">20年</div>
                  <div className="text-sm text-[#6b6b7b]">疫情后</div>
                </div>
                <div className="text-center p-4 bg-[#0a0a0f] rounded-2xl">
                  <div className="text-3xl font-bold text-[#c9a45c] mb-2">美国</div>
                  <div className="text-sm text-[#6b6b7b]">横跨大陆</div>
                </div>
                <div className="text-center p-4 bg-[#0a0a0f] rounded-2xl">
                  <div className="text-3xl font-bold text-[#c9a45c] mb-2">95分</div>
                  <div className="text-sm text-[#6b6b7b]">Metacritic</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

// 游戏特色展示
function FeaturesShowcase() {
  const features = [
    { icon: Target, title: "精准射击", desc: "第三人称战术射击" },
    { icon: Heart, title: "情感叙事", desc: "震撼人心的故事" },
    { icon: Shield, title: "潜行生存", desc: "资源稀缺，每一步都要谨慎" },
    { icon: Skull, title: "恐怖氛围", desc: "感染者随时可能出现" },
  ];

  return (
    <section className="py-24 px-4 bg-[#12121a]">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl font-bold text-white mb-4">游戏特色</h2>
          <p className="text-[#6b6b7b]">为何这款游戏改变了行业标准</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-20 h-20 mx-auto mb-6 bg-[#0a0a0f] border border-[#2a2a3a] rounded-2xl flex items-center justify-center group-hover:border-[#c9a45c]/50 transition-colors"
              >
                <feature.icon className="w-10 h-10 text-[#c9a45c]" />
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-[#6b6b7b]">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
