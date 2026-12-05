import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { randomUUID } from 'node:crypto';

// В некоторых версиях jsdom нет crypto.randomUUID, а наш createTodo его использует.
if (!globalThis.crypto) {
  Object.defineProperty(globalThis, 'crypto', { value: {}, configurable: true });
}
if (!globalThis.crypto.randomUUID) {
  globalThis.crypto.randomUUID = randomUUID;
}

// После каждого теста убираем отрендеренные компоненты из DOM.
afterEach(() => {
  cleanup();
});
