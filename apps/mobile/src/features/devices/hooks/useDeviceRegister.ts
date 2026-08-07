import { useMutation } from "@tanstack/react-query"
import { RegisterDeviceDto, RegisterDeviceResponseDto } from "@trustpe/types";
import { registerDeviceApi } from "../services/registerDevice.api";
import { useDeviceStore } from "../../../shared/store/deviceStore";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../navigation/types";
import { useNavigation } from "@react-navigation/native";

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const useDeviceRegister = () => {
    const setDeviceData = useDeviceStore((state) => state.setData);
    const navigation = useNavigation<Nav>();

    return useMutation<RegisterDeviceResponseDto, Error, RegisterDeviceDto>({
        mutationFn: registerDeviceApi.registerDevice,
        retry: false,
        onError: (error) => {
            console.error("Device registration failed:", error.message);
        },
        onSuccess: (data) => {
            console.log("Device registered successfully:", data);
            setDeviceData(data.deviceId, data.deviceName, data.platform);
            navigation.navigate("Main");
        }
    })
}