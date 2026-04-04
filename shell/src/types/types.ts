import type { MouseEventHandler } from "react";
import type { User } from "firebase/auth";
import type { Patient } from "./patient";

export type { Patient } from "./patient";

export interface SideBarOpenProps {
    sidebarOpen: boolean;
}


export interface SideBarFooterProps extends SideBarOpenProps {
    user: User | null;
}

interface NAV_ITEMSPROPS {
    label: string,
    path: string,
    icon: React.ReactNode,
}

export interface SideBarMainMenuProps extends SideBarOpenProps {
    NAV_ITEMS: NAV_ITEMSPROPS[],
    handleNavClick: MouseEventHandler
}

export interface SideBarToggleButtonProps extends SideBarOpenProps {
    toggleSidebar: MouseEventHandler
}

export type NotificationItem = {
    id: string;
    title: string;
    body: string;
    read: boolean;
    createdAt: number;
};


export type Theme = "light" | "dark";

export interface AppState {
    user: User | null;
    loading: boolean;
    setUser: (user: User | null) => void;
    setLoading: (val: boolean) => void;
    theme: Theme;
    setTheme: (theme: Theme) => void;
    toggleTheme: () => void;

    allPatients: Patient[];
    addPatient: (patient: Patient) => void;

    notifications: NotificationItem[];
    addNotification: (n: NotificationItem) => void;
    markAllRead: () => void;
    hydrateNotifications: () => void;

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

export interface SideBarProps {
    sidebarOpen: boolean;
    setSidebarOpen: (value: boolean) => void;
}