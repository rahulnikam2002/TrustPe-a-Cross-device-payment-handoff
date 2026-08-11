import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface DeviceStoreState {
    deviceId: string | null;
    deviceName: string | null;
    platform: "IOS" | "ANDROID" | null;
    deviceType: "PRIMARY" | "PAYMENT" | null;
    setDeviceId: (deviceId: string) => void;
    setDeviceName: (deviceName: string) => void;
    setPlatform: (platform: "IOS" | "ANDROID") => void;
    setData: (deviceId: string, deviceName: string, platform: "IOS" | "ANDROID", deviceType: "PRIMARY" | "PAYMENT") => void;
    setDeviceType: (deviceType: "PRIMARY" | "PAYMENT") => void;
    reset: () => void;
}

export const useDeviceStore = create<DeviceStoreState>()(
    persist(
        (set) => ({
            deviceId: null,
            deviceName: null,
            platform: null,
            deviceType: null,
            setDeviceType: (deviceType) => set({ deviceType }),
            setDeviceId: (deviceId) => set({ deviceId }),
            setDeviceName: (deviceName) => set({ deviceName }),
            setPlatform: (platform) => set({ platform }),
            setData: (deviceId, deviceName, platform, deviceType) =>
                set({ deviceId, deviceName, platform, deviceType }),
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