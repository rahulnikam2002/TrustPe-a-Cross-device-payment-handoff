import { SecureStorage } from "../../../shared/services/storage/secureStorage";
import { STORAGE_KEYS } from "../../../shared/services/storage/constants";
import { useAuthStore } from "../../../shared/store/authStore";

/**
 * Clears the persisted session and resets auth state, switching the app back to the Auth Stack.
 */
export const useLogout = () => {
  const logout = useAuthStore((state) => state.logout);

  return async () => {
    await SecureStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    await SecureStorage.removeItem(STORAGE_KEYS.USER);
    logout();
  };
};
