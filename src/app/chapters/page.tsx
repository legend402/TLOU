"use client";

import Link from "next/link";
import { ArrowLeft, Map as MapIcon, ChevronLeft, ChevronRight, Package } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import locations from "@/data/locations.json";

export default function ChaptersPage() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [showLeftFade, setShowLeftFade] = useState(false);
  const [showRightFade, setShowRightFade] = useState(true);

  // 检查滚动位置以显示/隐藏渐变
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const checkScroll = () => {
      setShowLeftFade(container.scrollLeft > 0);
      setShowRightFade(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 10
      );
    };

    container.addEventListener("scroll", checkScroll);
    checkScroll();
    return () => container.removeEventListener("scroll", checkScroll);
  }, []);

  // 滚动到指定章节 - 使卡片居中显示
  const scrollToChapter = (index: number) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    
    const cardElement = container.querySelector(`[data-chapter-index="${index}"]`) as HTMLElement;
    if (!cardElement) return;
    
    // 计算卡片居中所需的滚动位置
    const containerWidth = container.clientWidth;
    const cardWidth = cardElement.offsetWidth;
    const cardOffset = cardElement.offsetLeft;
    const scrollPosition = cardOffset - (containerWidth / 2) + (cardWidth / 2);
    
    container.scrollTo({
      left: scrollPosition,
      behavior: "smooth"
    });
    
    setActiveChapter(index);
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* 固定头部 */}
      <div className="fixed top-16 left-0 right-0 z-40 bg-[#0a0a0f]/95 backdrop-blur-md border-b border-[#2a2a3a]">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[#6b6b7b] hover:text-[#c9a45c] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回</span>
            </Link>
            
            <div className="flex items-center gap-4">
              <h1 className="font-serif text-xl font-bold text-white">末日旅程</h1>
              <span className="text-[#6b6b7b] text-sm">{activeChapter + 1} / {locations.chapters.length}</span>
            </div>

            {/* 导航按钮 */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToChapter(Math.max(0, activeChapter - 1))}
                disabled={activeChapter === 0}
                className="p-2 rounded-lg bg-[#12121a] border border-[#2a2a3a] text-[#6b6b7b] hover:text-white hover:border-[#c9a45c]/50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToChapter(Math.min(locations.chapters.length - 1, activeChapter + 1))}
                disabled={activeChapter === locations.chapters.length - 1}
                className="p-2 rounded-lg bg-[#12121a] border border-[#2a2a3a] text-[#6b6b7b] hover:text-white hover:border-[#c9a45c]/50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 水平滚动章节区 - 渐进加载效果 */}
      <div className="relative pt-6">
        {/* 时间线背景条 */}
        <div className="absolute top-[88px] left-0 right-0 h-0.5 bg-[#2a2a3a] z-0" />
        
        {/* 左右渐变遮罩 - 加宽以平滑过渡 */}
        <div 
          className={`absolute left-0 top-0 bottom-0 w-48 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/80 to-transparent z-20 pointer-events-none transition-opacity duration-300 ${showLeftFade ? 'opacity-100' : 'opacity-0'}`}
        />
        <div 
          className={`absolute right-0 top-0 bottom-0 w-48 bg-gradient-to-l from-[#0a0a0f] via-[#0a0a0f]/80 to-transparent z-20 pointer-events-none transition-opacity duration-300 ${showRightFade ? 'opacity-100' : 'opacity-0'}`}
        />

        {/* 滚动容器 */}
        <div 
          ref={scrollContainerRef}
          className="overflow-x-auto overflow-y-hidden mt-[48px] scrollbar-hide relative z-10"
          style={{ scrollBehavior: 'smooth' }}
        >
          <div className="flex gap-8 px-[calc(50vw-150px)] py-6" style={{ width: 'max-content' }}>
            {locations.chapters.map((chapter, index) => (
              <ChapterJourneyCard
                key={chapter.id}
                chapter={chapter}
                index={index}
                isActive={index === activeChapter}
                onClick={() => setActiveChapter(index)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 章节进度指示器 - 融合设计 */}
      <div className="max-w-4xl mx-auto px-4 pb-8">
        <div className="relative h-6 flex items-center">
          {/* 背景进度条 */}
          <div className="absolute left-0 right-0 h-1 bg-[#2a2a3a] rounded-full" />
          
          {/* 激活进度条 */}
          <motion.div 
            className="absolute left-0 h-1 bg-gradient-to-r from-[#c9a45c] to-[#d4b76a] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(activeChapter / (locations.chapters.length - 1)) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
          
          {/* 章节指示点 - 分布在线条上 */}
          <div className="relative w-full flex justify-between items-center">
            {locations.chapters.map((chapter, index) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => scrollToChapter(index)}
                className={`relative flex items-center justify-center transition-all duration-300 ${
                  index === activeChapter ? 'z-10' : 'z-0'
                }`}
                aria-label={`跳转到第${index + 1}章`}
              >
                {/* 未激活：小圆点 */}
                <div className={`
                  rounded-full transition-all duration-300
                  ${index === activeChapter 
                    ? 'w-8 h-3 bg-[#c9a45c] shadow-lg shadow-[#c9a45c]/30' 
                    : 'w-2 h-2 bg-[#3a3a4a] hover:bg-[#4a4a5a] hover:scale-125'}
                `} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 当前章节详情 */}
      <div className="max-w-4xl mx-auto px-4 pb-24">
        {/* 连接线到详情卡片 */}
        <div className="flex justify-center mb-6">
          <div className="w-0.5 h-8 bg-gradient-to-b from-[#c9a45c]/50 to-transparent" />
        </div>
        
        <motion.div
          key={activeChapter}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative"
        >
          {/* 顶部装饰线 */}
          <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#c9a45c]/30 to-transparent" />
          
          <div className="bg-[#12121a]/80 backdrop-blur-sm border border-[#2a2a3a] rounded-2xl p-8 hover:border-[#c9a45c]/20 transition-colors duration-300">
            <CurrentChapterDetail chapter={locations.chapters[activeChapter]} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function ChapterJourneyCard({ 
  chapter, 
  index, 
  isActive,
  onClick 
}: { 
  chapter: typeof locations.chapters[0]; 
  index: number;
  isActive: boolean;
  onClick: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-100px" });
  
  const totalCollectibles =
    chapter.collectibles.artifacts +
    chapter.collectibles.firefly_pendants +
    chapter.collectibles.training_manuals +
    chapter.collectibles.comics;

  return (
    <motion.div
      ref={ref}
      data-chapter-index={index}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0.5, y: 10 }}
      transition={{ duration: 0.5, delay: index * 0.03 }}
      className={`
        relative w-[300px] flex-shrink-0 cursor-pointer
        ${isActive ? 'scale-105' : 'scale-100 hover:scale-[1.03]'}
        transition-transform duration-300
      `}
    >
      {/* 时间线节点指示器 */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
        <div className={`
          w-3 h-3 rounded-full border-2 transition-all duration-300
          ${isActive 
            ? 'bg-[#c9a45c] border-[#c9a45c] scale-125' 
            : 'bg-[#0a0a0f] border-[#2a2a3a] group-hover:border-[#c9a45c]/50'}
        `} />
      </div>
      
      <div className={`
        bg-[#12121a] border rounded-2xl p-5 transition-all duration-300 mt-6
        ${isActive 
          ? 'border-[#c9a45c] shadow-lg shadow-[#c9a45c]/10 bg-[#16161f]' 
          : 'border-[#2a2a3a] hover:border-[#c9a45c]/40 hover:bg-[#14141c]'}
      `}>
        {/* 章节号 */}
        <div className="flex items-center justify-between mb-3">
          <div className={`
            w-9 h-9 rounded-full flex items-center justify-center text-base font-bold transition-all duration-300
            ${isActive ? 'bg-[#c9a45c] text-[#0a0a0f]' : 'bg-[#1a1a24] text-[#6b6b7b] border border-[#2a2a3a]'}
          `}>
            {index + 1}
          </div>
          <span className="text-xs text-[#6b6b7b] font-medium">{chapter.year}</span>
        </div>

        {/* 标题 */}
        <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">{chapter.subtitle}</h3>
        <p className="text-xs text-[#c9a45c] mb-3 font-medium">{chapter.name}</p>
        
        {/* 地点 */}
        <div className="flex items-center gap-1.5 text-xs text-[#6b6b7b] mb-3">
          <MapIcon className="w-3 h-3 flex-shrink-0" />
          <span className="truncate">{chapter.location}</span>
        </div>

        {/* 统计 */}
        <div className="flex gap-3 text-xs pt-3 border-t border-[#2a2a3a]/60">
          {totalCollectibles > 0 && (
            <div className="flex items-center gap-1 text-[#a0a0b0]">
              <Package className="w-3 h-3" />
              <span>{totalCollectibles}</span>
            </div>
          )}
          <div className="text-[#5b5b6b] text-xs flex-1 text-right">
            点击查看详情
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CurrentChapterDetail({ chapter }: { chapter: typeof locations.chapters[0] }) {
  return (
    <div>
      {/* 头部 */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-sm text-[#c9a45c]">{chapter.name}</span>
            <span className="text-xs text-[#6b6b7b]">{chapter.year}</span>
          </div>
          <h2 className="font-serif text-3xl font-bold text-white mb-2">
            {chapter.subtitle}
          </h2>
          <p className="text-[#6b6b7b] text-sm">{chapter.english_name}</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-2 text-[#6b6b7b] text-sm">
            <MapIcon className="w-4 h-4" />
            <span>{chapter.location}</span>
          </div>
        </div>
      </div>

      {/* 描述 */}
      <p className="text-[#a0a0b0] leading-relaxed mb-8">
        {chapter.description}
      </p>

      {/* 区域划分 */}
      {chapter.sections && chapter.sections.length > 0 && (
        <div className="mb-8">
          <h3 className="text-sm font-medium text-[#6b6b7b] mb-3">区域划分</h3>
          <div className="flex flex-wrap gap-2">
            {chapter.sections.map((section) => (
              <span
                key={section}
                className="px-3 py-1.5 bg-[#1a1a24] border border-[#2a2a3a] text-white rounded-lg text-sm"
              >
                {section}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 收集品详情 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <CollectibleStat 
          label="遗物" 
          value={chapter.collectibles.artifacts} 
          color="text-[#c9a45c]" 
        />
        <CollectibleStat 
          label="萤火虫吊坠" 
          value={chapter.collectibles.firefly_pendants} 
          color="text-green-400" 
        />
        <CollectibleStat 
          label="训练手册" 
          value={chapter.collectibles.training_manuals} 
          color="text-blue-400" 
        />
        <CollectibleStat 
          label="漫画书" 
          value={chapter.collectibles.comics} 
          color="text-purple-400" 
        />
      </div>

      {/* 关键事件 */}
      {chapter.notable_events && chapter.notable_events.length > 0 && (
        <div className="border-t border-[#2a2a3a] pt-6">
          <h3 className="text-sm font-medium text-[#6b6b7b] mb-4">关键事件</h3>
          <div className="space-y-2">
            {chapter.notable_events.map((event, eventIndex) => (
              <div 
                key={`${eventIndex}-${event.slice(0, 20)}`}
                className="flex items-start gap-3 p-3 bg-[#1a1a24] rounded-lg"
              >
                <div className="w-5 h-5 rounded-full bg-[#c9a45c]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs text-[#c9a45c] font-bold">{eventIndex + 1}</span>
                </div>
                <p className="text-[#a0a0b0] text-sm">{event}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 武器获取 */}
      {chapter.weapons_obtained && chapter.weapons_obtained.length > 0 && (
        <div className="border-t border-[#2a2a3a] pt-6 mt-6">
          <h3 className="text-sm font-medium text-[#6b6b7b] mb-4">本章节获取武器</h3>
          <div className="flex flex-wrap gap-2">
            {chapter.weapons_obtained.map((weapon) => (
              <span
                key={weapon}
                className="px-3 py-1.5 bg-[#c9a45c]/10 border border-[#c9a45c]/30 text-[#c9a45c] rounded-lg text-sm"
              >
                {weapon}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function CollectibleStat({ 
  label, 
  value, 
  color 
}: { 
  label: string; 
  value: number; 
  color: string;
}) {
  return (
    <div className="bg-[#1a1a24] rounded-lg p-3 text-center">
      <div className={`text-xl font-bold ${color}`}>{value}</div>
      <div className="text-xs text-[#6b6b7b] mt-0.5">{label}</div>
    </div>
  );
}
