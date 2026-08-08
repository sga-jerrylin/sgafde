import React, { useState } from 'react';
import { InspectorData } from '../types';
import { Terminal, Shield, Cpu, History, Code, CheckCircle2 } from 'lucide-react';

interface NodeInspectorProps {
  inspectorData: InspectorData;
}

type TabType = 'definition' | 'prompt' | 'io' | 'capabilities' | 'policy' | 'versions';

export const NodeInspector: React.FC<NodeInspectorProps> = ({ inspectorData }) => {
  const [activeTab, setActiveTab] = useState<TabType>('prompt');

  return (
    <aside className="w-[280px] min-w-[280px] max-w-[280px] h-full bg-white border-l border-[#E2E8F0] flex flex-col shrink-0 z-30 font-sans">
      {/* Header */}
      <div className="p-3 border-b border-[#E2E8F0] bg-white">
        <div className="text-[11px] uppercase font-bold text-slate-400 mb-0.5">节点检查器</div>
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800">{inspectorData.nodeTitle}</h3>
          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-teal-50 text-[#0D9488] border border-teal-200 uppercase">
            {inspectorData.status}
          </span>
        </div>
      </div>

      {/* Tabs Row */}
      <div className="flex border-b border-slate-100 bg-white">
        {(['prompt', 'capabilities', 'policy', 'definition', 'io', 'versions'] as TabType[]).map((tab) => {
          const tabLabels: Record<TabType, string> = {
            prompt: 'Prompt',
            capabilities: '能力',
            policy: '策略',
            definition: '定义',
            io: 'I/O',
            versions: '版本',
          };
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-center text-[10px] cursor-pointer transition-colors ${
                isActive
                  ? 'font-bold text-[#0D9488] border-b-2 border-[#0D9488]'
                  : 'font-medium text-slate-400 hover:text-slate-700'
              }`}
            >
              {tabLabels[tab]}
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4 text-[11px]">
        {activeTab === 'prompt' && (
          <>
            {/* System Prompt */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                System Prompt
              </label>
              <div className="p-2 bg-slate-50 border border-slate-200 rounded text-[11px] leading-relaxed text-slate-600 font-serif italic select-text">
                您是一个核心调度专家。根据用户输入的内容，判断其是需要进行实时数据查询、知识库搜索还是通用对话。分析{' '}
                <span className="bg-teal-50 text-teal-800 px-1 rounded border border-teal-200 font-mono font-semibold not-italic">
                  &#123;&#123;user_query&#125;&#123;
                </span>
                ，调度相关 Sub-Agent 节点进行协同。
              </div>
            </div>

            {/* Runtime / Scene Variables */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                Runtime Variables
              </label>
              <div className="space-y-1.5 font-mono text-[10px]">
                <div className="flex justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-500">Tenant ID</span>
                  <span className="font-semibold text-slate-700">{inspectorData.sceneContext.tenantId}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-500">Max Retries</span>
                  <span className="font-semibold text-slate-700">{inspectorData.sceneContext.maxRetries}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-500">Environment</span>
                  <span className="font-semibold text-slate-700">{inspectorData.sceneContext.environment}</span>
                </div>
              </div>
            </div>

            {/* Skill Injections */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">
                Skill Injections
              </label>
              <div className="p-2 bg-slate-50 border border-slate-200 rounded font-mono text-[10px] text-slate-600 space-y-1">
                {inspectorData.skillInjections.map((line, idx) => (
                  <div key={idx} className={line.startsWith('<') ? 'text-slate-400' : 'text-teal-700 font-medium pl-2'}>
                    {line}
                  </div>
                ))}
              </div>
            </div>

            {/* Safe Variables Table */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">
                Safe Variables Table
              </label>
              <table className="w-full text-left font-mono text-[10px]">
                <thead>
                  <tr className="border-b border-slate-100 text-[9px] uppercase text-slate-400">
                    <th className="pb-1 font-bold">变量</th>
                    <th className="pb-1 font-bold">绑定</th>
                  </tr>
                </thead>
                <tbody>
                  {inspectorData.safeVariables.map((v, i) => (
                    <tr key={i} className="border-b border-slate-50">
                      <td className="py-1.5 text-teal-700 font-bold">{v.name}</td>
                      <td className="py-1.5 text-slate-600">{v.binding}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Status Footer */}
            <div className="pt-2">
              <div className="w-full p-2 bg-[#F0FDFA] border border-teal-100 rounded text-[10px] text-teal-800">
                <div className="font-bold mb-0.5">实时同步状态</div>
                <p>当前 Revision 与 Local Data 同步中。离线模式已就绪，支持数据持久化。</p>
              </div>
            </div>
          </>
        )}

        {activeTab === 'definition' && (
          <div className="space-y-3 font-mono">
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
              <span className="text-slate-400 text-[9px] uppercase font-bold block mb-0.5">Architecture Type</span>
              <span className="text-slate-800 font-bold">{inspectorData.definition?.type || 'LLM Agent'}</span>
            </div>
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
              <span className="text-slate-400 text-[9px] uppercase font-bold block mb-0.5">Inference Engine</span>
              <span className="text-[#0D9488] font-bold">{inspectorData.definition?.engine || 'Gemini 2.5 Flash'}</span>
            </div>
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
              <span className="text-slate-400 text-[9px] uppercase font-bold block mb-0.5">Timeout Limit</span>
              <span className="text-slate-700 font-bold">{inspectorData.definition?.timeoutMs || 8000} ms</span>
            </div>
          </div>
        )}

        {activeTab === 'io' && (
          <div className="space-y-2.5 font-mono">
            <div className="border border-slate-200 rounded p-2.5 bg-slate-50">
              <span className="text-[#0D9488] font-bold block mb-1 text-[10px] uppercase">Input Ports</span>
              <div className="text-[10px] text-slate-600 space-y-0.5">
                <div>• query: String (from Input.text)</div>
                <div>• context: JSON (from Global.User)</div>
              </div>
            </div>
            <div className="border border-slate-200 rounded p-2.5 bg-slate-50">
              <span className="text-[#0D9488] font-bold block mb-1 text-[10px] uppercase">Output Ports</span>
              <div className="text-[10px] text-slate-600 space-y-0.5">
                <div>• next_agent: NodeID (to Dispatcher)</div>
                <div>• payload: JSON (to SubAgents)</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'capabilities' && (
          <div className="space-y-1.5">
            {(inspectorData.capabilities || ['Multi-agent DAG Synthesis', 'Dynamic Routing', 'PII Masking']).map((c, i) => (
              <div key={i} className="flex items-center gap-2 p-2 bg-slate-50 border border-slate-200 rounded text-slate-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" />
                <span className="font-medium text-[10px]">{c}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'policy' && (
          <div className="space-y-1.5">
            {(inspectorData.policyRules || ['Enforce tenant isolation', 'Require approval gate for DB writes']).map((r, i) => (
              <div key={i} className="p-2 bg-slate-50 border border-slate-200 rounded text-slate-700 font-mono text-[10px]">
                🛡️ {r}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'versions' && (
          <div className="space-y-2 font-mono">
            {(inspectorData.versionHistory || [
              { revision: 'r2408', date: '2026-08-08 17:30', author: 'Jerry', summary: 'Optimized routing' },
            ]).map((vh, i) => (
              <div key={i} className="p-2 bg-slate-50 border border-slate-200 rounded space-y-1">
                <div className="flex items-center justify-between text-[#0D9488] font-bold">
                  <span>{vh.revision}</span>
                  <span className="text-slate-400 text-[9px]">{vh.date}</span>
                </div>
                <p className="text-slate-700 text-[10px]">{vh.summary}</p>
                <span className="text-slate-400 text-[9px]">Author: {vh.author}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};
