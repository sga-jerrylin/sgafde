import React, { useState, useEffect } from 'react';
import { ModuleId, ResourceItem, SyncState } from '../types';
import { MODULE_ITEMS, RESOURCE_ITEMS, INSPECTOR_DATA_MAP } from '../fixtures/workbenchData';
import { storageService } from '../services/storageService';
import { Header } from './Header';
import { ModuleRail } from './ModuleRail';
import { ResourceRail } from './ResourceRail';
import { AgentCanvas } from './AgentCanvas';
import { NodeInspector } from './NodeInspector';

export const WorkbenchShell: React.FC = () => {
  const [selectedModule, setSelectedModule] = useState<ModuleId>('agent');
  const [selectedResourceId, setSelectedResourceId] = useState<string>('mother-agent');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('mother-agent');
  const [syncState, setSyncState] = useState<SyncState>(storageService.getSyncState());

  // Subscribe to real-time sync service updates & offline state
  useEffect(() => {
    const unsubscribe = storageService.subscribeSync((state) => {
      setSyncState(state);
    });
    return () => unsubscribe();
  }, []);

  const handleSelectModule = (id: ModuleId) => {
    setSelectedModule(id);
    const resources = RESOURCE_ITEMS[id] || [];
    if (resources.length > 0) {
      setSelectedResourceId(resources[0].id);
      if (resources[0].nodeId) {
        setSelectedNodeId(resources[0].nodeId);
      }
    }
  };

  const handleSelectResource = (resource: ResourceItem) => {
    setSelectedResourceId(resource.id);
    storageService.saveSelectedResource(resource.id);
    if (resource.nodeId) {
      setSelectedNodeId(resource.nodeId);
      storageService.saveSelectedNode(resource.nodeId);
    }
  };

  const handleSelectNode = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    storageService.saveSelectedNode(nodeId);

    // If node matches a resource, highlight that resource in resource rail
    const currentResources = RESOURCE_ITEMS[selectedModule] || [];
    const matchingRes = currentResources.find((r) => r.nodeId === nodeId);
    if (matchingRes) {
      setSelectedResourceId(matchingRes.id);
    }
  };

  const currentModuleObj = MODULE_ITEMS.find((m) => m.id === selectedModule);
  const currentResources = RESOURCE_ITEMS[selectedModule] || [];
  const currentInspectorData =
    INSPECTOR_DATA_MAP[selectedNodeId] || INSPECTOR_DATA_MAP['mother-agent'];

  return (
    <div className="w-full h-full min-h-screen max-h-screen bg-[#F8FAFB] text-[#1E293B] flex flex-col overflow-hidden relative font-sans">
      {/* 1. Header Bar */}
      <Header syncState={syncState} />

      {/* 2. Main Workbench Content Area (4-Column Layout) */}
      <main className="flex-1 w-full flex overflow-hidden relative">
        {/* Module Rail (Far Left, 80px) */}
        <ModuleRail
          modules={MODULE_ITEMS}
          selectedModule={selectedModule}
          onSelectModule={handleSelectModule}
        />

        {/* Resource Rail (Left-Center, 240px) */}
        <ResourceRail
          moduleTitle={currentModuleObj?.label || 'Agent'}
          resources={currentResources}
          selectedResourceId={selectedResourceId}
          onSelectResource={handleSelectResource}
        />

        {/* Orchestration Canvas (Center, Flex-1) */}
        <AgentCanvas
          selectedNodeId={selectedNodeId}
          onSelectNode={handleSelectNode}
        />

        {/* Node Inspector (Right, 280px) */}
        <NodeInspector inspectorData={currentInspectorData} />
      </main>
    </div>
  );
};
