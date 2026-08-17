import { useMutation } from "@tanstack/react-query"
import { RegisterDeviceDto, RegisterDeviceResponseDto } from "@trustpe/types";
import { deviceApi } from "../services/device.api";
import { useDeviceStore } from "../../../shared/store/deviceStore";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../navigation/types";
import { useNavigation } from "@react-navigation/native";
import { useAuthStore } from "../../../shared/store/authStore";

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const useDeviceRegister = () => {
    const setDeviceData = useDeviceStore((state) => state.setData);
    const logout = useAuthStore((state) => state.logout);
    const navigation = useNavigation<Nav>();

    return useMutation<RegisterDeviceResponseDto, Error, RegisterDeviceDto>({
        mutationFn: deviceApi.registerDevice,
        retry: false,
        onError: (error) => {
            console.error("Device registration failed:", error.message);
            logout()
        },
        onSuccess: (data) => {
            console.log("Device registered successfully:", data);
            setDeviceData(data.deviceId, data.deviceName, data.platform, data.deviceType);
            navigation.navigate("Main");
        }
    })
}