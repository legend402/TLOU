import Link from "next/link";
import { ArrowLeft, BookOpen, Medal, Scroll, Sparkles, Lock } from "lucide-react";
import collectibles from "@/data/collectibles.json";

export default function CollectiblesPage() {
  const types = collectibles.collectible_types;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#6b6b7b] hover:text-[#c9a45c] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回首页</span>
          </Link>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-[#c9a45c]/10 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-[#c9a45c]" />
            </div>
            <div>
              <h1 className="font-serif text-4xl font-bold text-white">全收集指南</h1>
              <p className="text-[#6b6b7b]">
                {types.reduce((acc, t) => acc + t.total_count, 0)}+ 收集品
              </p>
            </div>
          </div>
        </div>

        {/* Collectible Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {types.map((type) => (
            <CollectibleTypeCard key={type.id} type={type} />
          ))}
        </div>

        {/* Safes */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
            <Lock className="w-5 h-5 text-[#c9a45c]" />
            保险箱密码
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {collectibles.safes.map((safe) => (
              <div
                key={safe.id}
                className="bg-[#12121a] border border-[#2a2a3a] rounded-xl p-6 hover:border-[#c9a45c]/50 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{safe.name}</h3>
                    <p className="text-sm text-[#6b6b7b]">{safe.location}</p>
                  </div>
                  <span className="px-3 py-1 bg-[#c9a45c]/20 text-[#c9a45c] rounded-lg font-mono font-bold">
                    {safe.code}
                  </span>
                </div>
                <p className="text-sm text-[#6b6b7b]">
                  <span className="text-[#a0a0b0]">提示：</span>
                  {safe.code_hint}
                </p>
                <div className="mt-4 flex gap-2">
                  {safe.contents.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-1 bg-[#1a1a24] text-[#a0a0b0] rounded text-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Firefly Pendants */}
        <section>
          <h2 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
            <Medal className="w-5 h-5 text-[#c9a45c]" />
            萤火虫吊坠
            <span className="text-base font-normal text-[#6b6b7b]">({collectibles.firefly_pendants.total}个)</span>
          </h2>
          
          <div className="bg-[#12121a] border border-[#2a2a3a] rounded-xl overflow-hidden">
            <div className="max-h-96 overflow-y-auto">
              <table className="w-full">
                <thead className="bg-[#1a1a24] sticky top-0">
                  <tr>
                    <th className="text-left text-sm font-medium text-[#a0a0b0] p-4">成员姓名</th>
                    <th className="text-left text-sm font-medium text-[#a0a0b0] p-4">所在章节</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a2a3a]">
                  {collectibles.firefly_pendants.list.map((pendant, index) => (
                    <tr key={index} className="hover:bg-[#1a1a24]">
                      <td className="p-4 text-white">{pendant.name}</td>
                      <td className="p-4 text-[#6b6b7b]">{pendant.chapter}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function CollectibleTypeCard({ type }: { type: typeof collectibles.collectible_types[0] }) {
  const icons: Record<string, typeof BookOpen> = {
    artifacts: Scroll,
    firefly_pendants: Medal,
    training_manuals: BookOpen,
    comics: Sparkles,
    safes: Lock,
  };

  const Icon = icons[type.id] || BookOpen;

  return (
    <div className="bg-[#12121a] border border-[#2a2a3a] rounded-xl p-6 hover:border-[#c9a45c]/50 transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 bg-[#c9a45c]/10 rounded-lg flex items-center justify-center">
          <Icon className="w-6 h-6 text-[#c9a45c]" />
        </div>
        <span className="px-3 py-1 bg-[#c9a45c]/20 text-[#c9a45c] rounded-full text-sm font-bold">
          {type.total_count}
        </span>
      </div>
      
      <h3 className="text-xl font-semibold text-white mb-2">{type.name}</h3>
      <p className="text-sm text-[#6b6b7b] mb-4">{type.description}</p>

      {type.categories && (
        <div className="flex flex-wrap gap-2">
          {type.categories.map((cat) => (
            <span
              key={cat}
              className="px-2 py-1 bg-[#1a1a24] text-[#a0a0b0] rounded text-xs"
            >
              {cat}
            </span>
          ))}
        </div>
      )}

      {type.effects && (
        <div className="space-y-1">
          {type.effects.map((effect) => (
            <div key={effect} className="text-xs text-[#a0a0b0] flex items-center gap-2">
              <span className="w-1 h-1 bg-green-400 rounded-full" />
              {effect}
            </div>
          ))}
        </div>
      )}

      {type.series && (
        <div className="flex flex-wrap gap-2">
          {type.series.slice(0, 4).map((series) => (
            <span
              key={series}
              className="px-2 py-1 bg-[#1a1a24] text-[#a0a0b0] rounded text-xs"
            >
              {series}
            </span>
          ))}
          {type.series.length > 4 && (
            <span className="px-2 py-1 text-[#6b6b7b] text-xs">
              +{type.series.length - 4}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
