import React, { useMemo, useCallback } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  BackgroundVariant,
  Node,
  Edge,
  useNodesState,
  useEdgesState,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { WorkbenchNode } from './CustomNodes';
import { AnimatedStepEdge } from './CustomEdges';
import { ContextDrawer } from './ContextDrawer';

interface AgentCanvasProps {
  selectedNodeId: string;
  onSelectNode: (nodeId: string) => void;
}

const nodeTypes = {
  workbenchNode: WorkbenchNode,
};

const edgeTypes = {
  animatedStep: AnimatedStepEdge,
};

// Initial Node Graph Layout (Zero Overlaps, >16px spacing)
const INITIAL_NODES: Node[] = [
  // Row 1
  {
    id: 'input',
    type: 'workbenchNode',
    position: { x: 15, y: 50 },
    data: {
      label: '输入',
      sublabel: 'User Query',
      icon: 'Input',
      status: 'active',
      category: 'trigger',
    },
  },
  {
    id: 'intent-rec',
    type: 'workbenchNode',
    position: { x: 190, y: 50 },
    data: {
      label: '意图识别',
      sublabel: 'Classification',
      icon: 'Brain',
      status: 'active',
      category: 'routing',
    },
  },
  {
    id: 'scene-router',
    type: 'workbenchNode',
    position: { x: 365, y: 50 },
    data: {
      label: '场景路由',
      sublabel: 'Dispatcher',
      icon: 'Route',
      status: 'active',
      category: 'routing',
    },
  },
  {
    id: 'mother-agent',
    type: 'workbenchNode',
    position: { x: 540, y: 50 },
    data: {
      label: 'Mother Agent',
      sublabel: 'Orchestrator',
      icon: 'Bot',
      status: 'active',
      category: 'orchestrator',
    },
  },

  // Row 2
  {
    id: 'sga-km',
    type: 'workbenchNode',
    position: { x: 15, y: 190 },
    data: {
      label: 'SGA-KM',
      sublabel: 'Knowledge Base',
      icon: 'BookOpen',
      status: 'idle',
      category: 'agent',
    },
  },
  {
    id: 'sga-web',
    type: 'workbenchNode',
    position: { x: 190, y: 190 },
    data: {
      label: 'SGA-Web',
      sublabel: 'Web Search',
      icon: 'Globe',
      status: 'idle',
      category: 'agent',
    },
  },
  {
    id: 'doris-sql',
    type: 'workbenchNode',
    position: { x: 365, y: 190 },
    data: {
      label: 'Doris SQL',
      sublabel: 'Data Retrieval',
      icon: 'Database',
      status: 'active',
      category: 'agent',
    },
  },
  {
    id: 'sga-office',
    type: 'workbenchNode',
    position: { x: 540, y: 190 },
    data: {
      label: 'SGA-Office',
      sublabel: 'Doc Processing',
      icon: 'FileText',
      status: 'idle',
      category: 'agent',
    },
  },

  // Row 3
  {
    id: 'approval-gate',
    type: 'workbenchNode',
    position: { x: 278, y: 330 },
    data: {
      label: '审批门',
      sublabel: 'Approval Gate',
      icon: 'ShieldCheck',
      status: 'active',
      category: 'gate',
    },
  },

  // Row 4
  {
    id: 'final-response',
    type: 'workbenchNode',
    position: { x: 278, y: 430 },
    data: {
      label: '最终响应',
      sublabel: 'Final Output',
      icon: 'Send',
      status: 'active',
      category: 'output',
    },
  },
];

