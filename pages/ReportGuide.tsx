
import React from 'react';

export const ReportGuide: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div className="bg-slate-900 p-8 text-white">
          <h2 className="text-2xl font-bold mb-2">课程设计报告撰写指南</h2>
          <p className="text-slate-400 text-sm">助力学生梳理开发思路，输出高质量报告</p>
        </div>
        
        <div className="p-8 space-y-10">
          {/* Section 1 */}
          <section>
            <h3 className="flex items-center gap-2 text-xl font-bold text-slate-900 mb-4">
              <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">1</span>
              项目背景与意义
            </h3>
            <div className="bg-slate-50 p-6 rounded-xl text-sm text-slate-600 leading-relaxed">
              <p className="mb-2 font-bold text-slate-700">内容要点：</p>
              <ul className="list-disc list-inside space-y-1">
                <li>阐述前沿科技（AI、大数据等）在当今社会的重要性。</li>
                <li>说明开发本平台的必要性：解决新生或跨专业学生对前沿科技认知的不足。</li>
                <li>融入思政教育：提升学生的行业责任感与文化自信。</li>
              </ul>
            </div>
          </section>

          {/* Section 2 */}
          <section>
            <h3 className="flex items-center gap-2 text-xl font-bold text-slate-900 mb-4">
              <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">2</span>
              需求分析与规划
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="border border-slate-200 p-4 rounded-xl">
                <h4 className="font-bold mb-2 text-slate-800">功能需求</h4>
                <p>需要实现专业介绍、场景展示、课程梳理、就业指南、思政案例等模块的展示与交互。</p>
              </div>
              <div className="border border-slate-200 p-4 rounded-xl">
                <h4 className="font-bold mb-2 text-slate-800">非功能需求</h4>
                <p>页面响应式布局（适配移动端）、极致的视觉科技感、流畅的页面跳转交互。</p>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section>
            <h3 className="flex items-center gap-2 text-xl font-bold text-slate-900 mb-4">
              <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">3</span>
              技术实现
            </h3>
            <div className="bg-slate-900 text-slate-300 p-6 rounded-xl font-mono text-xs">
              <p className="text-blue-400 mb-2">// 技术栈描述</p>
              <p>Structure: HTML5 Semantic Elements</p>
              <p>Style: CSS3 / Tailwind Utility Classes</p>
              <p>Interaction: Vanilla JavaScript / React Logic</p>
              <p className="mt-4 text-blue-400 mb-2">// 核心交互实现示例</p>
              <p>const handleNavigate = (page) => setCurrentPage(page);</p>
              <p>// 运用响应式设计原则确保跨端兼容性</p>
            </div>
          </section>

          {/* Section 4 */}
          <section>
            <h3 className="flex items-center gap-2 text-xl font-bold text-slate-900 mb-4">
              <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">4</span>
              总结与展望
            </h3>
            <div className="bg-blue-50 p-6 rounded-xl text-sm text-blue-800 italic">
              "通过本项目，我不仅深化了对Web前端核心技术的理解，更在专业探索的过程中明确了未来的发展方向，坚定了科技报国的理想信念。"
            </div>
          </section>

          <div className="pt-8 border-t border-slate-100 text-center">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-colors">
              导出报告模板 (PDF)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
