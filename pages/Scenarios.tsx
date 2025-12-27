
import React from 'react';

export const Scenarios: React.FC = () => {
  const cases = [
    { title: 'AI辅助诊断', industry: '人工智能', image: 'https://picsum.photos/seed/ai-sc/600/400', description: '深度学习模型辅助影像科医生识别病灶，缩短诊断时间并提高准确度。' },
    { title: '智慧政务决策', industry: '大数据管理', image: 'https://picsum.photos/seed/bdm-sc/600/400', description: '通过人口与经济指标的实时动态管理，助力城市规划与社会保障精准投放。' },
    { title: '精准气象预测', industry: '数据科学', image: 'https://picsum.photos/seed/ds-sc/600/400', description: '利用海量历史气象数据，通过分布式计算实现对极端天气的分钟级预警。' },
    { title: '沉浸式外科手术实训', industry: '虚拟现实', image: 'https://picsum.photos/seed/vr-sc/600/400', description: '医学生在高度仿真的VR环境下练习复杂手术操作，大幅降低临床风险。' },
    { title: '仿生假肢智能控制', industry: '智能科学', image: 'https://picsum.photos/seed/ist-sc/600/400', description: '通过解析神经信号，让假肢如同原生肢体般自然运动，展现了认知科学的魅力。' },
    { title: '工业互联无人机巡检', industry: '物联网', image: 'https://picsum.photos/seed/iot-sc/600/400', description: '传感器实时回传线路状态，无人机结合边缘计算技术实现全天候自动化巡回检测。' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-slate-900">跨界融合：技术落地全景</h2>
        <p className="mt-4 text-slate-600">从实验室到现实生活，六大技术正在重塑世界</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cases.map((item, idx) => (
          <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg transition-all">
            <div className="relative h-48">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20"></div>
              <span className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-xs font-bold text-blue-600">
                #{item.industry}
              </span>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-bold mb-3 text-slate-900">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
