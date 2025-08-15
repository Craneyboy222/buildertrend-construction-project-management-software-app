import EventEmitter from 'events';

class AppEventEmitter extends EventEmitter {}

const appEventEmitter = new AppEventEmitter();

export function emitEvent(event: string, data?: any): void {
  appEventEmitter.emit(event, data);
}

export function addEventListener(event: string, listener: (...args: any[]) => void): void {
  appEventEmitter.on(event, listener);
}

export function removeEventListener(event: string, listener: (...args: any[]) => void): void {
  appEventEmitter.off(event, listener);
}

export default appEventEmitter;