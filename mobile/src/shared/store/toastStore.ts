import { create } from 'zustand';

export type ToastVariant = 'success' | 'error' | 'info' | 'warning';

interface ToastState {
    id: number;
    message: string;
    variant: ToastVariant;
}

interface ToastStore {
    toast: ToastState | null;
    show: (message: string, variant?: ToastVariant) => void;
    hide: () => void;
}

let toastId = 0;

export const useToastStore = create<ToastStore>((set) => ({
    toast: null,
    show: (message, variant = 'info') => {
        toastId += 1;
        set({ toast: { id: toastId, message, variant } });
    },
    hide: () => set({ toast: null }),
}));

export const toast = {
    success: (message: string) => useToastStore.getState().show(message, 'success'),
    error: (message: string) => useToastStore.getState().show(message, 'error'),
    info: (message: string) => useToastStore.getState().show(message, 'info'),
    warning: (message: string) => useToastStore.getState().show(message, 'warning'),
};
