import React from 'react';
import { Folder, Bot, Sparkles, GitFork, BarChart3, Truck } from 'lucide-react';
import { ModuleId, ModuleItem } from '../types';

interface ModuleRailProps {
  modules: ModuleItem[];
  selectedModule: ModuleId;
  onSelectModule: (id: ModuleId) => void;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  Folder: <Folder className="w-5 h-5" />,
  Bot: <Bot className="w-5 h-5" />,
  Sparkles: <Sparkles className="w-5 h-5" />,
  GitFork: <GitFork className="w-5 h-5" />,
  BarChart3: <BarChart3 className="w-5 h-5" />,
  Truck: <Truck className="w-5 h-5" />,
};

export const ModuleRail: React.FC<ModuleRailProps> = ({
  modules,
  selectedModule,
  onSelectModule,
}) => {
  return (
    <aside className="w-[80px] min-w-[80px] max-w-[80px] h-full bg-white border-r border-[#E2E8F0] flex flex-col py-3 select-none z-30 shrink-0">
      <div className="flex flex-col gap-1.5 w-full px-2">
        {modules.map((item) => {
          const isSelected = item.id === selectedModule;
          return (
            <button
              key={item.id}
              onClick={() => onSelectModule(item.id)}
              className={`w-full flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-md transition-all text-center relative ${
                isSelected
                  ? 'bg-teal-50 text-[#0D9488] font-bold shadow-2xs border-r-2 border-[#0D9488]'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <div className={isSelected ? 'text-[#0D9488]' : 'text-slate-500'}>
                {ICON_MAP[item.icon] || <Bot className="w-5 h-5" />}
              </div>
              <span className="text-[11px] font-medium leading-tight">{item.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};
