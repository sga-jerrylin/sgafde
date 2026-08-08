export type ModuleId = 'project' | 'agent' | 'skills' | 'workflow' | 'evaluation' | 'delivery';

export interface ModuleItem {
  id: ModuleId;
  label: string;
  enLabel: string;
  icon: string;
}

export interface ResourceItem {
  id: string;
  moduleId: ModuleId;
  title: string;
  subtitle: string;
  role: string;
  description: string;
  status: 'active' | 'idle' | 'warning';
  revision: string;
  updatedAt: string;
  nodeId?: string; // Associated node ID on canvas
}

export interface NodeData {
  label: string;
  sublabel: string;
  icon: string;
  status: 'active' | 'idle' | 'running';
  isSelected?: boolean;
  category?: 'trigger' | 'routing' | 'orchestrator' | 'agent' | 'gate' | 'output';
  ports?: {
    inputs?: Array<{ id: string; label: string }>;
    outputs?: Array<{ id: string; label: string }>;
  };
}

export interface InspectorData {
  nodeId: string;
  nodeTitle: string;
  nodeRole: string;
  revision: string;
  status: string;
  systemPrompt: string;
  sceneContext: {
    currentDate: string;
    tenantId: string;
    maxRetries: number;
    environment: string;
  };
  skillInjections: string[];
  safeVariables: Array<{
    name: string;
    binding: string;
    type: string;
  }>;
  definition?: {
    type: string;
    engine: string;
    timeoutMs: number;
    fallbackNode: string;
  };
  capabilities?: string[];
  policyRules?: string[];
  versionHistory?: Array<{
    revision: string;
    date: string;
    author: string;
    summary: string;
  }>;
}

export interface DataLineageItem {
  sourceName: string;
  sourceType: string;
  agentVar: string;
  varType: string;
  promptInjection: string;
}

export interface RuntimeVariable {
  name: string;
  type: string;
  currentValue: string;
  isHighlighted?: boolean;
  lastUpdated: string;
}

export interface RecentRunItem {
  id: string;
  timestamp: string;
  durationMs: number;
  status: 'success' | 'failed' | 'running';
  inputTokens: number;
  outputTokens: number;
}

export interface SyncState {
  isRealtimeActive: boolean;
  offlineStorageStatus: 'cached' | 'syncing' | 'offline';
  lastSyncedAt: string;
  latencyMs: number;
  offlineItemCount: number;
}
