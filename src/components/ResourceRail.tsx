import React from 'react';
import { Bot, Database, Network, CheckSquare, FileCode, CheckCircle, Clock } from 'lucide-react';
import { ResourceItem } from '../types';

interface ResourceRailProps {
  moduleTitle: string;
  resources: ResourceItem[];
  selectedResourceId: string;
  onSelectResource: (resource: ResourceItem) => void;
}

export const ResourceRail: React.FC<ResourceRailProps> = ({
  moduleTitle,
  resources,
  selectedResourceId,
  onSelectResource,
}) => {
  return (
    <div className="w-[240px] min-w-[240px] max-w-[240px] h-full bg-white border-r border-[#E2E8F0] flex flex-col z-20 shrink-0">
      {/* Header */}
      <div className="p-3 border-b border-[#E2E8F0] bg-slate-50/50 flex items-center justify-between">
        <h2 className="text-[12px] font-bold text-slate-800 uppercase tracking-widest">
          {moduleTitle} 资源区
        </h2>
        <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
          {resources.length} 项
        </span>
      </div>

      {/* Resource Cards List */}
      <div className="flex-1 overflow-y-auto p-2.5 flex flex-col gap-2">
        {resources.map((item) => {
          const isSelected = item.id === selectedResourceId;
          return (
            <div
              key={item.id}
              onClick={() => onSelectResource(item)}
              className={`p-2.5 rounded-md border transition-all cursor-pointer relative ${
                isSelected
                  ? 'bg-teal-50 border-teal-200 shadow-2xs'
                  : 'bg-white border-slate-100 hover:bg-slate-50 hover:border-slate-200'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-6 h-6 rounded flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-[#0D9488] text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h3
                      className={`text-[12px] leading-tight ${
                        isSelected ? 'font-bold text-teal-900' : 'font-semibold text-slate-800'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-[10px] font-mono text-slate-500">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                {/* Status Tag */}
                <span
                  className={`text-[9px] px-1 py-0.5 rounded font-mono uppercase font-bold tracking-wider ${
                    item.status === 'active'
                      ? 'bg-[#0D9488] text-white'
                      : 'border border-slate-300 text-slate-500 bg-white'
                  }`}
                >
                  {item.status === 'active' ? 'ACTIVE' : 'IDLE'}
                </span>
              </div>

              <p className={`text-[10px] leading-relaxed line-clamp-2 mt-1.5 ${isSelected ? 'text-teal-700' : 'text-slate-500'}`}>
                {item.description}
              </p>

              <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 mt-2 pt-1.5 border-t border-slate-100/80">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" /> {item.updatedAt}
                </span>
                <span className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                  {item.revision}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
