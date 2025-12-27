
import React from 'react';

export const Culture: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-slate-900">思政融合：科技赋能文化自信</h2>
        <p className="mt-4 text-slate-600">探索现代科技如何让传统文化焕发新生</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
        <div>
          <span className="text-blue-600 font-bold tracking-widest text-sm uppercase mb-4 block">案例一</span>
          <h3 className="text-2xl font-bold mb-6 text-slate-900">AI助力文物保护与修复</h3>
          <p className="text-slate-600 leading-relaxed mb-6">
            以敦煌研究院为例，利用人工智能技术对受损壁画进行数字化修复和色彩还原。算法可以根据壁画的构图逻辑和历史资料，推演缺失部分的细节，实现了从“物理保存”到“数字传承”的跨越。
          </p>
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
            <p className="text-sm text-blue-800 font-medium italic">
              "这不仅是技术的展示，更是对民族灵魂的深度致敬与传承。"
            </p>
          </div>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
          <img src="https://picsum.photos/seed/culture1/800/600" alt="Culture AI" className="w-full h-auto" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center flex-row-reverse">
        <div className="order-2 md:order-1 rounded-3xl overflow-hidden shadow-2xl -rotate-3 hover:rotate-0 transition-transform duration-500">
          <img src="https://picsum.photos/seed/culture2/800/600" alt="Non-material heritage" className="w-full h-auto" />
        </div>
        <div className="order-1 md:order-2">
          <span className="text-cyan-600 font-bold tracking-widest text-sm uppercase mb-4 block">案例二</span>
          <h3 className="text-2xl font-bold mb-6 text-slate-900">大数据与非遗文化的全球传播</h3>
          <p className="text-slate-600 leading-relaxed mb-6">
            通过大数据分析全球用户对中国非物质文化遗产（如京剧、书法、丝绸之路文化）的兴趣点，制定精准的文化传播策略，助力中国文化走向世界，增强文化自信。
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-slate-50 rounded-xl">
              <div className="text-2xl font-bold text-slate-900">100+</div>
              <div className="text-xs text-slate-500">覆盖非遗项目</div>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-xl">
              <div className="text-2xl font-bold text-slate-900">1B+</div>
              <div className="text-xs text-slate-500">全球触达人次</div>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-24 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-10 text-center text-white">
        <h3 className="text-2xl font-bold mb-6">青年使命：科技报国</h3>
        <p className="max-w-3xl mx-auto text-blue-100 leading-relaxed">
          作为新时代的前沿科技专业学生，我们不仅要掌握冰冷的代码与算法，更要肩负起传承中华优秀传统文化的责任，用技术讲好中国故事。
        </p>
      </section>
    </div>
  );
};
