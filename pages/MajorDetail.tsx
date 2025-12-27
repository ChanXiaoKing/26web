
import React from 'react';

const MajorCard = ({ title, icon, color, intro, competencies, image }: any) => (
  <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 mb-12">
    <div className="flex items-center gap-4 mb-6">
      <span className={`px-3 py-1 rounded-full text-sm font-bold ${color}`}>热门专业</span>
      <h2 className="text-3xl font-bold text-slate-900">{icon} {title}</h2>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <img src={image} alt={title} className="w-full h-72 object-cover rounded-xl mb-4 shadow-inner" />
      </div>
      <div className="flex flex-col justify-center">
        <h3 className="text-xl font-bold text-slate-800 mb-3">核心定位</h3>
        <p className="text-slate-600 leading-relaxed mb-6">{intro}</p>
        <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
          <h4 className="font-bold text-slate-800 mb-3">专业核心竞争力</h4>
          <ul className="grid grid-cols-1 gap-2">
            {competencies.map((c: string, idx: number) => (
              <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export const MajorDetail: React.FC = () => {
  const majorData = [
    {
      title: "人工智能",
      icon: "🤖",
      color: "bg-blue-100 text-blue-600",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
      intro: "研究、开发用于模拟、延伸和扩展人的智能的理论、方法、技术。涉及深度学习、自然语言处理等。",
      competencies: ["深度学习算法开发", "机器视觉系统构建", "自然语言处理能力", "智能系统集成"]
    },
    {
      title: "大数据管理与应用",
      icon: "📈",
      color: "bg-cyan-100 text-cyan-600",
      image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&q=80&w=800",
      intro: "融合管理学、数学与计算机科学。重点在于如何从管理维度挖掘数据资产的商业价值。",
      competencies: ["数据资产治理", "商业分析预测", "数据驱动决策", "管理信息系统优化"]
    },
    {
      title: "数据科学与大数据技术",
      icon: "🧬",
      color: "bg-indigo-100 text-indigo-600",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      intro: "侧重于底层的技术架构与算法实现。研究如何从海量数据中提取有价值的信息。",
      competencies: ["分布式存储(Hadoop/Spark)", "数据挖掘与机器学习", "海量数据清洗", "大数据运维"]
    },
    {
      title: "虚拟现实技术",
      icon: "🥽",
      color: "bg-purple-100 text-purple-600",
      image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=800",
      intro: "通过计算机图形学构建沉浸式虚拟世界，结合人机交互技术实现全感官体验。",
      competencies: ["3D引擎开发(Unity/UE)", "交互逻辑设计", "空间图形渲染", "VR/AR设备底层开发"]
    },
    {
      title: "智能科学与技术",
      icon: "🧠",
      color: "bg-emerald-100 text-emerald-600",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
      intro: "探索脑认知、机器感知等智能机理，研发具有自主感知、决策、学习能力的智能软硬件。",
      competencies: ["认知科学基础", "智能机器人系统", "类脑计算系统", "模式识别技术"]
    },
    {
      title: "物联网工程",
      icon: "📡",
      color: "bg-orange-100 text-orange-600",
      image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=800",
      intro: "实现人、机、物的全方位互联。涉及传感器技术、嵌入式系统与网络通信协议。",
      competencies: ["传感器网络设计", "嵌入式硬件开发", "短距离通信协议", "云边端系统架构"]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12 border-b border-slate-200 pb-8 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">前沿科技专业百科</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">深度解析六大战略性新兴专业，助力您在数字时代精准定位个人学业与职业方向。</p>
      </div>
      
      <div className="space-y-4">
        {majorData.map((major, index) => (
          <MajorCard key={index} {...major} />
        ))}
      </div>
    </div>
  );
};
