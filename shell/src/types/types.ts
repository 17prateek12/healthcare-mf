import type { MouseEventHandler } from "react";

interface SideBarUser {
    email: string | null;
}

export interface SideBarOpenProps {
    sidebarOpen: boolean;
}

export interface SideBarFooterProps extends SideBarOpenProps {
    user: SideBarUser,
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

export type NotificationItem = {
    id: string;
    title: string;
    body: string;
    read: boolean;
    createdAt: number;
};


export type Theme = "light" | "dark";

export interface AppState {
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