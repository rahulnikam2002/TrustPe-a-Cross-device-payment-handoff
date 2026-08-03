import { useDeviceStore } from '../store/deviceStore';
import { useAuthStore } from '../store/authStore';

/**
 * True once both persisted stores have finished rehydrating from disk.
 * This is the single source of truth for "app is ready to render navigation".
 */
export function useAppReady(): boolean {
    const isDeviceHydrated = useDeviceStore((state) => state.isHydrated);
    const isAuthHydrated = useAuthStore((state) => state.isHydrated);

    return isDeviceHydrated && isAuthHydrated;
}
