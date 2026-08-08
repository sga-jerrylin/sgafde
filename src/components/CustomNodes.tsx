import React from 'react';
import { Handle, Position } from '@xyflow/react';
import {
  LogIn,
  Brain,
  GitFork,
  Bot,
  BookOpen,
  Globe,
  Database,
  FileText,
  ShieldCheck,
  Send,
} from 'lucide-react';

interface CustomNodeProps {
  data: {
    label: string;
    sublabel: string;
    icon: string;
    status: 'active' | 'idle' | 'running';
    isSelected?: boolean;
  };
}

const ICON_COMPONENTS: Record<string, React.ReactNode> = {
  Input: <LogIn className="w-4 h-4" />,
  Brain: <Brain className="w-4 h-4" />,
  Route: <GitFork className="w-4 h-4" />,
  Bot: <Bot className="w-4 h-4" />,
  BookOpen: <BookOpen className="w-4 h-4" />,
  Globe: <Globe className="w-4 h-4" />,
  Database: <Database className="w-4 h-4" />,
  FileText: <FileText className="w-4 h-4" />,
  ShieldCheck: <ShieldCheck className="w-4 h-4" />,
  Send: <Send className="w-4 h-4" />,
};

export const WorkbenchNode: React.FC<CustomNodeProps> = ({ data }) => {
  const isSelected = data.isSelected;
  const isActive = data.status === 'active' || data.status === 'running';

  return (
    <div
      className={`w-[156px] h-[64px] rounded bg-white border transition-all flex items-center px-2.5 relative shadow-xs select-none ${
        isSelected
          ? 'border-2 border-[#0D9488] bg-white ring-2 ring-[#0D9488]/20 shadow-md'
          : 'border-slate-200 hover:border-[#0D9488]/40 hover:shadow-2xs'
      }`}
    >
      {/* Target Handles */}
      <Handle
        type="target"
        position={Position.Left}
        id="target-left"
        className="!w-2 !h-2 !bg-slate-100 !border !border-slate-400"
      />
      <Handle
        type="target"
        position={Position.Top}
        id="target-top"
        className="!w-2 !h-2 !bg-slate-100 !border !border-slate-400"
      />

      {/* Node Content */}
      <div className="flex items-center gap-2 w-full">
        {/* Left Icon */}
        <div
          className={`w-6 h-6 rounded flex items-center justify-center shrink-0 ${
            isSelected
              ? 'bg-[#0D9488] text-white'
              : isActive
              ? 'bg-teal-50 text-[#0D9488] border border-teal-200'
              : 'bg-slate-100 text-slate-500'
          }`}
        >
          {ICON_COMPONENTS[data.icon] || <Bot className="w-3.5 h-3.5" />}
        </div>

        {/* Title & Subtitle */}
        <div className="flex-1 min-w-0 pr-1">
          <div
            className={`text-[11px] leading-tight truncate ${
              isSelected ? 'font-bold text-teal-900' : 'font-semibold text-slate-800'
            }`}
          >
            {data.label}
          </div>
          <div className="text-[9px] font-mono text-slate-400 truncate">
            {data.sublabel}
          </div>
        </div>

        {/* Status Indicator */}
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
            isActive ? 'bg-[#0D9488]' : 'bg-slate-300'
          }`}
        />
      </div>

      {/* Source Handles */}
      <Handle
        type="source"
        position={Position.Right}
        id="source-right"
        className="!w-2 !h-2 !bg-[#0D9488] !border-none"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="source-bottom"
        className="!w-2 !h-2 !bg-[#0D9488] !border-none"
      />
    </div>
  );
};
