import { create } from 'zustand';

interface MethodState {
    method: string;
    setMethod: (m: string) => void;
}

export const useMethodStore = create<MethodState>((set) => ({
    method: "journal assistant",
    setMethod: (m) => set({ method: m }),
}));
