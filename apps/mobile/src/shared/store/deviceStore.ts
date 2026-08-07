import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface DeviceStoreState {
    deviceId: string | null;
    deviceName: string | null;
    platform: "IOS" | "ANDROID" | null;
    setDeviceId: (deviceId: string) => void;
    setDeviceName: (deviceName: string) => void;
    setPlatform: (platform: "IOS" | "ANDROID") => void;
    setData: (deviceId: string, deviceName: string, platform: "IOS" | "ANDROID") => void;
    reset: () => void;
}

export const useDeviceStore = create<DeviceStoreState>()(
    persist(
        (set) => ({
            deviceId: null,
            deviceName: null,
            platform: null,
            setDeviceId: (deviceId) => set({ deviceId }),
            setDeviceName: (deviceName) => set({ deviceName }),
            setPlatform: (platform) => set({ platform }),
            setData: (deviceId, deviceName, platform) =>
                set({ deviceId, deviceName, platform }),
            reset: () => set({ deviceId: null, deviceName: null, platform: null }),
        }),
        {
            name: "trusted-device-store",
            storage: createJSONStorage(() => AsyncStorage),
            onRehydrateStorage: () => (state) => {
                // You can perform any additional logic here after the store is rehydrated
            }
        }
    )
)