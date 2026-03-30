import { create } from 'zustand';
import patientsData from "../data/patients.json"

type Theme = "light" | "dark";

export interface Patient {
    id: string;
    age: number;
    gender: string;
    condition: string;
    procedure: string;
    cost: number;
    lengthOfStay: number;
    readmission: boolean;
    outcome: string;
    satisfaction: number;
}

interface AppState {
    user: any;
    loading: boolean;
    setUser: (user: any) => void;
    setLoading: (val: any) => void;
    theme: Theme;
    setTheme: (theme: Theme) => void;
    toggleTheme: () => void;

    sidebarOpen: boolean;
    toggleSidebar: () => void;
    setSidebarOpen: (open: boolean) => void;

    allPatients: Patient[];
    viewMode: 'grid' | 'list';
    setViewMode: (mode: 'grid' | 'list') => void;
    searchQuery: string;
    setSearchQuery: (q: string) => void;
    filterCondition: string;
    setFilterCondition: (c: string) => void;
    filterOutcome: string;
    setFilterOutcome: (o: string) => void;
    currentPage: number;
    setPage: (p: number) => void;
}

const getInitialTheme = (): Theme => {
    const saved = localStorage.getItem("theme") as Theme | null;
    return saved || "light";
};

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