import { useQuery } from "@tanstack/react-query";
import { deviceApi } from "../services/device.api";

export const useGetPairedDeviceInformation = (deviceId: string) => {
    return useQuery({
        queryKey: ["pairedDeviceInformation", deviceId],
        queryFn: () => deviceApi.getPairedDeviceInformation(deviceId),
        enabled: Boolean(deviceId),
        meta: {
            errorMessage: "Something went wrong, try again!",
        },
    });
};