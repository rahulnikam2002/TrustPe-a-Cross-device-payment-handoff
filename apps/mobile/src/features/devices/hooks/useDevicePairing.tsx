import { useMutation } from "@tanstack/react-query";
import { useDeviceStore } from "../../../shared/store/deviceStore";
import { ConnectWithPrimaryDeviceRequestDto, ConnectWithPrimaryDeviceResponseDto } from "@trustpe/types";
import { deviceApi } from "../services/device.api";
import { toast } from "../../../shared/store/toastStore";

export const useDevicePairing = () => {
  return useMutation<ConnectWithPrimaryDeviceResponseDto, Error, ConnectWithPrimaryDeviceRequestDto>({
    mutationFn: deviceApi.pairDevice,
    retry: false,
    onError: (error) => {
      // console.error("Device pairing failed:", JSON.stringify(error));
      if (error.status === 409) {
        toast.error("Already Paired");
      }
    },
    onSuccess: (data) => {
      console.log("Device paired successfully:", data);
    },
  });
};
