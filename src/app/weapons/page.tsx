"use client";

import Link from "next/link";
import { ArrowLeft, Sword, Target, Zap, Crosshair, ChevronRight } from "lucide-react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useState } from "react";
import weapons from "@/data/weapons.json";

export default function WeaponsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const categories = [
    { id: "all", label: "全部", count: weapons.weapons.length + weapons.melee_weapons.length },
    { id: "firearm", label: "枪械", count: weapons.weapons.filter(w => w.category === "长枪" || w.category === "手枪").length },
    { id: "melee", label: "近战", count: weapons.melee_weapons.length },
    { id: "special", label: "特殊", count: weapons.weapons.filter(w => w.type === "特殊武器").length },
  ];

  const filteredWeapons = selectedCategory && selectedCategory !== "all"
    ? weapons.weapons.filter(w => 
        selectedCategory === "firearm" ? (w.category === "长枪" || w.category === "手枪") :
        selectedCategory === "special" ? w.type === "特殊武器" :
        true
      )
    : weapons.weapons;

  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* 头部区域 - 更紧凑有层次 */}
      <div className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden mb-12">
        {/* 主背景渐变 */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#12121a] to-[#0a0a0f]" />
        
        {/* 径向光晕 */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#c9a45c_0%,_transparent_70%)] opacity-5" />
        
        {/* 武器网格背景纹理 */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(#c9a45c 1px, transparent 1px), linear-gradient(90deg, #c9a45c 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />
        
        {/* 装饰性武器轮廓 - 左侧 */}
        <motion.div 
          className="absolute left-[5%] top-1/2 -translate-y-1/2 opacity-[0.08]"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 0.08, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          aria-hidden="true"
        >
          <svg width="200" height="300" viewBox="0 0 200 300" fill="none" className="text-[#c9a45c]">
            <title>武器装饰</title>
            <path d="M100 20 L100 80 M85 80 L115 80 L110 200 L90 200 Z" stroke="currentColor" strokeWidth="2" fill="none"/>
            <circle cx="100" cy="40" r="15" stroke="currentColor" strokeWidth="2"/>
            <rect x="85" y="200" width="30" height="80" rx="3" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </motion.div>
        
        {/* 装饰性武器轮廓 - 右侧 */}
        <motion.div 
          className="absolute right-[5%] top-1/2 -translate-y-1/2 opacity-[0.08]"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 0.08, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          aria-hidden="true"
        >
          <svg width="200" height="300" viewBox="0 0 200 300" fill="none" className="text-[#c9a45c]">
            <title>武器装饰</title>
            <path d="M100 30 L100 100 M70 100 L130 100 L125 220 L75 220 Z" stroke="currentColor" strokeWidth="2" fill="none"/>
            <circle cx="100" cy="50" r="20" stroke="currentColor" strokeWidth="2"/>
            <rect x="75" y="220" width="50" height="50" rx="3" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </motion.div>
        
        {/* 装饰性准心 - 右上角 */}
        <motion.div 
          className="absolute right-[15%] top-[20%] opacity-[0.1]"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          aria-hidden="true"
        >
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="text-[#c9a45c]">
            <title>准心装饰</title>
            <circle cx="40" cy="40" r="35" stroke="currentColor" strokeWidth="1.5"/>
            <line x1="40" y1="5" x2="40" y2="20" stroke="currentColor" strokeWidth="1.5"/>
            <line x1="40" y1="60" x2="40" y2="75" stroke="currentColor" strokeWidth="1.5"/>
            <line x1="5" y1="40" x2="20" y2="40" stroke="currentColor" strokeWidth="1.5"/>
            <line x1="60" y1="40" x2="75" y2="40" stroke="currentColor" strokeWidth="1.5"/>
            <circle cx="40" cy="40" r="5" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
        </motion.div>
        
        {/* 装饰性准心 - 左下角 */}
        <motion.div 
          className="absolute left-[12%] bottom-[25%] opacity-[0.08]"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.08, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          aria-hidden="true"
        >
          <svg width="60" height="60" viewBox="0 0 80 80" fill="none" className="text-[#c9a45c]">
            <title>准心装饰</title>
            <circle cx="40" cy="40" r="35" stroke="currentColor" strokeWidth="1.5"/>
            <line x1="40" y1="5" x2="40" y2="20" stroke="currentColor" strokeWidth="1.5"/>
            <line x1="40" y1="60" x2="40" y2="75" stroke="currentColor" strokeWidth="1.5"/>
            <line x1="5" y1="40" x2="20" y2="40" stroke="currentColor" strokeWidth="1.5"/>
            <line x1="60" y1="40" x2="75" y2="40" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
        </motion.div>
        
        {/* 浮动弹药图标装饰 */}
        <motion.div 
          className="absolute left-[20%] top-[35%] opacity-[0.06]"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-3 h-12 rounded-full border border-[#c9a45c]" />
        </motion.div>
        <motion.div 
          className="absolute right-[22%] top-[40%] opacity-[0.05]"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <div className="w-2 h-8 rounded-full border border-[#c9a45c]" />
        </motion.div>
        <motion.div 
          className="absolute left-[28%] bottom-[30%] opacity-[0.05]"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <div className="w-2.5 h-10 rounded-full border border-[#c9a45c]" />
        </motion.div>
        
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[#6b6b7b] hover:text-[#c9a45c] transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回首页</span>
            </Link>
            
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight">
              生存武装
            </h1>
            
            {/* 装饰分隔线 */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#c9a45c]/50" />
              <div className="w-2 h-2 rotate-45 border border-[#c9a45c]/50" />
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#c9a45c]/50" />
            </div>
            
            <p className="text-lg md:text-xl text-[#6b6b7b] max-w-xl mx-auto leading-relaxed">
              在这场末日中，每一件武器都是你活下去的希望
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {/* 分类筛选 */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id === "all" ? null : cat.id)}
              className={`
                px-6 py-3 rounded-full border transition-all duration-300
                ${(selectedCategory === cat.id) || (cat.id === "all" && !selectedCategory)
                  ? "bg-[#c9a45c] border-[#c9a45c] text-[#0a0a0f] font-medium"
                  : "bg-transparent border-[#2a2a3a] text-[#a0a0b0] hover:border-[#c9a45c]/50"
                }
              `}
            >
              {cat.label}
              <span className="ml-2 text-sm opacity-70">({cat.count})</span>
            </button>
          ))}
        </div>

        {/* 武器展示 - 3D透视布局 */}
        <div className="space-y-24">
          {/* 枪械部分 */}
          {(!selectedCategory || selectedCategory === "all" || selectedCategory === "firearm" || selectedCategory === "special") && (
            <section>
              <div className="flex items-center gap-4 mb-12">
                <Target className="w-6 h-6 text-[#c9a45c]" />
                <h2 className="text-2xl font-bold text-white">枪械武器</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredWeapons.map((weapon, index) => (
                  <Weapon3DCard key={weapon.id} weapon={weapon} index={index} />
                ))}
              </div>
            </section>
          )}

          {/* 近战部分 */}
          {(!selectedCategory || selectedCategory === "all" || selectedCategory === "melee") && (
            <section>
              <div className="flex items-center gap-4 mb-12">
                <Zap className="w-6 h-6 text-[#c9a45c]" />
                <h2 className="text-2xl font-bold text-white">近战武器</h2>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {weapons.melee_weapons.map((weapon, index) => (
                  <MeleeWeaponCard key={weapon.id} weapon={weapon} index={index} />
                ))}
              </div>
            </section>
          )}

          {/* 工具等级 */}
          <section className="bg-[#12121a] border border-[#2a2a3a] rounded-3xl p-8 md:p-12">
            <div className="flex items-center gap-4 mb-8">
              <Crosshair className="w-6 h-6 text-[#c9a45c]" />
              <h2 className="text-2xl font-bold text-white">武器升级工具</h2>
            </div>
            
            <div className="relative">
              {/* 时间线 */}
              <div className="absolute top-8 left-0 right-0 h-0.5 bg-[#2a2a3a] hidden md:block" />
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                {weapons.upgrade_tools.map((tool, index) => (
                  <div key={tool.level} className="relative">
                    <div className="
                      w-16 h-16 mx-auto mb-4 rounded-full 
                      bg-[#c9a45c] flex items-center justify-center
                      text-[#0a0a0f] font-bold text-xl
                      relative z-10
                    ">
                      {tool.level}
                    </div>
                    <div className="text-center">
                      <h3 className="text-white font-medium mb-2">{tool.name}</h3>
                      <p className="text-sm text-[#6b6b7b] mb-2">{tool.unlocks}</p>
                      <p className="text-xs text-[#c9a45c]">{tool.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

// 3D透视武器卡片
function Weapon3DCard({ 
  weapon, 
  index 
}: { 
  weapon: typeof weapons.weapons[0]; 
  index: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="
        relative bg-[#12121a] border border-[#2a2a3a] rounded-2xl p-8
        hover:border-[#c9a45c]/50 transition-colors
        cursor-pointer group
      "
    >
      {/* 光泽效果 */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative" style={{ transform: "translateZ(20px)" }}>
        {/* 头部 */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-2xl font-bold text-white">{weapon.name}</h3>
              {weapon.upgradable && (
                <span className="px-2 py-1 bg-green-400/20 text-green-400 rounded text-xs">
                  可升级
                </span>
              )}
            </div>
            <p className="text-sm text-[#6b6b7b]">{weapon.english_name}</p>
          </div>
          <span className="px-3 py-1 bg-[#c9a45c]/20 text-[#c9a45c] rounded-full text-xs">
            {weapon.type}
          </span>
        </div>

        {/* 描述 */}
        <p className="text-[#a0a0b0] mb-6">{weapon.description}</p>

        {/* 属性可视化 */}
        <div className="space-y-4 mb-6">
          {weapon.stats.damage && (
            <WeaponStatBar 
              label="伤害" 
              value={weapon.stats.damage} 
              color="bg-red-400" 
            />
          )}
          {weapon.stats.accuracy && (
            <WeaponStatBar 
              label="精准度" 
              value={weapon.stats.accuracy} 
              color="bg-blue-400" 
            />
          )}
          {weapon.stats.rate_of_fire && (
            <WeaponStatBar 
              label="射速" 
              value={weapon.stats.rate_of_fire} 
              color="bg-yellow-400" 
            />
          )}
        </div>

        {/* 底部信息 */}
        <div className="pt-6 border-t border-[#2a2a3a] space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-[#6b6b7b]">弹药</span>
            <span className="text-white">{weapon.ammunition || "N/A"}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#6b6b7b]">获取位置</span>
            <span className="text-[#c9a45c]">{weapon.location}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// 武器属性条
function WeaponStatBar({ 
  label, 
  value, 
  color 
}: { 
  label: string; 
  value: string; 
  color: string;
}) {
  const levels: Record<string, number> = {
    "非常低": 20,
    "低": 30,
    "低-中": 40,
    "中等": 50,
    "中-高": 60,
    "高": 75,
    "非常高": 90,
    "极高": 100,
  };
  
  const percentage = levels[value] || 50;

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-[#6b6b7b]">{label}</span>
        <span className="text-white">{value}</span>
      </div>
      <div className="h-2 bg-[#2a2a3a] rounded-full overflow-hidden">
        <motion.div 
          className={`h-full ${color} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </div>
    </div>
  );
}

// 近战武器卡片 - 极简风格
function MeleeWeaponCard({ 
  weapon, 
  index 
}: { 
  weapon: typeof weapons.melee_weapons[0]; 
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.05, rotateY: 5 }}
      className="
        bg-[#12121a] border border-[#2a2a3a] rounded-xl p-6
        hover:border-[#c9a45c]/50 transition-all duration-300
        text-center group cursor-pointer
      "
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* 图标占位 */}
      <div className="
        w-16 h-16 mx-auto mb-4 rounded-full 
        bg-[#2a2a3a] flex items-center justify-center
        group-hover:bg-[#c9a45c]/20 transition-colors
      ">
        <Sword className="w-8 h-8 text-[#6b6b7b] group-hover:text-[#c9a45c] transition-colors" />
      </div>
      
      <h3 className="text-white font-medium mb-1">{weapon.name}</h3>
      <p className="text-xs text-[#6b6b7b] mb-3">{weapon.english_name}</p>
      
      <div className="space-y-1 text-xs">
        <div className="flex justify-between">
          <span className="text-[#6b6b7b]">伤害</span>
          <span className="text-white">{weapon.stats.damage}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#6b6b7b]">耐久</span>
          <span className="text-white">{weapon.stats.durability}</span>
        </div>
      </div>

      {weapon.upgradable && (
        <div className="mt-3 pt-3 border-t border-[#2a2a3a]">
          <span className="text-xs text-green-400">可升级</span>
        </div>
      )}
    </motion.div>
  );
}
