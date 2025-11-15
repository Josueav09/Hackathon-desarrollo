import { storage } from './storage';
import { toast } from 'sonner';

let syncInterval: number | null = null;
let lastSync: number | null = null;
let online = typeof navigator !== 'undefined' ? navigator.onLine : true;

const MOCK_ENDPOINT = '/api/sync'; // placeholder

export const isOnline = () => online;
export const getLastSync = () => lastSync;

async function mockPost(payload: any) {
  // Simulate network latency and success
  return new Promise((resolve) => setTimeout(() => resolve({ ok: true, data: payload }), 600));
}

export const syncOnce = async () => {
  if (!isOnline()) return { success: false, reason: 'offline' };

  const outbox = storage.getOutbox();
  if (!outbox.length) return { success: true, synced: 0 };

  let synced = 0;

  for (const item of outbox) {
    try {
      // In a real app we'd POST to a backend URL with auth headers
      // Here we simulate success
      // const res = await fetch(MOCK_ENDPOINT, { method: 'POST', body: JSON.stringify(item) });
      const res: any = await mockPost(item);
      if (res && res.ok) {
        storage.removeFromOutbox(item._id);
        synced++;
      }
    } catch (err) {
      // keep item in outbox
      console.error('Sync error', err);
    }
  }

  lastSync = Date.now();
  if (synced > 0) {
    toast.success('Datos sincronizados', { description: `${synced} evaluaciones sincronizadas` });
  }

  return { success: true, synced };
};

export const startSync = (intervalMs = 30000) => {
  if (syncInterval) return;

  syncInterval = window.setInterval(() => {
    if (isOnline()) {
      syncOnce();
    }
  }, intervalMs);

  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);
};

export const stopSync = () => {
  if (syncInterval) {
    clearInterval(syncInterval);
    syncInterval = null;
  }
  window.removeEventListener('online', handleOnline);
  window.removeEventListener('offline', handleOffline);
};

function handleOnline() {
  online = true;
  toast('Conexión restaurada. Sincronizando...');
  syncOnce();
}

function handleOffline() {
  online = false;
  toast('Modo offline activado');
}

// Start automatically when module is imported (client-side only)
if (typeof window !== 'undefined') {
  startSync();
}
