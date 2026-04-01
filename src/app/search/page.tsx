import { SearchBar } from "@/components/search-bar";
import { Search } from "lucide-react";

export default function SearchPage() {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-[#c9a45c]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Search className="w-8 h-8 text-[#c9a45c]" />
          </div>
          <h1 className="font-serif text-4xl font-bold text-white mb-4">
            搜索
          </h1>
          <p className="text-[#6b6b7b]">
            搜索角色、武器、敌人、章节等游戏内容
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12">
          <SearchBar />
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { label: "角色", href: "/characters", count: "14" },
            { label: "武器", href: "/weapons", count: "19" },
            { label: "敌人", href: "/enemies", count: "8" },
            { label: "章节", href: "/chapters", count: "12" },
            { label: "收集品", href: "/collectibles", count: "140+" },
            { label: "机制", href: "/mechanics", count: "6" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="p-4 bg-[#12121a] border border-[#2a2a3a] rounded-xl text-center hover:border-[#c9a45c]/50 transition-all duration-300"
            >
              <div className="text-2xl font-bold text-[#c9a45c] mb-1">{item.count}</div>
              <div className="text-sm text-[#a0a0b0]">{item.label}</div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
