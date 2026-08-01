import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DeviceType } from '../../types';

interface DeviceStoreState {
    deviceId: string | null;
    deviceType: DeviceType | null;
    deviceName: string | null;
    expoPushToken: string | null;
    isHydrated: boolean;
    setDevice: (data: { deviceId: string; deviceType: DeviceType; deviceName: string; expoPushToken: string }) => void;
    setDeviceName: (name: string) => void;
    setHydrated: () => void;
    reset: () => void;
}

export const useDeviceStore = create<DeviceStoreState>()(
    persist(
        (set) => ({
            deviceId: null,
            deviceType: null,
            deviceName: null,
            expoPushToken: null,
            isHydrated: false,
            setDevice: (data) =>
                set({
                    deviceId: data.deviceId,
                    deviceType: data.deviceType,
                    deviceName: data.deviceName,
                    expoPushToken: data.expoPushToken,
                }),
            setDeviceName: (name) => set({ deviceName: name }),
            setHydrated: () => set({ isHydrated: true }),
            reset: () =>
                set({
                    deviceId: null,
                    deviceType: null,
                    deviceName: null,
                    expoPushToken: null,
                }),
        }),
        {
            name: 'remotepay-device-store',
            storage: createJSONStorage(() => AsyncStorage),
            onRehydrateStorage: () => (state) => {
                state?.setHydrated();
            },
        }
    )
);
