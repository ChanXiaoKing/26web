
import React from 'react';
import { PageType } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activePage: PageType;
  onNavigate: (page: PageType) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activePage, onNavigate }) => {
  const navItems = [
    { label: '首页', value: 'home' },
    { label: '专业介绍', value: 'major' },
    { label: '应用场景', value: 'scenarios' },
    { label: '课程体系', value: 'curriculum' },
    { label: '就业导航', value: 'career' },
    { label: '思政融合', value: 'culture' },
    { label: '关于', value: 'about' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header & Nav */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
                探索·未来科技
              </span>
            </div>
            
            <nav className="hidden md:flex space-x-2">
              {navItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => onNavigate(item.value as PageType)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activePage === item.value 
                      ? 'bg-blue-50 text-blue-600' 
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-white text-lg font-bold mb-4">关于本站</h3>
              <p className="text-sm leading-relaxed">
                本平台是为《Web前端开发》课程设计开发的专业认知门户，旨在通过技术实践探索前沿科技专业价值，培养新时代科技人才。
              </p>
            </div>
            <div>
              <h3 className="text-white text-lg font-bold mb-4">快捷链接</h3>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => onNavigate('major')} className="hover:text-blue-400">专业深度解析</button></li>
                <li><button onClick={() => onNavigate('career')} className="hover:text-blue-400">就业趋势洞察</button></li>
                <li><button onClick={() => onNavigate('about')} className="hover:text-blue-400">公益寻人板块</button></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white text-lg font-bold mb-4">制作者信息</h3>
              <ul className="space-y-2 text-sm">
                <li>姓名：[学生姓名]</li>
                <li>学号：[学生学号]</li>
                <li>专业：大数据管理与应用</li>
                <li>学校：[学校名称]</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs">
            <p>© 2024 专业探索课程设计项目. 版权所有.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
