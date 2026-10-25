import * as Device from "expo-device";

export const DeviceInfo = {
    DEVICE_BRAND: Device.brand,
    DEVICE_MODEL_NAME: Device.modelName,
    DEVICE_MANUFACTURER: Device.manufacturer,
    DEVICE_OS_NAME: Device.osName,
    DEVICE_OS_VERSION: Device.osVersion,
    DEIVICE_ID: Device.osInternalBuildId,
    DEVICE_NAME: Device.deviceName,
    DEVICE_TYPE: Device.deviceType,
}

export const PAYMENTS = {
    UPI_LIMIT: 100000
}