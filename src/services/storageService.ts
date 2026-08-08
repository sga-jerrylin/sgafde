import { SyncState, ResourceItem, InspectorData } from '../types';

const STORAGE_KEY_SELECTED_RESOURCE = 'sga_fde_selected_resource';
const STORAGE_KEY_SELECTED_NODE = 'sga_fde_selected_node';
const STORAGE_KEY_OFFLINE_CACHE = 'sga_fde_offline_cache';

export class StorageService {
  private static instance: StorageService;
  private syncListeners: Array<(state: SyncState) => void> = [];
  private syncState: SyncState = {
    isRealtimeActive: true,
    offlineStorageStatus: 'cached',
    lastSyncedAt: new Date().toLocaleTimeString(),
    latencyMs: 118,
    offlineItemCount: 14,
  };

  private constructor() {
    this.initStorage();
    this.startHeartbeat();
  }

  public static getInstance(): StorageService {
    if (!StorageService.instance) {
      StorageService.instance = new StorageService();
    }
    return StorageService.instance;
  }

  private initStorage(): void {
    try {
      const existing = localStorage.getItem(STORAGE_KEY_OFFLINE_CACHE);
      if (!existing) {
        const initialCache = {
          initializedAt: new Date().toISOString(),
          version: 'r2408',
          project: 'SGA-Core',
          nodesCount: 10,
          resourcesCount: 12,
        };
        localStorage.setItem(STORAGE_KEY_OFFLINE_CACHE, JSON.stringify(initialCache));
      }
    } catch (err) {
      console.warn('LocalStorage unavailable, falling back to memory state', err);
    }
  }

  private startHeartbeat(): void {
    setInterval(() => {
      if (this.syncState.isRealtimeActive) {
        this.syncState = {
          ...this.syncState,
          lastSyncedAt: new Date().toLocaleTimeString(),
          latencyMs: Math.floor(100 + Math.random() * 35),
        };
        this.notifyListeners();
      }
    }, 4000);
  }

  public getSyncState(): SyncState {
    return { ...this.syncState };
  }

  public subscribeSync(listener: (state: SyncState) => void): () => void {
    this.syncListeners.push(listener);
    listener(this.syncState);
    return () => {
      this.syncListeners = this.syncListeners.filter((l) => l !== listener);
    };
  }

  private notifyListeners(): void {
    this.syncListeners.forEach((l) => l(this.syncState));
  }

  public saveSelectedResource(id: string): void {
    try {
      localStorage.setItem(STORAGE_KEY_SELECTED_RESOURCE, id);
    } catch (e) {
      // safe fallback
    }
  }

  public getSelectedResource(): string | null {
    try {
      return localStorage.getItem(STORAGE_KEY_SELECTED_RESOURCE);
    } catch (e) {
      return null;
    }
  }

  public saveSelectedNode(nodeId: string): void {
    try {
      localStorage.setItem(STORAGE_KEY_SELECTED_NODE, nodeId);
    } catch (e) {
      // safe fallback
    }
  }

  public getSelectedNode(): string | null {
    try {
      return localStorage.getItem(STORAGE_KEY_SELECTED_NODE);
    } catch (e) {
      return null;
    }
  }

  public cacheCustomData(key: string, data: any): void {
    try {
      const cacheRaw = localStorage.getItem(STORAGE_KEY_OFFLINE_CACHE);
      const cache = cacheRaw ? JSON.parse(cacheRaw) : {};
      cache[key] = {
        data,
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY_OFFLINE_CACHE, JSON.stringify(cache));
      this.syncState.offlineItemCount = Object.keys(cache).length;
      this.notifyListeners();
    } catch (e) {
      console.error('Offline storage cache error:', e);
    }
  }
}

export const storageService = StorageService.getInstance();
