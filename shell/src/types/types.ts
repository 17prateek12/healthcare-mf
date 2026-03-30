import type { MouseEventHandler } from "react";

interface SideBarUser {
    email: string | null;
}

export interface SideBarOpenProps {
    sidebarOpen: boolean;
}

export interface SideBarFooterProps extends SideBarOpenProps {
    user:SideBarUser,
}

interface NAV_ITEMSPROPS{
    label: string,
    path: string,
    icon: React.ReactNode,
}

export interface SideBarMainMenuProps extends SideBarOpenProps{
   NAV_ITEMS: NAV_ITEMSPROPS[],
   handleNavClick: MouseEventHandler
}

export interface SideBarToggleButtonProps extends SideBarOpenProps{
    toggleSidebar: MouseEventHandler
}