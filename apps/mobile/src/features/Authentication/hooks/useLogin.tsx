import { LoginUserDto, UserResponseDto } from "@trustpe/types";
import { useMutation } from "@tanstack/react-query";
import { authenticationApi } from "../services/auth.api";
import { SecureStorage } from "../../../shared/services/storage/secureStorage";
import { STORAGE_KEYS } from "../../../shared/services/storage/constants";
import { useAuthStore } from "../../../shared/store/authStore";
import { toast } from "../../../shared/store/toastStore";
import { USER_DISPLAY_MESSAGES } from "@trustpe/constants";

/**
 * A custom hook to handle user login api call and manage the login state.
 * @param dto
 */
export const useAuthentication = () => {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation<UserResponseDto, Error, LoginUserDto>({
    mutationFn: authenticationApi.login,
    retry: false,
    onError: () => {
      toast.error(USER_DISPLAY_MESSAGES.INVALID_EMAIL_OR_PASSWORD);
    },
    onSuccess: async (data) => {
      await SecureStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, data.authToken);
      await SecureStorage.setObject(STORAGE_KEYS.USER, data);
      setAuth(data);
    },
  });
};
