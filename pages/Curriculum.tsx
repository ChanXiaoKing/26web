
import React from 'react';

export const Curriculum: React.FC = () => {
  const steps = [
    { 
      stage: '大一：通识与思维构建', 
      desc: '夯实数学基础与编程逻辑，培养工程素养。',
      courses: ['数学分析/高等数学', '大学物理', 'Python程序设计', '离散数学', '科技伦理'],
      skills: ['逻辑思维', '基础编程', '科学素养'],
      icon: '🌱'
    },
    { 
      stage: '大二：专业核心支撑', 
      desc: '深入计算机底层原理与数据处理核心。',
      courses: ['数据结构', '算法设计与分析', '计算机组成原理', '概率论与数理统计', '面向对象编程'],
      skills: ['算法开发', '系统设计', '数据建模'],
      icon: '🧱'
    },
    { 
      stage: '大三：领域方向深耕', 
      desc: '针对六大前沿领域进行模块化进阶学习。',
      courses: ['人工智能导论', '大数据分布式计算', 'VR场景构建', '物联网协议分析', '智能机器人学'],
      skills: ['行业应用', '模型调优', '工程实践'],
      icon: '🚀'
    },
    { 
      stage: '大四：综合实践与产学研', 
      desc: '企业实习与毕业设计，完成校园到职场的跨越。',
      courses: ['毕业设计', '生产实习', '综合创新实训', '项目管理与标准'],
      skills: ['团队协作', '综合解题', '职业规范'],
      icon: '🏆'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-slate-900">课程体系全景解析</h2>
        <p className="mt-4 text-slate-600">阶梯式培养方案，从理论萌芽到产业应用</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {steps.map((item, idx) => (
          <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl">{item.icon}</span>
              <div>
                <h3 className="text-xl font-bold text-slate-900">{item.stage}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-3">核心课程</h4>
                <div className="flex flex-wrap gap-2">
                  {item.courses.map((c, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium border border-blue-100">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="pt-4 border-t border-slate-50">
                <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-3">获得能力</h4>
                <div className="flex gap-4">
                  {item.skills.map((s, i) => (
                    <div key={i} className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-slate-600">{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 bg-slate-50 rounded-3xl p-8 border border-slate-200">
        <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          学习路径建议
        </h3>
        <p className="text-slate-600 leading-relaxed text-sm">
          专业课程之间存在严密的逻辑关联。例如，在没有掌握《数据结构》前，不建议直接深研《机器学习》；《计算机组成原理》则是理解《物联网》感知层硬件的基础。建议遵循上述阶梯式方案进行学习规划。
        </p>
      </div>
    </div>
  );
};
