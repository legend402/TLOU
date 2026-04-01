"use client";

import Link from "next/link";
import { ArrowLeft, Users, Heart, Skull, Quote } from "lucide-react";
import { motion } from "framer-motion";
import characters from "@/data/characters.json";

export default function CharactersPage() {
  // 获取主角和重要角色
  const protagonists = characters.characters.filter(
    (c) => c.role === "主角" || c.role === "双主角"
  );
  const majorSupporting = characters.characters.filter(
    (c) => c.role === "重要配角"
  );
  const supporting = characters.characters.filter(
    (c) => c.role === "配角" || c.role === "配角/反派"
  );
  const antagonists = characters.characters.filter(
    (c) => c.role === "反派"
  );

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#6b6b7b] hover:text-[#c9a45c] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回首页</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#c9a45c]/10 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-[#c9a45c]" />
            </div>
            <div>
              <h1 className="font-serif text-4xl font-bold text-white">生存者们</h1>
              <p className="text-[#6b6b7b]">在这个破碎的世界里，每个人都有自己的故事</p>
            </div>
          </div>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="space-y-8">
          {/* 主角区 - 大卡片 */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <Heart className="w-5 h-5 text-[#c9a45c]" />
              <h2 className="text-xl font-semibold text-white">主角</h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {protagonists.map((char, index) => (
                <motion.div
                  key={char.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <CharacterBentoCard character={char} size="large" />
                </motion.div>
              ))}
            </div>
          </section>

          {/* 重要配角 - 紧凑网格 */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-5 h-5 text-[#c9a45c]" />
              <h2 className="text-xl font-semibold text-white">重要配角</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {majorSupporting.map((char, index) => (
                <motion.div
                  key={char.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <CharacterBentoCard 
                    character={char} 
                    size="compact" 
                  />
                </motion.div>
              ))}
            </div>
          </section>

          {/* 其他角色 - 紧凑网格 */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-5 h-5 text-[#6b6b7b]" />
              <h2 className="text-xl font-semibold text-white">其他角色</h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[...supporting, ...antagonists].map((char, index) => (
                <motion.div
                  key={char.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 + index * 0.05 }}
                >
                  <CharacterMiniCard character={char} />
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

// Bento风格大卡片
function CharacterBentoCard({ 
  character, 
  size 
}: { 
  character: typeof characters.characters[0]; 
  size: "large" | "compact";
}) {
  const isDeceased = character.status === "已故";
  
  return (
    <div 
      className={`
        relative h-full bg-[#12121a] border border-[#2a2a3a] rounded-2xl overflow-hidden 
        group hover:border-[#c9a45c]/50 transition-all duration-500
        ${isDeceased ? 'opacity-80' : ''}
      `}
    >
      {/* 背景渐变 */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a24] via-transparent to-transparent" />
      
      {/* 内容区 */}
      <div className={`
        relative h-full flex flex-col
        ${size === "large" ? "p-7" : "p-5"}
      `}>
        {/* 头部信息 */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h3 className={`
                font-serif font-bold text-white
                {size === "large" ? "text-2xl" : "text-lg"}
                ${isDeceased ? 'line-through text-[#6b6b7b]' : ''}
              `}>
                {character.name}
              </h3>
              {isDeceased && <Skull className="w-5 h-5 text-red-400" />}
            </div>
            <p className="text-[#6b6b7b] text-sm">{character.english_name}</p>
          </div>
          <span className={`
            px-3 py-1 rounded-full text-xs font-medium
            ${character.role === "主角" || character.role === "双主角" 
              ? "bg-[#c9a45c]/20 text-[#c9a45c]" 
              : "bg-[#2a2a3a] text-[#a0a0b0]"}
          `}>
            {character.role}
          </span>
        </div>

        {/* 背景故事 */}
        <p className={`
          text-[#a0a0b0] leading-relaxed mb-6 flex-grow
          {size === "large" ? "text-sm line-clamp-4" : "text-xs line-clamp-3"}
        `}>
          {character.background}
        </p>

        {/* 性格标签 - 紧凑版只显示 2 个 */}
        {character.personality && (
          <div className="flex flex-wrap gap-1 mb-4">
            {character.personality.slice(0, size === "large" ? 4 : 2).map((trait) => (
              <span
                key={trait}
                className="px-2 py-1 bg-[#1a1a24] border border-[#2a2a3a] text-[#a0a0b0] rounded-full text-xs"
              >
                {trait}
              </span>
            ))}
          </div>
        )}

        {/* 底部信息 */}
        <div className="pt-3 border-t border-[#2a2a3a] space-y-1">
          {character.occupation && (
            <div className="flex justify-between text-xs">
              <span className="text-[#6b6b7b]">职业</span>
              <span className="text-white">{character.occupation}</span>
            </div>
          )}
          <div className="flex justify-between text-xs">
            <span className="text-[#6b6b7b]">状态</span>
            <span className={character.status.includes("存活") ? "text-green-400" : "text-red-400"}>
              {character.status}
            </span>
          </div>
        </div>
      </div>

      {/* 装饰性角落 */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-[#c9a45c]/5 rounded-bl-full" />
    </div>
  );
}

// 迷你卡片
function CharacterMiniCard({ character }: { character: typeof characters.characters[0] }) {
  const isDeceased = character.status === "已故";
  
  return (
    <div className="
      bg-[#12121a] border border-[#2a2a3a] rounded-xl p-4
      hover:border-[#c9a45c]/50 hover:-translate-y-1 transition-all duration-300
      group cursor-pointer
    ">
      <div className="flex items-center gap-3 mb-2">
        <div className={`
          w-10 h-10 rounded-full flex items-center justify-center text-lg
          ${character.role === "主角" || character.role === "双主角" 
            ? "bg-[#c9a45c]/20 text-[#c9a45c]" 
            : character.role === "反派" 
              ? "bg-red-400/20 text-red-400"
              : "bg-[#2a2a3a] text-[#a0a0b0]"}
        `}>
          {character.name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className={`font-medium text-white truncate ${isDeceased ? 'line-through text-[#6b6b7b]' : ''}`}>
            {character.name}
          </h4>
          <p className="text-xs text-[#6b6b7b]">{character.role}</p>
        </div>
      </div>
      
      {isDeceased && (
        <div className="mt-2 text-xs text-red-400/70">
          已故
        </div>
      )}
    </div>
  );
}
