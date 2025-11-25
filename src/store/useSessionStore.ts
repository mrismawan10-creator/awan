import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SessionState {
    userId: string;
    resetSession: () => void;
}

export const useSessionStore = create<SessionState>()(
    persist(
        (set) => ({
            userId: crypto.randomUUID(),
            resetSession: () => set({ userId: crypto.randomUUID() }),
        }),
        {
            name: 'chat-session',
        }
    )
);
