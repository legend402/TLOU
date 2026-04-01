import Link from "next/link";
import { Flame } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0a0a0f] border-t border-[#2a2a3a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Flame className="w-6 h-6 text-[#c9a45c]" />
              <span className="font-serif text-xl font-bold text-white">
                最后生还者
              </span>
            </Link>
            <p className="text-[#6b6b7b] text-sm leading-relaxed max-w-md">
              最完整的《最后生还者1》攻略资源站。包含角色详解、武器数据、敌人图鉴、全收集指南等丰富内容。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">快速导航</h3>
            <ul className="space-y-2">
              {[
                { href: "/characters", label: "角色介绍" },
                { href: "/weapons", label: "武器装备" },
                { href: "/enemies", label: "敌人图鉴" },
                { href: "/chapters", label: "章节攻略" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#6b6b7b] hover:text-[#c9a45c] text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4">资源</h3>
            <ul className="space-y-2">
              {[
                { href: "/collectibles", label: "收集品" },
                { href: "/search", label: "搜索" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#6b6b7b] hover:text-[#c9a45c] text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-[#2a2a3a] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#6b6b7b] text-sm">
            © 2026 The Last of Us Guide. 非官方网站，仅供学习交流。
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[#6b6b7b] text-xs">
              游戏版权归 Naughty Dog 和 Sony 所有
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
