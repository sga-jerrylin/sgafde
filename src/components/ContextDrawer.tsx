import React, { useState } from 'react';
import { Database, Braces, MessageSquare, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { DATA_LINEAGE_LIST, RUNTIME_VARIABLES } from '../fixtures/workbenchData';

interface ContextDrawerProps {
  selectedNodeTitle: string;
}

type DrawerTab = 'variables' | 'recent_runs' | 'issues' | 'diff' | 'delivery';

export const ContextDrawer: React.FC<ContextDrawerProps> = ({ selectedNodeTitle }) => {
  const [activeTab, setActiveTab] = useState<DrawerTab>('variables');

  return (
    <div className="absolute bottom-3 left-3 right-3 h-[200px] bg-white/95 backdrop-blur border border-slate-200 rounded-lg shadow-xl overflow-hidden flex flex-col z-40 font-sans select-none">
      {/* Drawer Header */}
      <div className="p-2 bg-slate-50 border-b border-slate-200 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-slate-800 whitespace-nowrap">上下文联动</span>
          <span className="text-[10px] px-2 py-0.5 bg-slate-200 text-slate-600 rounded-full font-mono whitespace-nowrap max-w-[120px] truncate">
            {selectedNodeTitle.toLowerCase().replace(/\s+/g, '_')}
          </span>
        </div>

        <div className="flex gap-2 text-[10px] overflow-x-auto whitespace-nowrap no-scrollbar pr-2">
          <button
            onClick={() => setActiveTab('variables')}
            className={`cursor-pointer transition-colors ${
              activeTab === 'variables'
                ? 'font-bold text-[#0D9488] border-b-2 border-[#0D9488] pb-0.5'
                : 'font-medium text-slate-400 hover:text-slate-700'
            }`}
          >
            运行变量
          </button>
          <button
            onClick={() => setActiveTab('recent_runs')}
            className={`cursor-pointer transition-colors ${
              activeTab === 'recent_runs'
                ? 'font-bold text-[#0D9488] border-b-2 border-[#0D9488] pb-0.5'
                : 'font-medium text-slate-400 hover:text-slate-700'
            }`}
          >
            最近运行
          </button>
          <button
            onClick={() => setActiveTab('issues')}
            className={`cursor-pointer transition-colors ${
              activeTab === 'issues'
                ? 'font-bold text-[#0D9488] border-b-2 border-[#0D9488] pb-0.5'
                : 'font-medium text-slate-400 hover:text-slate-700'
            }`}
          >
            验证问题
          </button>
          <button
            onClick={() => setActiveTab('diff')}
            className={`cursor-pointer transition-colors ${
              activeTab === 'diff'
                ? 'font-bold text-[#0D9488] border-b-2 border-[#0D9488] pb-0.5'
                : 'font-medium text-slate-400 hover:text-slate-700'
            }`}
          >
            版本差异
          </button>
          <button
            onClick={() => setActiveTab('delivery')}
            className={`cursor-pointer transition-colors ${
              activeTab === 'delivery'
                ? 'font-bold text-[#0D9488] border-b-2 border-[#0D9488] pb-0.5'
                : 'font-medium text-slate-400 hover:text-slate-700'
            }`}
          >
            交付证据
          </button>
        </div>
      </div>

      {/* Drawer Content */}
      <div className="p-2 flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 overflow-hidden bg-white">
        {activeTab === 'variables' && (
          <>
            {/* Left Stage Data Lineage */}
            <div className="border-r border-slate-100 pr-3 flex flex-col justify-between overflow-y-auto">
              <div className="text-[9px] uppercase font-bold text-slate-400 mb-1 whitespace-nowrap">数据溯源 Lineage</div>
              <div className="space-y-1">
                <div className="flex items-center justify-between p-1.5 bg-slate-50 rounded border border-slate-100">
                  <span className="text-[10px] text-slate-700">Intents Output</span>
                  <span className="text-[10px] text-teal-600 font-bold">→</span>
                </div>
                <div className="flex items-center justify-between p-1.5 bg-teal-50 rounded border border-teal-100">
                  <span className="text-[10px] font-bold text-teal-900">Context Window</span>
                  <span className="text-[10px] text-teal-600 font-bold">→</span>
                </div>
                <div className="flex items-center justify-between p-1.5 bg-slate-50 rounded border border-slate-100 opacity-60">
                  <span className="text-[10px] text-slate-500">Doris Query</span>
                  <span className="text-[10px] text-slate-300">→</span>
                </div>
              </div>
            </div>

            {/* Right Variable Table */}
            <div className="col-span-1 md:col-span-2 overflow-y-auto min-w-[200px]">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-100 text-[9px] uppercase text-slate-400">
                    <th className="pb-1 font-bold">变量名称</th>
                    <th className="pb-1 font-bold">类型</th>
                    <th className="pb-1 font-bold">当前值</th>
                  </tr>
                </thead>
                <tbody className="text-[10px]">
                  {RUNTIME_VARIABLES.map((v, idx) => (
                    <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50">
                      <td className="py-1.5 font-mono text-teal-700 font-bold">{v.name}</td>
                      <td className="py-1.5 text-slate-500">{v.type}</td>
                      <td className="py-1.5 text-slate-600 font-mono truncate max-w-[200px]">{v.currentValue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'recent_runs' && (
          <div className="col-span-3 space-y-1.5 overflow-y-auto font-mono text-[10px]">
            <div className="p-2 bg-slate-50 border border-slate-100 rounded flex items-center justify-between">
              <div><span className="text-[#0D9488] font-bold">Run #84920</span> - 2026-08-08 17:38:12</div>
              <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">Success (245ms)</span>
            </div>
            <div className="p-2 bg-slate-50 border border-slate-100 rounded flex items-center justify-between">
              <div><span className="text-slate-800 font-bold">Run #84919</span> - 2026-08-08 17:35:01</div>
              <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">Success (312ms)</span>
            </div>
          </div>
        )}

        {activeTab === 'issues' && (
          <div className="col-span-3 space-y-1.5 font-mono text-[10px]">
            <div className="p-2 bg-amber-50 border border-amber-200 rounded flex items-center gap-2 text-amber-800">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-600" />
              <span>[Warning] Variable user_context_obj size &gt; 2KB. Recommend caching strategy.</span>
            </div>
            <div className="p-2 bg-teal-50 border border-teal-200 rounded flex items-center gap-2 text-teal-900">
              <CheckCircle className="w-3.5 h-3.5 shrink-0 text-[#0D9488]" />
              <span>0 critical schema errors or unmapped prompt handles detected.</span>
            </div>
          </div>
        )}

        {activeTab === 'diff' && (
          <div className="col-span-3 p-2 bg-slate-50 border border-slate-200 rounded font-mono text-[10px] space-y-1">
            <div className="text-teal-700 font-bold">+ Added fallback branch to Doris SQL Agent</div>
            <div className="text-rose-600">- Removed legacy v1 prompt injection header</div>
            <div className="text-slate-500">Revision diff r2405 -&gt; r2408 verified.</div>
          </div>
        )}

        {activeTab === 'delivery' && (
          <div className="col-span-3 p-2 bg-slate-50 border border-slate-200 rounded font-mono text-[10px] space-y-1">
            <div>Artifact ID: <span className="text-teal-700 font-bold">sga-core-workbench-r2408.tar.gz</span></div>
            <div>SHA256: <span className="text-slate-700">e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855</span></div>
            <div>Deployment Target: <span className="text-teal-700 font-bold">Cloud Run / Edge Container</span></div>
          </div>
        )}
      </div>
    </div>
  );
};
