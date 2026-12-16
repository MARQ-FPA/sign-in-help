import { useCallback, useState } from 'react';
import { readStored, writeStored } from './storage';

export type Device = 'iphone' | 'android';

export const DEVICE_LABEL: Record<Device, string> = { iphone: 'iPhone', android: 'Android' };

const STORAGE_KEY = 'device';

function isDevice(value: unknown): value is Device {
  return value === 'iphone' || value === 'android';
}

/**
 * Best guess from the browser. iPadOS reports itself as a Mac, so a touch-capable
 * "Macintosh" counts as Apple. A desktop browser returns null.
 */
export function detectDevice(
  userAgent: string = navigator.userAgent,
  maxTouchPoints: number = navigator.maxTouchPoints ?? 0,
): Device | null {
  if (/android/i.test(userAgent)) return 'android';
  if (/iphone|ipad|ipod/i.test(userAgent)) return 'iphone';
  if (/macintosh/i.test(userAgent) && maxTouchPoints > 1) return 'iphone';
  return null;
}

interface DeviceState {
  device: Device;
  /** True when the choice came from the phone itself, not from a click or a link. */
  detected: boolean;
}

/**
 * Order of precedence: `?device=android` in a shared link, then the reader's own
 * earlier choice, then the phone they are holding, then iPhone.
 */
function initialDevice(): DeviceState {
  const fromLink = new URLSearchParams(window.location.search).get('device');
  if (isDevice(fromLink)) return { device: fromLink, detected: false };
  const stored = readStored<unknown>(STORAGE_KEY, null);
  if (isDevice(stored)) return { device: stored, detected: false };
  const detected = detectDevice();
  return detected ? { device: detected, detected: true } : { device: 'iphone', detected: false };
}

export function useDevice() {
  const [state, setState] = useState<DeviceState>(initialDevice);
  const setDevice = useCallback((device: Device) => {
    writeStored(STORAGE_KEY, device);
    setState({ device, detected: false });
  }, []);
  return { ...state, setDevice };
}
