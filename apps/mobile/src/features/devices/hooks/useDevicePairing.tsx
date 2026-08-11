import { useMutation } from "@tanstack/react-query";
import { useDeviceStore } from "../../../shared/store/deviceStore";
import { ConnectWithPrimaryDeviceRequestDto, ConnectWithPrimaryDeviceResponseDto } from "@trustpe/types";
import { deviceApi } from "../services/device.api";

export const useDevicePairing = () => {
  return useMutation<ConnectWithPrimaryDeviceResponseDto, Error, ConnectWithPrimaryDeviceRequestDto>({
    mutationFn: deviceApi.pairDevice,
    retry: false,
    onError: (error) => {
      console.error("Device pairing failed:", error.message);
    },
    onSuccess: (data) => {
      console.log("Device paired successfully:", data);
    },
  });
};
