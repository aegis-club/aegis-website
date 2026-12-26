import { useSyncExternalStore } from 'react';

// SHA-256 of each flag, so the answers are not readable in the bundle.
const HASHES = [
  'a11df7177755a2fd8923704e16bb440a965d8464713afbb7ee892cd4140027e7',
  '80bb179cd0b66f4dfd087e15eee4754ee7f3bab8dd77b72390205919eecfd9b9',
  '990f9dac9ed1966145a5b0ec6ae9491621e1a2e793f520558047e262ab66c816',
];
const KEY = 'aegis.flags';

export const FLAG_COUNT = HASHES.length;

const listeners = new Set<() => void>();
let captured = new Set<number>();

try {
  const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
  if (Array.isArray(saved)) captured = new Set(saved.filter((i) => Number.isInteger(i) && i >= 0 && i < FLAG_COUNT));
} catch {
  // Storage is blocked or damaged. Start from zero.
}

export const captureFlag = async (flag: string) => {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(flag.trim()));
  const hash = [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
  const index = HASHES.indexOf(hash);

  if (index < 0) return { status: 'wrong' as const, total: captured.size };
  if (captured.has(index)) return { status: 'repeat' as const, total: captured.size };

  captured.add(index);
  try {
    localStorage.setItem(KEY, JSON.stringify([...captured]));
  } catch {
    // The flag still counts for this visit.
  }
  listeners.forEach((notify) => notify());
  return { status: 'new' as const, total: captured.size };
};

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
};

export const useFlagCount = () => useSyncExternalStore(subscribe, () => captured.size);
