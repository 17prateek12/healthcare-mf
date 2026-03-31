import { create } from 'zustand';
import patientsData from "../data/patients.json"
import type { Patient, AppState, Theme, NotificationItem } from '../types/types';


const getInitialTheme = (): Theme => {
    const saved = localStorage.getItem("theme") as Theme | null;
    return saved || "light";
};

const STORAGE_KEY = "app_notifications";
const EXPIRY_TIME = 24 * 60 * 60 * 1000;

const useStore = create<AppState>((set, get) => ({
    user: null,
    loading: true,
    theme: getInitialTheme(),
    setUser: (user) => set({ user }),
    setLoading: (loading) => set({ loading }),
    setTheme: (theme) => {
        localStorage.setItem("theme", theme);
        set({ theme });
    },

    allPatients: patientsData as Patient[],
    addPatient: (patient: Patient) => set((state) => ({
        allPatients: [patient, ...state.allPatients],
    })),

    notifications: [],

    // ✅ Add notification
    addNotification: (n) => {
        const updated = [n, ...get().notifications];

        set({ notifications: updated });

        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    },

    // ✅ Mark all read
    markAllRead: () => {
        const updated = get().notifications.map((n) => ({
            ...n,
            read: true,
        }));

        set({ notifications: updated });

        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    },

    // ✅ Load + cleanup (24hr)
    hydrateNotifications: () => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return;

            const parsed: NotificationItem[] = JSON.parse(raw);

            const now = Date.now();
            const valid = parsed.filter(
                (n) => now - n.createdAt < EXPIRY_TIME
            );

            set({ notifications: valid });

            localStorage.setItem(STORAGE_KEY, JSON.stringify(valid));
        } catch (err) {
            console.warn("Failed to load notifications", err);
        }
    },

    sidebarOpen: window.innerWidth >= 768,
    toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
    setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),



    viewMode: 'grid',
    setViewMode: (viewMode) => set({ viewMode }),
    searchQuery: '',
    setSearchQuery: (searchQuery) => set({ searchQuery, currentPage: 1 }),
    filterCondition: '',
    setFilterCondition: (filterCondition) => set({ filterCondition, currentPage: 1 }),
    filterOutcome: '',
    setFilterOutcome: (filterOutcome) => set({ filterOutcome, currentPage: 1 }),
    currentPage: 1,
    setPage: (currentPage) => set({ currentPage }),


    toggleTheme: () => {
        const next = get().theme === "light" ? "dark" : "light";
        localStorage.setItem("theme", next);
        set({ theme: next });
    },
}));

export default useStore;