const INITIAL_EDGES: Edge[] = [
  // Row 1 Horizontal Flow
  {
    id: 'e-input-intent',
    source: 'input',
    sourceHandle: 'source-right',
    target: 'intent-rec',
    targetHandle: 'target-left',
    type: 'animatedStep',
  },
  {
    id: 'e-intent-router',
    source: 'intent-rec',
    sourceHandle: 'source-right',
    target: 'scene-router',
    targetHandle: 'target-left',
    type: 'animatedStep',
  },
  {
    id: 'e-router-mother',
    source: 'scene-router',
    sourceHandle: 'source-right',
    target: 'mother-agent',
    targetHandle: 'target-left',
    type: 'animatedStep',
  },

  // Row 1 Mother Agent -> Row 2 Agents
  {
    id: 'e-mother-km',
    source: 'mother-agent',
    sourceHandle: 'source-bottom',
    target: 'sga-km',
    targetHandle: 'target-top',
    type: 'animatedStep',
  },
  {
    id: 'e-mother-web',
    source: 'mother-agent',
    sourceHandle: 'source-bottom',
    target: 'sga-web',
    targetHandle: 'target-top',
    type: 'animatedStep',
  },
  {
    id: 'e-mother-doris',
    source: 'mother-agent',
    sourceHandle: 'source-bottom',
    target: 'doris-sql',
    targetHandle: 'target-top',
    type: 'animatedStep',
  },
  {
    id: 'e-mother-office',
    source: 'mother-agent',
    sourceHandle: 'source-bottom',
    target: 'sga-office',
    targetHandle: 'target-top',
    type: 'animatedStep',
  },

  // Row 2 Doris SQL -> Row 3 Approval Gate
  {
    id: 'e-doris-approval',
    source: 'doris-sql',
    sourceHandle: 'source-bottom',
    target: 'approval-gate',
    targetHandle: 'target-top',
    type: 'animatedStep',
  },

  // Row 3 Approval Gate -> Row 4 Final Output
  {
    id: 'e-approval-final',
    source: 'approval-gate',
    sourceHandle: 'source-bottom',
    target: 'final-response',
    targetHandle: 'target-top',
    type: 'animatedStep',
  },
];

export const AgentCanvas: React.FC<AgentCanvasProps> = ({
  selectedNodeId,
  onSelectNode,
}) => {
  const [nodes, , onNodesChange] = useNodesState(INITIAL_NODES);
  const [edges, , onEdgesChange] = useEdgesState(INITIAL_EDGES);

  // Update selected state inside node data
  const processedNodes = useMemo(() => {
    return nodes.map((node) => ({
      ...node,
      data: {
        ...node.data,
        isSelected: node.id === selectedNodeId,
      },
    }));
  }, [nodes, selectedNodeId]);

  const processedEdges = useMemo(() => {
    return edges.map((edge) => ({
      ...edge,
      selected:
        edge.source === selectedNodeId || edge.target === selectedNodeId,
    }));
  }, [edges, selectedNodeId]);

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      onSelectNode(node.id);
    },
    [onSelectNode]
  );

  const selectedNodeObj = INITIAL_NODES.find((n) => n.id === selectedNodeId);
  const selectedNodeTitle =
    (selectedNodeObj?.data.label as string) || 'Mother Agent';

  return (
    <div className="flex-1 h-full relative bg-[#F8FAFB] overflow-hidden z-10 flex flex-col">
      {/* Canvas Top Bar */}
      <div className="p-3 px-4 flex items-center justify-between z-20 pointer-events-none border-b border-[#E2E8F0] bg-white/80 backdrop-blur-xs">
        <div className="flex items-center gap-2 pointer-events-auto">
          <h2 className="text-xs font-bold text-slate-800">
            Mother Agent 编排
          </h2>
          <div className="h-3 w-[1px] bg-slate-300 mx-1" />
          <span className="text-[10px] font-mono bg-teal-50 text-[#0D9488] px-2 py-0.5 rounded border border-teal-200 font-bold">
            DAG Graph: 10 Nodes / 9 Edges
          </span>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500 pointer-events-auto">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-[2px] bg-[#0D9488]" />
            <span>数据流</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-[2px] bg-slate-400 border-t border-dashed" />
            <span>资源引用</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-[2px] bg-amber-500" />
            <span>审批门</span>
          </div>
        </div>
      </div>

      {/* React Flow Canvas */}
      <div className="flex-1 w-full h-full relative">
        <ReactFlow
          nodes={processedNodes}
          edges={processedEdges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          fitViewOptions={{ padding: 0.15 }}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={true}
          panOnDrag={true}
          zoomOnScroll={true}
          minZoom={0.6}
          maxZoom={1.5}
          proOptions={{ hideAttribution: true }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={20}
            size={1}
            color="#CBD5E1"
          />
          <Controls className="!bg-white !border !border-[#E2E8F0] !shadow-2xs !rounded-md" />
        </ReactFlow>

        {/* Bottom Context Drawer Overlay */}
        <ContextDrawer selectedNodeTitle={selectedNodeTitle} />
      </div>
    </div>
  );
};
