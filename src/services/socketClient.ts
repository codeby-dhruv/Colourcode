type EventCallback = (payload: unknown) => void;

class MockSocketClient {
  private listeners: Map<string, Set<EventCallback>> = new Map();

  on(event: string, callback: EventCallback): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);
  }

  off(event: string, callback: EventCallback): void {
    this.listeners.get(event)?.delete(callback);
  }

  emit(event: string, payload: unknown): void {
    this.listeners.get(event)?.forEach((cb) => cb(payload));
  }

  connect(): void {
    // Mock connection - no-op
  }

  disconnect(): void {
    this.listeners.clear();
  }
}

class RealSocketClient {
  private socket: ReturnType<typeof import('socket.io-client').io> | null = null;
  private listeners: Map<string, Set<EventCallback>> = new Map();

  connect(): void {
    import('socket.io-client').then(({ io }) => {
      const url = import.meta.env.VITE_SOCKET_URL ?? 'http://localhost:3000';
      this.socket = io(url);
      this.listeners.forEach((callbacks, event) => {
        callbacks.forEach((cb) => {
          this.socket?.on(event, cb);
        });
      });
    });
  }

  on(event: string, callback: EventCallback): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);
    this.socket?.on(event, callback);
  }

  off(event: string, callback: EventCallback): void {
    this.listeners.get(event)?.delete(callback);
    this.socket?.off(event, callback);
  }

  emit(event: string, payload: unknown): void {
    this.socket?.emit(event, payload);
  }

  disconnect(): void {
    this.socket?.disconnect();
    this.listeners.clear();
  }
}

import { isMockMode } from '@/constants/config';

export const socketClient = isMockMode ? new MockSocketClient() : new RealSocketClient();
