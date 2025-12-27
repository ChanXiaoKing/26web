
import React from 'react';

export const Career: React.FC = () => {
  const jobs = [
    { role: 'AI算法工程师', major: '人工智能', salary: '25k-50k', requirement: '深度学习、强化学习', details: '从事深度学习模型的架构设计与参数优化。通常需要掌握PyTorch框架，并在自动驾驶、图像识别领域具备扎实的数学推导能力。' },
    { role: '商业数据分析师', major: '大数据管理', salary: '15k-30k', requirement: 'SQL、统计学决策', details: '负责将海量业务数据转化为可视化报告。核心在于SQL查询优化、商业敏锐度以及故事化汇报能力，广泛分布于金融与电商平台。' },
    { role: '大数据架构师', major: '数据科学', salary: '30k-60k', requirement: 'Hadoop/Spark、分布式', details: '构建稳定、可扩展的大数据处理中台。需要深入理解分布式系统定理，能熟练调优分布式数据库与流计算引擎。' },
    { role: 'VR/AR引擎开发', major: '虚拟现实', salary: '20k-40k', requirement: 'Unity3D、图形学', details: '利用3D引擎开发沉浸式内容。需要对图形渲染管线、空间音频有深度理解，在数字孪生与元宇宙社交领域应用广泛。' },
    { role: '智能机器人架构师', major: '智能科学', salary: '28k-55k', requirement: 'ROS、嵌入式AI', details: '开发具备环境感知能力的机器人。涉及多传感器融合、路径规划算法，在工业自动化、医疗手术机器人领域缺口巨大。' },
    { role: '物联网架构专家', major: '物联网', salary: '22k-45k', requirement: 'MQTT、云边协同', details: '设计低功耗、高可靠的物联网络。需要解决终端接入、海量并发与数据安全痛点，应用于智慧城市与智能电网。' }
  ];

  const bigTechRequirements = [
    {
      company: '华为 (Huawei)',
      focus: '昇腾AI与云底座',
      skills: ['MindSpore框架', 'CANN算子开发', 'OpenGauss数据库', '鸿蒙设备开发'],
      color: 'border-red-500'
    },
    {
      company: '阿里巴巴 (Alibaba)',
      focus: '超大规模计算',
      skills: ['Flink流计算', 'MaxCompute仓储', 'PolarDB调优', '大模型应用开发'],
      color: 'border-orange-500'
    },
    {
      company: '腾讯 (Tencent)',
      focus: '全真互联与游戏引擎',
      skills: ['Unreal Engine 5', '云原生架构 (K8s)', 'TRTC实时音视频', 'Go/C++ 高并发'],
      color: 'border-blue-500'
    },
    {
      company: '百度 (Baidu)',
      focus: '自动驾驶与认知AI',
      skills: ['飞桨 (PaddlePaddle)', 'Apollo平台组件', '知识图谱构建', '智能搜索算法'],
      color: 'border-blue-700'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-slate-900">就业导航与岗位直击</h2>
        <p className="mt-4 text-slate-600">无需点击，一目了然掌握六大前沿领域核心岗位</p>
      </div>

      {/* 岗位深度解析板块 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
        {jobs.map((job, idx) => (
          <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex flex-wrap justify-between items-start mb-4 gap-2">
              <div>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded uppercase tracking-wider">{job.major}</span>
                <h4 className="text-2xl font-bold text-slate-900 mt-2">{job.role}</h4>
              </div>
              <div className="text-xl font-bold text-emerald-600">{job.salary}</div>
            </div>
            <div className="mb-6">
              <p className="text-sm font-semibold text-slate-500 mb-2 uppercase tracking-tighter">技术要求：{job.requirement}</p>
              <div className="h-1 w-12 bg-blue-200 rounded"></div>
            </div>
            <div className="bg-slate-50 p-5 rounded-2xl">
              <h5 className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                岗位深度解析
              </h5>
              <p className="text-sm text-slate-600 leading-relaxed italic">{job.details}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 大厂技能要求板块 */}
      <section className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
        <div className="relative z-10">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">大厂专业技能图谱</h3>
            <p className="text-slate-400">紧跟行业巨头技术栈，打造核心职业竞争力</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {bigTechRequirements.map((tech, idx) => (
              <div key={idx} className={`bg-white/5 border-l-4 ${tech.color} p-8 rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-all`}>
                <div className="flex justify-between items-center mb-6">
                  <h4 className="text-xl font-bold">{tech.company}</h4>
                  <span className="text-xs font-medium text-slate-400 bg-slate-800 px-3 py-1 rounded-full">{tech.focus}</span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {tech.skills.map((skill, i) => (
                    <span key={i} className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg text-sm border border-white/5">
                      <svg className="w-3 h-3 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 p-6 bg-blue-600/20 border border-blue-500/30 rounded-2xl text-center">
            <p className="text-sm text-blue-200">
              💡 提示：虽然各厂技术栈有所差异，但基础理论（计算机网络、操作系统、数据结构）是通用的，建议在深耕特定框架前打好基本功。
            </p>
          </div>
        </div>
        
        {/* 背景装饰 */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
      </section>
    </div>
  );
};
