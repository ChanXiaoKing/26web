
import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* 头部：关于本站 */}
      <section className="mb-20 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-6">关于本平台</h2>
        <div className="max-w-3xl mx-auto text-slate-600 leading-relaxed space-y-4">
          <p>本平台是《Web前端开发》课程的实践成果，旨在通过数字化手段深度剖析前沿科技专业的内涵。我们致力于让每一位学习者都能在数据与代码的世界里，清晰地看见未来的轮廓。</p>
          <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-8 text-left bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <div>
              <h4 className="font-bold text-slate-800 mb-2">项目初衷</h4>
              <p className="text-sm">消除专业认知壁垒，为高校学子提供一站式、可视化的前沿科技专业指南，助力科学选课与职业规划。</p>
            </div>
            <div>
              <h4 className="font-bold text-slate-800 mb-2">版权说明</h4>
              <p className="text-sm">内容基于公开学术资料整理，UI采用 React + Tailwind 架构。个人学习用途请注明出处，严禁商用。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 公益板块：寻人启事 */}
      <section className="mb-20">
        <div className="bg-red-50 rounded-3xl p-10 border border-red-100 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-red-900 mb-2 italic">
              "除了上网，您还可以做更有意义的事情"
            </h3>
            <p className="text-sm text-red-700/70 mb-10 font-medium">—— 科技向善，爱不迷路</p>
            
            <div className="max-w-2xl mx-auto bg-white rounded-2xl p-6 shadow-sm border border-red-50 text-left">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-1/3 aspect-square bg-slate-100 rounded-xl flex items-center justify-center text-slate-300">
                   <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                </div>
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">寻人启事</span>
                    <h4 className="font-bold text-slate-900">姓名：[示例信息]</h4>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed mb-4">
                    失踪时间：202X年X月X日。最后出现在[详细地点]。<br/>
                    特征描述：身穿[衣服颜色]，身高约[XX]cm，[其他体貌特征描述]。
                  </p>
                  <div className="flex gap-2">
                    <button className="flex-grow py-2 bg-red-600 text-white text-xs font-bold rounded-lg hover:bg-red-700 transition-colors">提供线索</button>
                    <button className="px-4 py-2 border border-red-200 text-red-600 text-xs font-bold rounded-lg hover:bg-red-50 transition-colors">转发扩散</button>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[10px] text-slate-400 text-center">信息核实源：中国失踪人口档案库 (模拟数据)</p>
            </div>
          </div>
          <div className="absolute top-0 left-0 w-24 h-24 bg-red-200 opacity-20 rounded-full -ml-12 -mt-12"></div>
        </div>
      </section>

      {/* 底部：精简友情链接 */}
      <section className="text-center">
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">合作伙伴与友情链接</h4>
        <div className="flex flex-wrap justify-center gap-3">
          {[
            '中国教育科研网', '教育部专业百科', 'GitHub 开源社区', 
            'CSDN 开发者中心', 'Coursera 学院', 'W3C 标准组织'
          ].map((name, i) => (
            <span key={i} className="px-4 py-2 bg-white border border-slate-100 rounded-full text-xs text-slate-600 font-medium hover:border-blue-400 hover:text-blue-600 transition-all cursor-default">
              {name}
            </span>
          ))}
        </div>
      </section>

    </div>
  );
};
