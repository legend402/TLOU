"use client";

import { useState, useMemo, useEffect } from "react";
import { Search, X, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Search data type
interface SearchItem {
  id: string;
  title: string;
  subtitle?: string;
  type: string;
  href: string;
}

// Import data
import gameInfo from "@/data/game_info.json";
import characters from "@/data/characters.json";
import weapons from "@/data/weapons.json";
import enemies from "@/data/enemies.json";
import locations from "@/data/locations.json";
import items from "@/data/items.json";

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Build search index
  const searchIndex = useMemo<SearchItem[]>(() => {
    const index: SearchItem[] = [];

    // Characters
    characters.characters.forEach((char) => {
      index.push({
        id: char.id,
        title: char.name,
        subtitle: char.english_name,
        type: "角色",
        href: `/characters#${char.id}`,
      });
    });

    // Weapons
    weapons.weapons.forEach((weapon) => {
      index.push({
        id: weapon.id,
        title: weapon.name,
        subtitle: weapon.english_name,
        type: "武器",
        href: `/weapons#${weapon.id}`,
      });
    });

    // Melee weapons
    weapons.melee_weapons.forEach((weapon) => {
      index.push({
        id: weapon.id,
        title: weapon.name,
        subtitle: weapon.english_name,
        type: "近战武器",
        href: `/weapons#${weapon.id}`,
      });
    });

    // Enemies
    enemies.enemy_types.forEach((enemy) => {
      index.push({
        id: enemy.id,
        title: enemy.name,
        subtitle: enemy.english_name,
        type: "感染者",
        href: `/enemies#${enemy.id}`,
      });
    });

    // Human enemies
    enemies.human_enemies.forEach((enemy) => {
      index.push({
        id: enemy.id,
        title: enemy.name,
        type: "人类敌人",
        href: `/enemies#${enemy.id}`,
      });
    });

    // Chapters
    locations.chapters.forEach((chapter) => {
      index.push({
        id: chapter.id,
        title: `${chapter.name} - ${chapter.subtitle}`,
        subtitle: chapter.english_name,
        type: "章节",
        href: `/chapters#${chapter.id}`,
      });
    });

    // Craftable items
    items.craftable_items.forEach((item) => {
      index.push({
        id: item.id,
        title: item.name,
        subtitle: item.english_name,
        type: "可制作物品",
        href: `/items#${item.id}`,
      });
    });

    return index;
  }, []);

  // Filter results
  const results = useMemo(() => {
    if (!query.trim()) return [];
    
    const lowerQuery = query.toLowerCase();
    return searchIndex
      .filter((item) =>
        item.title.toLowerCase().includes(lowerQuery) ||
        item.subtitle?.toLowerCase().includes(lowerQuery) ||
        item.type.toLowerCase().includes(lowerQuery)
      )
      .slice(0, 10);
  }, [query, searchIndex]);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b6b7b]" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="搜索角色、武器、敌人、章节..."
          className="w-full pl-12 pr-12 py-4 bg-[#12121a] border border-[#2a2a3a] rounded-xl text-white placeholder-[#6b6b7b] focus:outline-none focus:border-[#c9a45c] transition-colors"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setIsOpen(false);
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6b6b7b] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Results dropdown */}
      {isOpen && query.trim() && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 right-0 mt-2 bg-[#12121a] border border-[#2a2a3a] rounded-xl shadow-2xl z-50 overflow-hidden">
            {results.length > 0 ? (
              <div className="max-h-96 overflow-y-auto">
                {results.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      setIsOpen(false);
                      setQuery("");
                    }}
                    className="flex items-center gap-4 px-4 py-3 hover:bg-[#1a1a24] transition-colors border-b border-[#2a2a3a] last:border-0"
                  >
                    <span className="px-2 py-1 text-xs bg-[#2a2a3a] text-[#c9a45c] rounded">
                      {item.type}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium truncate">
                        {item.title}
                      </p>
                      {item.subtitle && (
                        <p className="text-[#6b6b7b] text-sm truncate">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="px-4 py-8 text-center">
                <p className="text-[#6b6b7b]">未找到相关内容</p>
                <p className="text-[#6b6b7b] text-sm mt-1">
                  尝试搜索其他关键词
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
