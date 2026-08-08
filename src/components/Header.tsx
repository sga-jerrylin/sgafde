import React from 'react';
import { Settings, HelpCircle, User, RefreshCw, Database } from 'lucide-react';
import { SyncState } from '../types';

interface HeaderProps {
  syncState: SyncState;
}

export const Header: React.FC<HeaderProps> = ({ syncState }) => {
  return (
    <header className="h-[68px] min-h-[68px] max-h-[68px] w-full bg-white border-b border-[#E2E8F0] px-4 flex items-center justify-between z-50 select-none relative">
      {/* Subtle cyan gradient line at header bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#0D9488]/30 to-transparent pointer-events-none" />

      {/* Left Branding */}
      <div className="flex items-center gap-3">
        {/* Geometric Teal Cube Logo */}
        <div className="w-6 h-6 bg-[#0D9488] rounded-xs flex items-center justify-center shadow-xs shrink-0">
          <div className="w-3 h-3 bg-white rotate-45" />
        </div>
        <div className="flex items-baseline gap-2 whitespace-nowrap">
          <h1 className="font-bold text-[14px] lg:text-[15px] tracking-tight text-[#0F172A] font-sans">
            SGA AI FDE 工作台
          </h1>
          <span className="text-[9px] lg:text-[10px] font-mono font-medium px-1.5 py-0.5 bg-[#F0FDFA] text-[#0D9488] border border-[#0D9488]/20 rounded-xs">
            v2.4
          </span>
        </div>
      </div>

      {/* Middle Read-only Status Metrics */}
      <div className="flex items-center gap-3 lg:gap-5 hidden md:flex">
        <div className="flex flex-col whitespace-nowrap">
          <span className="text-[9px] lg:text-[10px] text-slate-400 uppercase font-semibold tracking-wider">当前项目</span>
          <span className="text-[10px] lg:text-[11px] font-medium text-[#0F172A]">SGA-Core-V2</span>
        </div>

        <div className="flex flex-col whitespace-nowrap">
          <span className="text-[9px] lg:text-[10px] text-slate-400 uppercase font-semibold tracking-wider">仓库健康</span>
          <span className="text-[10px] lg:text-[11px] font-medium text-[#0D9488] flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]"></span>
            98.2% Optimal
          </span>
        </div>

        <div className="flex flex-col whitespace-nowrap">
          <span className="text-[9px] lg:text-[10px] text-slate-400 uppercase font-semibold tracking-wider">Revision</span>
          <span className="text-[10px] lg:text-[11px] font-mono text-slate-700">rev_r2408</span>
        </div>

        <div className="flex flex-col whitespace-nowrap">
          <span className="text-[9px] lg:text-[10px] text-slate-400 uppercase font-semibold tracking-wider">PM 连接</span>
          <span className="text-[10px] lg:text-[11px] font-medium text-[#0F172A] flex items-center gap-1">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0D9488] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#0D9488]"></span>
            </span>
            已连接
          </span>
        </div>

        {/* Real-time Sync & Offline Storage Indicator */}
        <div className="flex items-center gap-1.5 px-2 py-1 bg-[#F0FDFA] border border-[#0D9488]/20 rounded text-[#0D9488] text-[10px] lg:text-[11px] font-mono whitespace-nowrap">
          <Database className="w-3 h-3" />
          <span>实时同步: <strong>{syncState.isRealtimeActive ? '连通' : '离线'}</strong> ({syncState.latencyMs}ms)</span>
        </div>
      </div>

      {/* Right Lifecycle Steps & Actions */}
      <div className="flex items-center gap-2 lg:gap-4 shrink-0">
        <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-md border border-slate-200 whitespace-nowrap">
          <div className="px-2 lg:px-3 py-1 text-[10px] lg:text-[11px] font-medium text-slate-500 hover:text-slate-800 cursor-pointer transition-colors">
            研究
          </div>
          <div className="px-2 lg:px-3 py-1 text-[10px] lg:text-[11px] font-medium bg-[#0D9488] text-white rounded shadow-2xs cursor-pointer">
            构建
          </div>
          <div className="px-2 lg:px-3 py-1 text-[10px] lg:text-[11px] font-medium text-slate-500 hover:text-slate-800 cursor-pointer transition-colors">
            验证
          </div>
          <div className="px-2 lg:px-3 py-1 text-[10px] lg:text-[11px] font-medium text-slate-500 hover:text-slate-800 cursor-pointer transition-colors">
            交付
          </div>
        </div>

        <div className="flex items-center gap-1 pl-2 border-l border-[#E2E8F0] text-slate-500 shrink-0">
          <button className="p-1.5 hover:bg-slate-100 rounded transition-colors" title="Settings">
            <Settings className="w-4 h-4" />
          </button>
          <button className="p-1.5 hover:bg-slate-100 rounded transition-colors" title="Help">
            <HelpCircle className="w-4 h-4" />
          </button>
          <button className="p-1.5 hover:bg-slate-100 rounded transition-colors" title="Account">
            <User className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

