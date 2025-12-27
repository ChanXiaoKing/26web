
import React from 'react';
import { PageType } from '../types';

interface HomeProps {
  onNavigate: (page: PageType) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const majors = [
    { title: '人工智能', icon: '🤖', desc: '模拟人类智能，涵盖机器学习、计算机视觉等核心技术。', color: 'border-blue-500' },
    { title: '大数据管理与应用', icon: '📈', desc: '专注数据资产管理与商业智能，驱动企业科学决策。', color: 'border-cyan-500' },
    { title: '数据科学与大数据技术', icon: '🧬', desc: '侧重数据挖掘算法、分布式处理与海量数据建模。', color: 'border-indigo-500' },
    { title: '虚拟现实技术', icon: '🥽', desc: '打造沉浸式3D交互空间，涵盖图形渲染与人机交互。', color: 'border-purple-500' },
    { title: '智能科学与技术', icon: '🧠', desc: '交叉融合脑科学与工程技术，构建自主智能系统。', color: 'border-emerald-500' },
    { title: '物联网工程', icon: '📡', desc: '万物互联，打通感知、传输与应用层的全链路技术。', color: 'border-orange-500' }
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Banner / Hero Section */}
      <section className="relative h-[550px] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1600" 
          alt="Tech Hero" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/40 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white max-w-2xl leading-tight">
            探索六大前沿科技 <br/>
            <span className="text-cyan-400">塑造数字化未来</span>
          </h1>
          <p className="mt-6 text-xl text-slate-300 max-w-xl">
            一站式了解大数据、人工智能、虚拟现实等核心专业，构建你的职业梦想图谱。
          </p>
          <div className="mt-10 flex gap-4">
            <button 
              onClick={() => onNavigate('major')}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg transition-all"
            >
              进入专业导航
            </button>
          </div>
        </div>
      </section>

      {/* Video Introduction Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <span className="text-blue-500 font-bold tracking-widest text-sm uppercase mb-4 block">专业初探</span>
              <h2 className="text-3xl font-bold text-white mb-6">前沿技术视界</h2>
              <p className="text-slate-400 leading-relaxed mb-8">
                直观感受人工智能、虚拟现实与物联网在现代社会中的融合应用。这段视频将带你领略未来科技如何重构工业、医疗与生活形态。
              </p>
              <div className="flex items-center gap-4">
                 <div className="flex -space-x-2">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                      <div key={i} className={`w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-700`}></div>
                    ))}
                 </div>
                 <span className="text-slate-500 text-sm">全栈科技人才培养体系</span>
              </div>
            </div>
            <div className="relative aspect-video lg:aspect-auto h-full min-h-[300px] bg-black">
              <video 
                className="w-full h-full object-cover opacity-80"
                poster="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80"
                controls
                muted
                loop
                playsInline
              >
                <source src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-circuit-board-1549-large.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Majors Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">核心探索领域</h2>
          <p className="mt-4 text-slate-600">聚焦最具竞争力的六大前沿专业</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {majors.map((item, idx) => (
            <div key={idx} className={`bg-white p-8 rounded-2xl shadow-sm border-t-4 ${item.color} hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer`}>
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">{item.desc}</p>
              <button 
                onClick={() => onNavigate('major')}
                className="text-blue-600 font-semibold text-sm hover:underline"
              >
                深度解析 →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Statistics Module */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-12">前沿专业发展指标</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div><div className="text-4xl font-bold mb-2">25%</div><div className="text-blue-100 text-sm">岗位需求增速</div></div>
            <div><div className="text-4xl font-bold mb-2">80%</div><div className="text-blue-100 text-sm">数字化覆盖率</div></div>
            <div><div className="text-4xl font-bold mb-2">40k</div><div className="text-blue-100 text-sm">核心专家薪酬 (CNY)</div></div>
            <div><div className="text-4xl font-bold mb-2">100%</div><div className="text-blue-100 text-sm">国家政策导向</div></div>
          </div>
        </div>
      </section>
    </div>
  );
};
